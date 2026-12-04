import imagensLocais from "@/data/quiz-imagens.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ExternalLink,
  ImageOff,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import {
  periodosQuiz,
  questoes,
  type ObraQuiz,
  type QuestaoQuiz,
} from "@/data/quiz";
import {
  commonsArquivo,
  imagemPorArtigos,
  useImagensDosArtigos,
  type ImagemResolvida,
} from "@/lib/wikimedia";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Laboratório de perguntas — História da Arte I UFSM" },
      {
        name: "description",
        content:
          "52 questões de interpretação, com imagens das obras, devolutiva crítica e deslocamento para o design — da Pré-História ao Realismo.",
      },
      {
        property: "og:title",
        content: "Ver. Pensar. Relacionar. — Laboratório de perguntas",
      },
      {
        property: "og:description",
        content:
          "Um atlas de problemas de interpretação sobre imagens, técnicas, culturas e relações de poder.",
      },
    ],
  }),
  component: Quiz,
});

const STORAGE = "atlas-ha1-answers";
const LETRAS = ["A", "B", "C", "D"];
const obras = questoes.map((q) => q.obra);

type Respostas = Record<number, number>;

function lerRespostas(): Respostas {
  try {
    return JSON.parse(localStorage.getItem(STORAGE) || "{}");
  } catch {
    return {};
  }
}

/* ───────────── Imagem da obra, com recuperação e aviso honesto ───────────── */

type ImagemLocal = {
  src: string;
  pagina: string;
  arquivo: string;
  autor?: string;
  licenca?: string;
} | null;

/** Cópias salvas no site pelo workflow "Baixar imagens do quiz" (índice = questão). */
const locais = imagensLocais as ImagemLocal[];

function ObraImagem({
  indice,
  obra,
  mapa,
  variante,
}: {
  indice: number;
  obra: ObraQuiz;
  mapa: Record<string, ImagemResolvida | null> | null;
  variante: "card" | "modal";
}) {
  const [localFalhou, setLocalFalhou] = useState(false);
  const [arquivoFalhou, setArquivoFalhou] = useState(false);
  const [artigoFalhou, setArtigoFalhou] = useState(false);

  const local = !localFalhou ? locais[indice] : null;
  const doArquivo =
    obra.arquivo && !arquivoFalhou ? commonsArquivo(obra.arquivo) : null;
  const doArtigo = mapa && !artigoFalhou ? imagemPorArtigos(obra, mapa) : null;
  const imagem = local ?? doArquivo ?? doArtigo;
  const carregando = !imagem && !mapa && !artigoFalhou;

  const altura = variante === "card" ? "h-52" : "max-h-[52vh] min-h-56";

  if (imagem) {
    return (
      <img
        key={imagem.src}
        src={imagem.src}
        alt={obra.legenda}
        loading={variante === "card" ? "lazy" : "eager"}
        referrerPolicy="no-referrer"
        onError={() =>
          local
            ? setLocalFalhou(true)
            : doArquivo
              ? setArquivoFalhou(true)
              : setArtigoFalhou(true)
        }
        className={`w-full bg-secondary object-contain ${variante === "card" ? "h-52" : "max-h-[52vh]"}`}
      />
    );
  }

  return (
    <div
      role="status"
      className={`flex w-full flex-col items-center justify-center gap-2 bg-secondary p-6 text-center text-sm text-muted-foreground ${altura}`}
    >
      {carregando ? (
        <span className="animate-pulse">Carregando imagem do Wikimedia…</span>
      ) : (
        <>
          <ImageOff className="h-5 w-5" />
          <span>Imagem indisponível nesta conexão</span>
        </>
      )}
    </div>
  );
}

function linkFonte(
  indice: number,
  obra: ObraQuiz,
  mapa: Record<string, ImagemResolvida | null> | null,
) {
  const local = locais[indice];
  if (local) return local.pagina;
  if (obra.arquivo) return commonsArquivo(obra.arquivo).pagina;
  const r = mapa ? imagemPorArtigos(obra, mapa) : null;
  if (r) return r.pagina;
  const t = obra.artigos?.[0];
  return t
    ? `https://en.wikipedia.org/wiki/${encodeURIComponent(t.replaceAll(" ", "_"))}`
    : undefined;
}

/* ───────────── Página ───────────── */

function Quiz() {
  const [respostas, setRespostas] = useState<Respostas>({});
  const [periodo, setPeriodo] = useState<string>("Todos");
  const [busca, setBusca] = useState("");
  const [soPendentes, setSoPendentes] = useState(false);
  const [aberta, setAberta] = useState<number | null>(null);
  const mapa = useImagensDosArtigos(obras);

  useEffect(() => setRespostas(lerRespostas()), []);

  const salvar = useCallback((i: number, alternativa: number) => {
    setRespostas((r) => {
      const novo = { ...r, [i]: alternativa };
      try {
        localStorage.setItem(STORAGE, JSON.stringify(novo));
      } catch {
        /* sem armazenamento: progresso vale só nesta visita */
      }
      return novo;
    });
  }, []);

  const lista = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return questoes
      .map((q, i) => ({ q, i }))
      .filter(
        ({ q, i }) =>
          (periodo === "Todos" || q.periodo === periodo) &&
          (!soPendentes || respostas[i] === undefined) &&
          (!termo ||
            [q.periodo, q.eixo, q.pergunta, q.obra.legenda]
              .join(" ")
              .toLowerCase()
              .includes(termo)),
      );
  }, [busca, periodo, soPendentes, respostas]);

  const feitas = Object.keys(respostas).length;
  const certas = Object.entries(respostas).filter(
    ([i, a]) => questoes[+i]?.correta === a,
  ).length;

  const proxima = () => {
    if (aberta === null) return;
    const pos = lista.findIndex((x) => x.i === aberta);
    const seguinte = lista[pos + 1] ?? lista[0];
    setAberta(
      seguinte && seguinte.i !== aberta
        ? seguinte.i
        : (aberta + 1) % questoes.length,
    );
  };

  const reiniciar = () => {
    if (!window.confirm("Apagar as respostas salvas neste navegador?")) return;
    setRespostas({});
    try {
      localStorage.removeItem(STORAGE);
    } catch {
      /* nada a fazer */
    }
  };

  return (
    <div>
      {/* Abertura */}
      <section className="grao border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="text-eyebrow text-muted-foreground">
              Laboratório de perguntas · Pré-História ao Realismo
            </p>
            <h1 className="mt-5 text-5xl leading-[0.95] sm:text-7xl">
              Ver. Pensar.
              <span className="block italic text-primary">Relacionar.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Um atlas de problemas de interpretação sobre imagens, técnicas,
              culturas e relações de poder. Cada questão parte de uma obra e
              termina num deslocamento para a prática do design.
            </p>
          </div>
          <div className="border-l-2 border-primary/60 pl-6 text-muted-foreground">
            <p>
              Não basta reconhecer uma obra: é preciso sustentar uma hipótese.
              As alternativas incorretas não são absurdas — trazem
              simplificações, anacronismos e inferências indevidas que circulam
              em manuais, legendas e redes.
            </p>
            <p className="mt-4 font-display text-xl italic text-foreground">
              observar → contextualizar → comparar → projetar
            </p>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-12 gap-y-4 px-5 pb-12">
          {[
            [questoes.length, "questões"],
            [periodosQuiz.length, "recortes"],
            [feitas, "respondidas"],
            [certas, "argumentos consistentes"],
          ].map(([n, r]) => (
            <div key={r as string}>
              <strong className="block font-display text-4xl font-semibold">
                {n}
              </strong>
              <span className="text-eyebrow text-muted-foreground">{r}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Filtros */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-wrap gap-2">
          {["Todos", ...periodosQuiz].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriodo(p)}
              aria-pressed={periodo === p}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                periodo === p
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-primary/60"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <label className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar obra, artista, tema…"
              aria-label="Buscar questões"
              className="w-full rounded-sm border border-border bg-card py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary"
            />
          </label>
          <button
            type="button"
            onClick={() => setSoPendentes((v) => !v)}
            aria-pressed={soPendentes}
            className={`rounded-sm border px-3 py-2.5 text-sm ${
              soPendentes
                ? "border-primary text-primary"
                : "border-border hover:bg-secondary"
            }`}
          >
            Só não respondidas
          </button>
          <button
            type="button"
            onClick={reiniciar}
            className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-2.5 text-sm hover:bg-secondary"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reiniciar
          </button>
          <span
            className="ml-auto text-sm text-muted-foreground"
            aria-live="polite"
          >
            {lista.length} questões neste percurso · {feitas} de{" "}
            {questoes.length} respondidas
          </span>
        </div>

        {/* Cartões */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map(({ q, i }) => {
            const r = respostas[i];
            return (
              <button
                key={i}
                type="button"
                onClick={() => setAberta(i)}
                className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card text-left transition hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-md"
              >
                <figure className="relative">
                  <ObraImagem
                    indice={i}
                    obra={q.obra}
                    mapa={mapa}
                    variante="card"
                  />
                  <figcaption className="line-clamp-2 border-t border-border px-4 py-2 text-xs text-muted-foreground">
                    {q.obra.legenda}
                  </figcaption>
                </figure>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex justify-between text-eyebrow text-primary">
                    <span>{q.periodo}</span>
                    <span>
                      {String(i + 1).padStart(2, "0")} / {questoes.length}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl leading-tight">
                    {q.pergunta}
                  </h2>
                  <div className="mt-auto flex items-center justify-between pt-5 text-sm">
                    <span className="text-muted-foreground">
                      {r === undefined
                        ? q.eixo
                        : r === q.correta
                          ? "✓ Argumento consistente"
                          : "↺ Revisitar interpretação"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        {lista.length === 0 && (
          <p className="mt-8 rounded-sm border border-dashed border-border p-8 text-muted-foreground">
            Nenhuma questão encontrada para esses filtros.
          </p>
        )}

        <p className="mt-10 max-w-3xl text-xs text-muted-foreground">
          Imagens do Wikimedia Commons, com autoria e licença indicadas; o link
          “Fonte, autoria e licença” em cada questão leva à página do arquivo.
          Nenhuma imagem é trocada por obra de outro período: se não carregar, a
          legenda permanece. O progresso fica salvo apenas neste navegador.
        </p>
      </section>

      {/* Constelações */}
      <section className="border-t border-border bg-secondary/50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-12">
          <div className="max-w-2xl">
            <p className="text-eyebrow text-muted-foreground">
              Depois das perguntas
            </p>
            <h2 className="mt-2 text-3xl">Constelações: imagens em relação</h2>
            <p className="mt-3 text-muted-foreground">
              Escolha duas obras distantes no tempo no acervo do Atlas
              Planetário da Cultura Visual e pergunte: o que permanece, o que
              muda e por quê?
            </p>
          </div>
          <a
            href="https://constelacoes-gray.vercel.app/acervo"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90"
          >
            Explorar o acervo <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      {aberta !== null && (
        <Questao
          key={aberta}
          indice={aberta}
          q={questoes[aberta]}
          resposta={respostas[aberta]}
          mapa={mapa}
          onResponder={(a) => salvar(aberta, a)}
          onFechar={() => setAberta(null)}
          onProxima={proxima}
        />
      )}
    </div>
  );
}

/* ───────────── Diálogo da questão ───────────── */

function Questao({
  indice,
  q,
  resposta,
  mapa,
  onResponder,
  onFechar,
  onProxima,
}: {
  indice: number;
  q: QuestaoQuiz;
  resposta: number | undefined;
  mapa: Record<string, ImagemResolvida | null> | null;
  onResponder: (a: number) => void;
  onFechar: () => void;
  onProxima: () => void;
}) {
  const [escolha, setEscolha] = useState<number | null>(resposta ?? null);
  const [conferida, setConferida] = useState(resposta !== undefined);
  const [aviso, setAviso] = useState(false);
  const acertou = escolha === q.correta;
  const fonte = linkFonte(indice, q.obra, mapa);
  const credito = locais[indice];

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && onFechar();
    document.addEventListener("keydown", tecla);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = overflow;
    };
  }, [onFechar]);

  const conferir = () => {
    if (escolha === null) return setAviso(true);
    onResponder(escolha);
    setConferida(true);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => e.target === e.currentTarget && onFechar()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="questao-titulo"
        className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-border bg-background p-5 shadow-2xl sm:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="text-eyebrow text-primary">
            Questão {indice + 1} / {questoes.length} · {q.periodo} · {q.eixo}
          </p>
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar"
            className="rounded-full border border-border p-2 hover:bg-secondary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <figure className="mt-5 overflow-hidden rounded-sm border border-border">
          <ObraImagem
            indice={indice}
            obra={q.obra}
            mapa={mapa}
            variante="modal"
          />
          <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-t border-border px-4 py-3 text-sm">
            <span>
              <span className="font-medium">{q.obra.legenda}</span>
              {credito && (credito.autor || credito.licenca) && (
                <span className="mt-1 block text-xs text-muted-foreground">
                  Foto/reprodução:{" "}
                  {[credito.autor, credito.licenca].filter(Boolean).join(" · ")}
                </span>
              )}
            </span>
            {fonte && (
              <a
                href={fonte}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-primary underline-offset-4 hover:underline"
              >
                Fonte, autoria e licença <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </figcaption>
        </figure>

        <h2
          id="questao-titulo"
          className="mt-6 font-display text-3xl leading-tight sm:text-4xl"
        >
          {q.pergunta}
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Observe a imagem, identifique o problema historiográfico e escolha o
          argumento mais defensável.
        </p>

        <div
          className="mt-5 grid gap-2.5"
          role="radiogroup"
          aria-label="Alternativas"
        >
          {q.alternativas.map((t, n) => {
            const correta = conferida && n === q.correta;
            const errada = conferida && n === escolha && !acertou;
            return (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={escolha === n}
                disabled={conferida}
                onClick={() => {
                  setEscolha(n);
                  setAviso(false);
                }}
                className={`flex gap-3 rounded-sm border p-4 text-left text-[15px] leading-relaxed transition-colors ${
                  correta
                    ? "border-sage bg-sage/15"
                    : errada
                      ? "border-primary bg-primary/10"
                      : escolha === n
                        ? "border-foreground bg-secondary"
                        : "border-border bg-card hover:border-primary/50"
                } disabled:cursor-default`}
              >
                <span className="font-display text-xl font-semibold leading-none text-primary">
                  {LETRAS[n]}
                </span>
                <span className="flex-1">{t}</span>
                {correta && <Check className="h-4 w-4 shrink-0 text-sage" />}
              </button>
            );
          })}
        </div>

        {aviso && (
          <p className="mt-4 text-sm text-primary">
            Selecione uma alternativa antes de conferir.
          </p>
        )}

        {conferida && escolha !== null && (
          <div
            aria-live="polite"
            className={`mt-6 border-l-4 p-5 ${acertou ? "border-sage bg-sage/10" : "border-primary bg-primary/5"}`}
          >
            <p className="font-semibold">
              {acertou
                ? "Boa interpretação."
                : `Releia a questão: o argumento mais consistente é a alternativa ${LETRAS[q.correta]}.`}
            </p>
            <p className="mt-2 leading-relaxed">{q.comentario}</p>
            <p className="mt-4 text-eyebrow text-muted-foreground">
              Deslocamento para o design
            </p>
            <p className="mt-1 font-display text-xl italic">{q.design}</p>
          </div>
        )}

        <div className="mt-7 flex flex-wrap gap-2">
          {!conferida && (
            <button
              type="button"
              onClick={conferir}
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Conferir interpretação <ArrowRight className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onProxima}
            className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm hover:bg-secondary"
          >
            Próxima questão <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            to="/aulas/$numero"
            params={{ numero: String(q.aula) }}
            className="inline-flex items-center gap-2 rounded-sm border border-border px-5 py-3 text-sm hover:bg-secondary"
          >
            Ver aula {String(q.aula).padStart(2, "0")}
          </Link>
        </div>
      </div>
    </div>
  );
}
