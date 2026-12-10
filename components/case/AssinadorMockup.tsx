/**
 * Reconstrução das telas do Assinador Tribe (assinar.tribesolutions.com.br).
 *
 * Por que não é captura de tela: toda tela real tem nome, CPF e e-mail de quem
 * assinou um contrato de verdade, e abrir o link de um cliente para tirar print
 * registraria uma visualização falsa na trilha de auditoria dele. As telas foram
 * remontadas com uma contratante fictícia, na ordem real de um contrato da
 * Tribe: carimbo ICP-Brasil da Tribe, contratante pelo link, testemunhas por
 * e-mail, PDF final com auditoria e cobrança.
 */
import { Check, Clock, ShieldCheck } from "lucide-react";

type Assinatura = {
  papel: string;
  nome: string;
  como: string;
  estado: "feito" | "agora" | "espera";
};

const ASSINATURAS: Assinatura[] = [
  {
    papel: "Contratada",
    nome: "Tech Tribe Solutions",
    como: "e-CNPJ ICP-Brasil, na abertura",
    estado: "feito",
  },
  {
    papel: "Contratante",
    nome: "Loja Exemplo Ltda.",
    como: "pelo link, no celular",
    estado: "feito",
  },
  { papel: "Testemunha 1", nome: "Avisada por e-mail", como: "depois da contratante", estado: "agora" },
  { papel: "Testemunha 2", nome: "Avisada por e-mail", como: "depois da contratante", estado: "espera" },
];

function Cromo({ url, escuro = false }: { url: string; escuro?: boolean }) {
  return (
    <div
      className={`flex items-center gap-1.5 border-b px-4 py-2.5 ${
        escuro ? "border-bg/10 bg-bg/[0.04]" : "border-line bg-forest-50"
      }`}
    >
      <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
      <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
      <span className={`ml-3 truncate text-[11px] ${escuro ? "text-bg/45" : "text-ink-faint"}`}>
        {url}
      </span>
    </div>
  );
}

function Selo({ estado }: { estado: Assinatura["estado"] }) {
  if (estado === "feito")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-forest-500/10 px-2 py-0.5 text-[10px] font-medium text-forest-700">
        <Check className="h-3 w-3" /> assinado
      </span>
    );
  if (estado === "agora")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-gold-300/40 px-2 py-0.5 text-[10px] font-medium text-ink">
        <Clock className="h-3 w-3" /> e-mail enviado
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-line px-2 py-0.5 text-[10px] font-medium text-ink-faint">
      na fila
    </span>
  );
}

/**
 * Painel de um contrato no meio do caminho: duas assinaturas feitas, as
 * testemunhas avisadas, o PIX ainda bloqueado.
 */
export function AssinadorPainel() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-bg shadow-[0_40px_80px_-50px_rgba(15,27,21,0.45)]">
      <Cromo url="assinar.tribesolutions.com.br" />
      <div className="grid gap-0 md:grid-cols-[1.1fr_1fr]">
        {/* Documento */}
        <div className="border-b border-line bg-bg-elevated p-5 md:border-b-0 md:border-r md:p-7">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-ink-faint">
            Contrato TTS-2026/0XX
          </p>
          <p className="mt-1 font-display text-lg tracking-tight text-ink">
            Licença de uso e implantação
          </p>
          <div className="mt-4 space-y-1.5">
            {[100, 92, 96, 70, 88, 94, 60].map((w, i) => (
              <div key={i} className="h-1.5 rounded bg-line" style={{ width: `${w}%` }} />
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {ASSINATURAS.map((a) => (
              <div
                key={a.papel}
                className={`rounded-lg border p-2.5 ${
                  a.estado === "feito"
                    ? "border-forest-500/40 bg-forest-500/[0.06]"
                    : a.estado === "agora"
                      ? "border-gold-500/50 bg-gold-300/15"
                      : "border-dashed border-line-strong"
                }`}
              >
                {a.estado === "feito" ? (
                  <p className="font-display text-sm italic text-forest-700">
                    {a.papel === "Contratada" ? "Tech Tribe" : "B. de Souza"}
                  </p>
                ) : (
                  <p className="text-sm text-ink-faint">&nbsp;</p>
                )}
                <div className="mt-1 h-px bg-ink/20" />
                <p className="mt-1 text-[10px] text-ink-muted">{a.papel}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Acompanhamento */}
        <div className="p-5 md:p-7">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-ink-faint">
            Quem já assinou
          </p>
          <ul className="mt-3 divide-y divide-line">
            {ASSINATURAS.map((a) => (
              <li key={a.papel} className="flex items-start justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm text-ink">{a.nome}</p>
                  <p className="text-[11px] text-ink-faint">
                    {a.papel} · {a.como}
                  </p>
                </div>
                <Selo estado={a.estado} />
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center gap-2 rounded-lg border border-dashed border-line-strong px-3 py-2.5 text-xs text-ink-faint">
            <ShieldCheck className="h-4 w-4 shrink-0 text-forest-500" />
            Cobrança por PIX libera quando a última testemunha assinar.
          </div>
        </div>
      </div>
    </div>
  );
}

/** A tela que a contratante vê no celular: o documento e um botão. */
export function AssinadorCelular() {
  return (
    <div className="mx-auto w-[260px] overflow-hidden rounded-[2rem] border-[6px] border-forest-900 bg-bg shadow-[0_40px_80px_-40px_rgba(15,27,21,0.55)]">
      <div className="flex items-center justify-between bg-forest-900 px-4 pb-2 pt-1 text-[9px] text-bg/70">
        <span>9:41</span>
        <span className="h-1.5 w-14 rounded-full bg-bg/20" />
        <span>5G</span>
      </div>
      <div className="border-b border-line px-4 py-3">
        <p className="text-[10px] text-ink-faint">Tech Tribe Solutions enviou</p>
        <p className="text-sm font-medium text-ink">Contrato para assinar</p>
      </div>
      <div className="space-y-1.5 px-4 py-4">
        {[100, 90, 96, 84, 92, 70, 95, 88].map((w, i) => (
          <div key={i} className="h-1.5 rounded bg-line" style={{ width: `${w}%` }} />
        ))}
        <div className="!mt-5 rounded-lg border-2 border-dashed border-gold-500/70 bg-gold-300/15 px-3 py-4 text-center">
          <p className="font-display text-base italic text-forest-700">B. de Souza</p>
          <div className="mx-auto mt-1 h-px w-3/4 bg-ink/25" />
          <p className="mt-1 text-[10px] text-ink-muted">Contratante</p>
        </div>
      </div>
      <div className="px-4 pb-5">
        <div className="rounded-full bg-forest-500 py-2.5 text-center text-xs font-medium text-bg">
          Assinar e concluir
        </div>
        <p className="mt-2 text-center text-[9px] text-ink-faint">Sem cadastro, sem instalar nada</p>
      </div>
    </div>
  );
}

/** Miniatura da grade de cases (4:3). */
export function AssinadorMiniatura() {
  return (
    <div className="absolute inset-0 flex flex-col bg-gradient-to-br from-forest-900 to-forest-700">
      <Cromo url="assinar.tribesolutions.com.br" escuro />
      <div className="flex flex-1 gap-3 p-4">
        <div className="flex flex-1 flex-col gap-1.5 rounded-md bg-bg/[0.06] p-3">
          {[100, 85, 92, 70, 88].map((w, i) => (
            <div key={i} className="h-1 rounded bg-bg/15" style={{ width: `${w}%` }} />
          ))}
          <div className="mt-auto grid grid-cols-2 gap-1.5">
            {ASSINATURAS.map((a, i) => (
              <div
                key={a.papel}
                className={`cascade rounded-sm p-1.5 ${
                  a.estado === "feito" ? "bg-forest-300/25" : a.estado === "agora" ? "bg-gold-300/30" : "bg-bg/[0.06]"
                }`}
                style={{ "--cascade-i": i } as React.CSSProperties}
              >
                <div className="h-0.5 w-2/3 rounded bg-bg/40" />
                <p className="mt-1 truncate text-[7px] text-bg/55">{a.papel}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between px-4 pb-3 text-[9px] text-bg/50">
        <span className="inline-flex items-center gap-1">
          <span className="h-1 w-1 animate-pulse rounded-full bg-gold-300" />
          aguardando testemunha
        </span>
        <span>ICP-Brasil ✓</span>
      </div>
    </div>
  );
}
