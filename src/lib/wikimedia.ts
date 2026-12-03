import { useEffect, useState } from "react";
import type { ObraQuiz } from "@/data/quiz";

/**
 * Resolve imagens reais do Wikimedia Commons para as obras do quiz.
 *
 * 1. Se a obra indica um `arquivo` do Commons, usa Special:FilePath (redireciona para
 *    o arquivo original, em miniatura de 1000 px).
 * 2. Caso contrário — ou se esse arquivo falhar —, consulta a API da Wikipédia e usa a
 *    imagem principal do primeiro verbete de `artigos` que tiver uma.
 * Os resultados ficam em cache no navegador por 7 dias.
 */

export type ImagemResolvida = {
  src: string;
  pagina: string;
};

const CACHE_KEY = "ha1-quiz-imagens-v1";
const CACHE_DIAS = 7;
const API = "https://en.wikipedia.org/w/api.php";

const commonsPagina = (arquivo: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(arquivo.replaceAll(" ", "_"))}`;

export const commonsArquivo = (arquivo: string): ImagemResolvida => ({
  src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(arquivo.replaceAll(" ", "_"))}?width=1000`,
  pagina: commonsPagina(arquivo),
});

type Cache = {
  salvoEm: number;
  artigos: Record<string, ImagemResolvida | null>;
};

function lerCache(): Cache["artigos"] {
  try {
    const bruto = localStorage.getItem(CACHE_KEY);
    if (!bruto) return {};
    const cache = JSON.parse(bruto) as Cache;
    if (Date.now() - cache.salvoEm > CACHE_DIAS * 864e5) return {};
    return cache.artigos ?? {};
  } catch {
    return {};
  }
}

function gravarCache(artigos: Cache["artigos"]) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ salvoEm: Date.now(), artigos }),
    );
  } catch {
    /* armazenamento indisponível: segue sem cache */
  }
}

let promessa: Promise<Record<string, ImagemResolvida | null>> | null = null;

async function consultarArtigos(titulos: string[]) {
  const resultado: Record<string, ImagemResolvida | null> = {};
  for (let i = 0; i < titulos.length; i += 20) {
    const lote = titulos.slice(i, i + 20);
    const url = new URL(API);
    url.search = new URLSearchParams({
      action: "query",
      format: "json",
      formatversion: "2",
      redirects: "1",
      origin: "*",
      prop: "pageimages",
      piprop: "thumbnail|name",
      pithumbsize: "1000",
      titles: lote.join("|"),
    }).toString();
    try {
      const resposta = await fetch(url.toString());
      if (!resposta.ok) continue;
      const json = await resposta.json();
      const apelidos = new Map<string, string>();
      for (const a of [
        ...(json.query?.normalized ?? []),
        ...(json.query?.redirects ?? []),
      ]) {
        apelidos.set(a.from, a.to);
      }
      const paginas = new Map<
        string,
        { title: string; pageimage?: string; thumbnail?: { source: string } }
      >();
      for (const p of json.query?.pages ?? []) paginas.set(p.title, p);
      for (const titulo of lote) {
        let chave = titulo;
        for (let k = 0; k < 4 && apelidos.has(chave); k++)
          chave = apelidos.get(chave)!;
        const p = paginas.get(chave);
        resultado[titulo] = p?.thumbnail?.source
          ? {
              src: p.thumbnail.source,
              pagina: p.pageimage
                ? commonsPagina(p.pageimage)
                : `https://en.wikipedia.org/wiki/${encodeURIComponent(p.title.replaceAll(" ", "_"))}`,
            }
          : null;
      }
    } catch {
      /* sem rede: as obras ficam com o aviso de imagem indisponível */
    }
  }
  return resultado;
}

export function carregarArtigos(obras: ObraQuiz[]) {
  if (promessa) return promessa;
  promessa = (async () => {
    const cache = lerCache();
    const todos = [...new Set(obras.flatMap((o) => o.artigos ?? []))];
    const faltando = todos.filter((t) => !(t in cache));
    if (faltando.length === 0) return cache;
    const novos = await consultarArtigos(faltando);
    const juntos = { ...cache, ...novos };
    gravarCache(juntos);
    return juntos;
  })();
  return promessa;
}

export function imagemPorArtigos(
  obra: ObraQuiz,
  mapa: Record<string, ImagemResolvida | null>,
) {
  for (const t of obra.artigos ?? []) {
    const r = mapa[t];
    if (r) return r;
  }
  return null;
}

/** Mapa título → imagem dos verbetes, carregado uma vez por sessão. */
export function useImagensDosArtigos(obras: ObraQuiz[]) {
  const [mapa, setMapa] = useState<Record<
    string,
    ImagemResolvida | null
  > | null>(null);
  useEffect(() => {
    let ativo = true;
    carregarArtigos(obras).then((m) => ativo && setMapa(m));
    return () => {
      ativo = false;
    };
  }, [obras]);
  return mapa;
}
