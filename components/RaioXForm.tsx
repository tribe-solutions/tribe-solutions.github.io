"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Loader2, Search } from "lucide-react";
import { waLink } from "@/lib/site";

/**
 * Campo de CNPJ da página do raio-x: chama a API pública do R6
 * (raiox.tribesolutions.com.br/api/raiox, CORS só pro site) e mostra o resumo
 * aqui mesmo. O completo, com a conversa com o time, segue no WhatsApp.
 */
const API = "https://raiox.tribesolutions.com.br/api/raiox";
const UF = { AM: "no Amazonas", RR: "em Roraima" } as Record<string, string>;
const MESES = "jan fev mar abr mai jun jul ago set out nov dez".split(" ");

type Regional = {
  uf: string;
  itens: number;
  valor_homologado: number;
  dispensa: number;
  pct_sem_fornecedor: number;
  top3: { nome: string }[];
  contratos_empresa: number;
  valor_empresa?: number;
  concorrentes?: number;
  mediana_concorrente?: number | null;
  itens_periodo: [string, string];
  contratos_periodo?: [string, string];
  abertas?: Abertas | null;
};
type Abertas = {
  dispensa: number;
  pregao: number;
  valor: number;
  proxima: string | null;
  exemplos: {
    modalidade: string;
    objeto: string;
    municipio: string;
    prazo: string;
    valor: number;
  }[];
};
type Resultado = {
  status: string;
  razao?: string;
  ramo?: string;
  aviso?: string | null;
  regional?: Regional | null;
  nacional?: { valor_ano: number } | null;
};

const num = (n: number) => Math.round(n).toLocaleString("pt-BR");

function reais(v: number) {
  for (const [lim, nome] of [
    [1e9, "bi"],
    [1e6, "mi"],
    [1e3, "mil"],
  ] as const) {
    if (v >= lim)
      return `R$ ${(v / lim).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} ${nome}`;
  }
  return `R$ ${num(v)}`;
}

function periodo([de, ate]: [string, string]) {
  const a = de.replace(/-/g, ""),
    b = ate.replace(/-/g, "");
  const ini =
    MESES[+a.slice(4, 6) - 1] +
    (a.slice(0, 4) === b.slice(0, 4) ? "" : `/${a.slice(0, 4)}`);
  return `${ini} a ${MESES[+b.slice(4, 6) - 1]}/${b.slice(0, 4)}`;
}

/** "20261014","20261107" -> "14/out a 7/nov" */
function dias([de, ate]: [string, string]) {
  const d = (x: string) => `${+x.slice(6, 8)}/${MESES[+x.slice(4, 6) - 1]}`;
  return `${d(de.replace(/-/g, ""))} a ${d(ate.replace(/-/g, ""))}`;
}

/**
 * O "X" do CTA: quanto a empresa típica do ramo (mediana dos fornecedores da UF, sem a própria)
 * vendeu pro governo no período, contra quanto a empresa vendeu. Null se não há com quem comparar.
 */
function naMesa(g: Regional) {
  const m = g.mediana_concorrente;
  if (!m || !g.concorrentes || !g.contratos_periodo) return null;
  const sua = g.valor_empresa ?? 0;
  return {
    mediana: m,
    sua,
    falta: Math.max(m - sua, 0),
    periodo: dias(g.contratos_periodo),
    n: g.concorrentes,
  };
}

/** "2026-12-08T10:00" -> "8/dez" */
const diaMes = (iso: string) =>
  `${+iso.slice(8, 10)}/${MESES[+iso.slice(5, 7) - 1]}`;

function mascara(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 14);
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function Numero({ n, rotulo }: { n: string; rotulo: string }) {
  return (
    <div className="border-t-2 border-forest-500 pt-2.5">
      <dt className="font-display text-2xl tracking-tight text-ink md:text-3xl">
        {n}
      </dt>
      <dd className="mt-0.5 text-sm leading-snug text-ink-muted">{rotulo}</dd>
    </div>
  );
}

/**
 * Topo da página: texto + campo à esquerda; à direita, a conversa de exemplo até
 * a pessoa consultar, e aí o resultado no lugar dela. Tudo cabe na primeira tela.
 */
export function RaioXTopo({
  intro,
  vitrine,
}: {
  intro: React.ReactNode;
  vitrine: React.ReactNode;
}) {
  const [cnpj, setCnpj] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [r, setR] = useState<Resultado | null>(null);
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // No celular o resultado fica abaixo do campo: rola até ele.
    if (r && caixa.current && window.innerWidth < 1024)
      caixa.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [r]);

  async function consultar(e: React.FormEvent) {
    e.preventDefault();
    const d = cnpj.replace(/\D/g, "");
    if (d.length !== 14) {
      setErro("O CNPJ tem 14 números. Confere e tenta de novo.");
      return;
    }
    setErro("");
    setCarregando(true);
    try {
      const resp = await fetch(`${API}?cnpj=${d}`);
      if (resp.status === 429)
        throw new Error(
          "Muitas consultas seguidas. Espera um minuto e tenta de novo.",
        );
      if (!resp.ok)
        throw new Error(
          "O raio-x não respondeu agora. Tenta de novo ou peça pelo WhatsApp.",
        );
      const dados: Resultado = await resp.json();
      setR(dados);
      (
        window as unknown as {
          umami?: { track: (n: string, d?: object) => void };
        }
      ).umami?.track("raiox-site-consulta", {
        status: dados.status,
      });
    } catch (x) {
      setErro(
        x instanceof Error ? x.message : "Algo deu errado. Tenta de novo.",
      );
    } finally {
      setCarregando(false);
    }
  }

  const g = r?.regional;
  const mesa = g ? naMesa(g) : null;
  const ab =
    g?.abertas && g.abertas.dispensa + g.abertas.pregao > 0 ? g.abertas : null;
  const zap = waLink(
    ab
      ? `Fiz o raio-x no site (CNPJ ${cnpj}) e vi ${ab.dispensa + ab.pregao} compras abertas do meu ramo. Quero participar`
      : mesa && mesa.falta > 0
        ? `Fiz o raio-x no site (CNPJ ${cnpj}): a empresa típica do meu ramo vendeu ${reais(mesa.mediana)} pro governo e eu ${reais(mesa.sua)}. Quero conversar sobre como entrar nessas compras`
        : `Fiz o raio-x no site (CNPJ ${cnpj}). Quero meu raio-x completo`,
  );

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
      <div>
        {intro}
        <form
          onSubmit={consultar}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="cnpj" className="sr-only">
            CNPJ da empresa
          </label>
          <input
            id="cnpj"
            inputMode="numeric"
            autoComplete="off"
            placeholder="00.000.000/0000-00"
            value={cnpj}
            onChange={(e) => setCnpj(mascara(e.target.value))}
            className="w-full rounded-full border border-line-strong bg-bg-elevated px-6 py-3.5 text-base text-ink placeholder:text-ink-faint focus:border-forest-500 focus:outline-none sm:max-w-xs"
          />
          <button
            type="submit"
            disabled={carregando}
            data-umami-event="raiox-site-enviar"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-500 px-7 py-3.5 text-sm font-medium text-bg transition-all duration-300 ease-out-quart hover:-translate-y-0.5 hover:bg-forest-700 disabled:opacity-60"
          >
            {carregando ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            Ver meu raio-x
          </button>
        </form>
        {erro && <p className="mt-3 text-sm text-gold-700">{erro}</p>}
        <p className="mt-4 text-sm text-ink-faint">
          Prefere pelo WhatsApp?{" "}
          <a
            href={waLink("Quero meu raio-x")}
            target="_blank"
            rel="noopener"
            data-umami-event="raiox-cta-whatsapp"
            data-umami-event-local="topo"
            className="text-forest-500 underline underline-offset-2"
          >
            Mande o CNPJ por lá
          </a>
          .
        </p>
      </div>

      <div
        ref={caixa}
        className="scroll-mt-24 lg:flex lg:min-h-[580px] lg:items-center"
      >
        {!r ? (
          vitrine
        ) : (
          <div
            className="mx-auto w-full max-w-[460px] rounded-2xl border border-line bg-bg-elevated p-6 shadow-[0_32px_80px_-40px_rgba(15,27,21,0.35)] md:p-7"
            aria-live="polite"
          >
            {r.status === "ok" || r.status === "fora_amrr" ? (
              <>
                <p className="truncate text-xs uppercase tracking-[0.14em] text-ink-faint">
                  {r.razao}
                </p>
                <p className="mt-1.5 font-display text-xl leading-tight tracking-tight text-ink">
                  {r.ramo}
                </p>
                {g ? (
                  <>
                    <p className="mt-4 text-sm font-medium text-ink">
                      {UF[g.uf]
                        ? `${UF[g.uf][0].toUpperCase()}${UF[g.uf].slice(1)}`
                        : g.uf}
                      , {periodo(g.itens_periodo)}
                    </p>
                    <dl className="mt-3 grid grid-cols-2 gap-x-5 gap-y-4">
                      <Numero n={num(g.itens)} rotulo="itens comprados" />
                      <Numero
                        n={reais(g.valor_homologado)}
                        rotulo="homologados"
                      />
                      <Numero n={num(g.dispensa)} rotulo="itens por dispensa" />
                      <Numero
                        n={`${num(g.pct_sem_fornecedor)}%`}
                        rotulo="sem fornecedor"
                      />
                    </dl>
                    {g.top3.length > 0 && (
                      <p className="mt-4 line-clamp-2 text-sm text-ink-muted">
                        Quem mais vendeu: {g.top3.map((f) => f.nome).join(", ")}
                      </p>
                    )}
                    {!mesa && (
                      <p className="mt-2 text-sm text-ink-muted">
                        Sua empresa aparece em{" "}
                        <strong className="text-ink">
                          {num(g.contratos_empresa)}
                        </strong>{" "}
                        contratos desse ramo.
                      </p>
                    )}
                  </>
                ) : (
                  <p className="mt-4 text-sm text-ink-muted">
                    O detalhe por estado é do Amazonas e de Roraima. No resto do
                    país, vai o número nacional:
                  </p>
                )}
                {r.nacional && (
                  <p className="mt-2 text-sm text-ink-muted">
                    No Brasil: cerca de{" "}
                    <strong className="text-ink">
                      {reais(r.nacional.valor_ano)}/ano
                    </strong>{" "}
                    desse ramo.
                  </p>
                )}
                {mesa && g && (
                  <div className="mt-5 rounded-xl bg-forest-900 p-5 text-bg">
                    {mesa.falta > 0 ? (
                      <>
                        <p className="text-xs uppercase tracking-[0.14em] text-forest-300">
                          {mesa.sua > 0
                            ? "Dá pra vender mais"
                            : "Ficou na mesa"}
                        </p>
                        <p className="mt-1.5 font-display text-3xl leading-none tracking-tight">
                          {reais(mesa.falta)}
                        </p>
                        <p className="mt-2.5 text-sm leading-snug text-bg/75">
                          De {mesa.periodo}, a empresa típica do seu ramo{" "}
                          {UF[g.uf] ?? `em ${g.uf}`} vendeu{" "}
                          <strong className="text-bg">
                            {reais(mesa.mediana)}
                          </strong>{" "}
                          pro governo. A sua vendeu{" "}
                          <strong className="text-bg">{reais(mesa.sua)}</strong>
                          . Vamos conversar sobre como você entra nessas
                          compras?
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-xs uppercase tracking-[0.14em] text-forest-300">
                          Você já está na frente
                        </p>
                        <p className="mt-2 text-sm leading-snug text-bg/75">
                          De {mesa.periodo}, sua empresa vendeu{" "}
                          <strong className="text-bg">{reais(mesa.sua)}</strong>{" "}
                          pro governo, acima da empresa típica do ramo (
                          {reais(mesa.mediana)}). A Tribe acha as próximas
                          compras antes dos {num(mesa.n)} concorrentes. Vamos
                          conversar?
                        </p>
                      </>
                    )}
                  </div>
                )}
                {ab && (
                  <div className="mt-3 rounded-xl border border-forest-500/40 bg-forest-50 p-5">
                    <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-forest-700">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-500 opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-forest-500" />
                      </span>
                      Abertas agora
                    </p>
                    <p className="mt-1.5 text-sm leading-snug text-ink">
                      {ab.dispensa > 0 && (
                        <strong>
                          {ab.dispensa}{" "}
                          {ab.dispensa === 1 ? "dispensa" : "dispensas"}
                        </strong>
                      )}
                      {ab.dispensa > 0 && ab.pregao > 0 && " e "}
                      {ab.pregao > 0 && (
                        <strong>
                          {ab.pregao} {ab.pregao === 1 ? "pregão" : "pregões"}
                        </strong>
                      )}{" "}
                      do seu ramo recebendo proposta
                      {ab.valor > 0 && <>, {reais(ab.valor)} estimados</>}.
                      {ab.proxima && (
                        <> A primeira fecha em {diaMes(ab.proxima)}.</>
                      )}
                    </p>
                    <ul className="mt-3 flex flex-col gap-1.5">
                      {ab.exemplos.slice(0, 2).map((e) => (
                        <li
                          key={e.objeto + e.prazo}
                          className="line-clamp-1 text-xs text-ink-muted"
                        >
                          <span className="text-forest-700">
                            {diaMes(e.prazo)}
                          </span>{" "}
                          · {e.municipio} · {e.objeto}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={zap}
                    target="_blank"
                    rel="noopener"
                    data-umami-event="raiox-cta-whatsapp"
                    data-umami-event-local="resultado"
                    data-umami-event-na-mesa={
                      mesa ? String(Math.round(mesa.falta)) : "sem"
                    }
                    data-umami-event-abertas={
                      ab ? String(ab.dispensa + ab.pregao) : "0"
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-forest-500 px-6 py-3 text-sm font-medium text-bg transition-all duration-300 ease-out-quart hover:-translate-y-0.5 hover:bg-forest-700"
                  >
                    {ab
                      ? "Quero participar dessas"
                      : mesa && mesa.falta > 0
                        ? "Quero entrar nessas compras"
                        : "Quero ver como participar"}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <span className="text-xs text-ink-faint">
                    Fonte: PNCP e Receita Federal
                  </span>
                </div>
              </>
            ) : (
              <p className="text-ink-muted">
                {r.aviso || "Não achei esse CNPJ na base. Confere o número."}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
