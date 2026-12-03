// Baixa do Wikimedia Commons as imagens das obras do quiz para public/quiz/obras/
// e grava autoria, licença e página de origem em src/data/quiz-imagens.json.
//
// Uso (Node 23+):  node scripts/baixar-imagens-quiz.mjs
// Roda também pelo GitHub Actions: workflow "Baixar imagens do quiz".

import { mkdir, writeFile } from "node:fs/promises";
import { questoes } from "../src/data/quiz.ts";

const UA =
  "HistoriaDaArteI-UFSM/1.0 (https://historiadaarte1-2026.vercel.app; quiz de estudo)";
const PASTA = "public/quiz/obras";
const LARGURA = 1200;

const pausa = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(base, params) {
  const url = new URL(base);
  url.search = new URLSearchParams({
    format: "json",
    formatversion: "2",
    ...params,
  }).toString();
  for (let tentativa = 0; tentativa < 3; tentativa++) {
    const r = await fetch(url, { headers: { "User-Agent": UA } });
    if (r.ok) return r.json();
    await pausa(2000 * (tentativa + 1));
  }
  throw new Error(`Falha na API: ${url}`);
}

/** Nome do arquivo principal de um verbete da Wikipédia em inglês. */
async function arquivoDoArtigo(titulo) {
  const j = await api("https://en.wikipedia.org/w/api.php", {
    action: "query",
    prop: "pageimages",
    piprop: "name",
    redirects: "1",
    titles: titulo,
  });
  return j.query?.pages?.[0]?.pageimage ?? null;
}

const limpar = (html) =>
  (html ?? "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

/** URL da miniatura + metadados de um arquivo do Commons. */
async function infoDoArquivo(arquivo) {
  const j = await api("https://commons.wikimedia.org/w/api.php", {
    action: "query",
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: String(LARGURA),
    redirects: "1",
    titles: `File:${arquivo}`,
  });
  const p = j.query?.pages?.[0];
  const ii = p?.imageinfo?.[0];
  if (!ii) return null;
  const m = ii.extmetadata ?? {};
  return {
    arquivo: p.title.replace(/^File:/, ""),
    url: ii.thumburl ?? ii.url,
    pagina: ii.descriptionurl,
    autor: limpar(m.Artist?.value),
    licenca: limpar(m.LicenseShortName?.value),
  };
}

const slug = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\.[a-z]+$/i, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase()
    .slice(0, 70);

await mkdir(PASTA, { recursive: true });
const resultado = [];
const baixados = new Map();
const faltando = [];

for (const [i, q] of questoes.entries()) {
  const candidatos = [];
  if (q.obra.arquivo) candidatos.push({ arquivo: q.obra.arquivo });
  for (const t of q.obra.artigos ?? []) candidatos.push({ artigo: t });

  let entrada = null;
  for (const c of candidatos) {
    try {
      const arquivo = c.arquivo ?? (await arquivoDoArtigo(c.artigo));
      if (!arquivo) continue;
      if (baixados.has(arquivo)) {
        entrada = baixados.get(arquivo);
        break;
      }
      const info = await infoDoArquivo(arquivo);
      if (!info?.url) continue;
      const r = await fetch(info.url, { headers: { "User-Agent": UA } });
      if (!r.ok) continue;
      const ext = (info.url.match(/\.(jpe?g|png|webp)(?:$|\?)/i)?.[1] ?? "jpg")
        .toLowerCase()
        .replace("jpeg", "jpg");
      const nome = `${slug(info.arquivo)}.${ext}`;
      await writeFile(`${PASTA}/${nome}`, Buffer.from(await r.arrayBuffer()));
      entrada = {
        src: `/quiz/obras/${nome}`,
        pagina: info.pagina,
        arquivo: info.arquivo,
        autor: info.autor,
        licenca: info.licenca,
      };
      baixados.set(arquivo, entrada);
      break;
    } catch (e) {
      console.warn(`  ! ${i + 1}: ${e.message}`);
    } finally {
      await pausa(300);
    }
  }
  if (!entrada) faltando.push(`${i + 1}. ${q.obra.legenda}`);
  console.log(
    `${String(i + 1).padStart(2, "0")} ${entrada ? "✓ " + entrada.arquivo : "✗ sem imagem"}`,
  );
  resultado.push(entrada);
}

await writeFile(
  "src/data/quiz-imagens.json",
  JSON.stringify(resultado, null, 2) + "\n",
);
console.log(
  `\n${resultado.filter(Boolean).length}/${questoes.length} imagens salvas.`,
);
if (faltando.length) console.log("Sem imagem:\n" + faltando.join("\n"));
