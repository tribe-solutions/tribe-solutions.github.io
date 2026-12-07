import Image from "next/image";

/**
 * Grupo de WhatsApp do cliente com o Tucano, reconstruído com dados de exemplo.
 *
 * Os textos seguem o formato real das mensagens do Tucano (tribe-squad,
 * tucano/texto.py: aviso de licitação nova e confirmação do "quero"); órgão,
 * número e valores são ilustrativos, e a legenda de quem usa o componente diz
 * isso. Só elementos que existem no WhatsApp: cabeçalho do grupo, bolhas, hora.
 */

const LINK = "https://tucano.tribesolutions.com.br/f/7-2193-a81f3c";

type Msg = { de: "tucano" | "eu"; hora: string; corpo: React.ReactNode };

const mensagens: Msg[] = [
  {
    de: "tucano",
    hora: "08:02",
    corpo: (
      <>
        <b>Nova: Dispensa 41/2026</b> · Secretaria de Educação · Manacapuru/AM · R$ 18.430,00 ·
        prazo 12/12 9h · via Compras.gov.br
        <br />
        Material elétrico e hidráulico para manutenção das escolas municipais
        <br />
        Responda <b>quero</b> ou <b>pula &lt;motivo&gt;</b>:{" "}
        <span className="break-all text-[#027eb5]">{LINK}</span>
      </>
    ),
  },
  { de: "eu", hora: "08:14", corpo: "quero" },
  {
    de: "tucano",
    hora: "08:14",
    corpo: (
      <>
        Anotado, Marina: vamos entrar na <b>Dispensa 41/2026</b>. A proposta já está sendo
        montada.
      </>
    ),
  },
];

export function TucanoChat({ className = "" }: { className?: string }) {
  return (
    <div
      className={`mx-auto w-full max-w-[400px] overflow-hidden rounded-[2.2rem] border-[10px] border-[#0d120f] bg-[#efeae2] shadow-[0_40px_90px_-45px_rgba(15,27,21,0.55)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-[#e9edef] bg-white px-4 py-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dfe5e7]">
          <Image src="/brand/symbol-on-light.webp" alt="" width={28} height={28} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold text-[#111b21]">
            Licitações · Sua Empresa
          </p>
          <p className="truncate text-xs text-[#667781]">Tucano, Marina, Paulo, você</p>
        </div>
      </div>
      <div
        className="flex flex-col gap-1.5 px-3 pb-4 pt-3"
        style={{
          backgroundImage: "radial-gradient(rgba(0,0,0,.035) 1.2px, transparent 1.3px)",
          backgroundSize: "20px 20px",
        }}
      >
        <span className="mb-1 self-center rounded-md bg-white px-3 py-0.5 text-[11.5px] text-[#54656f] shadow-[0_1px_.5px_rgba(11,20,26,.13)]">
          Hoje
        </span>
        {mensagens.map((m, i) => (
          <div
            key={i}
            className={`max-w-[88%] rounded-lg px-2.5 pb-1.5 pt-1.5 text-[14px] leading-snug text-[#111b21] shadow-[0_1px_.5px_rgba(11,20,26,.13)] ${
              m.de === "eu"
                ? "self-end rounded-tr-none bg-[#d9fdd3]"
                : "self-start rounded-tl-none bg-white"
            }`}
          >
            {m.de === "tucano" && (
              <p className="mb-0.5 text-[12.5px] font-semibold text-[#1f7a4a]">Tucano</p>
            )}
            {m.corpo}
            <span className="float-right ml-2.5 mt-1.5 -mb-1 text-[11px] text-[#667781]">
              {m.hora}
              {m.de === "eu" && <span className="ml-0.5 tracking-[-3px] text-[#53bdeb]">✓✓</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
