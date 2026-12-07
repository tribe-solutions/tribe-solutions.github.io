import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TucanoChat } from "./TucanoChat";
import { waLink } from "@/lib/site";

export const WHATSAPP_TUCANO = waLink(
  "Quero receber as licitações da minha empresa no WhatsApp (Tucano).",
);

const pontos = [
  "Todo dia, só os editais que combinam com o ramo da sua empresa",
  "Você responde quero ou pula, no grupo ou na área do cliente",
  "A Tribe monta a proposta, assina, envia e avisa até o resultado",
];

/** Seção da home que leva ao serviço de licitação para outras empresas (/tucano). */
export function Tucano() {
  return (
    <section id="tucano" className="border-y border-line bg-bg-elevated py-20 md:py-28">
      <div className="container-tight">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div data-reveal className="order-2 lg:order-1">
            <TucanoChat />
            <p className="mt-3 text-center text-sm text-ink-faint">
              Grupo de WhatsApp com o Tucano. Mensagens no formato real; edital de exemplo.
            </p>
          </div>
          <div
            data-reveal
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
            className="order-1 lg:order-2"
          >
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-forest-500">
              Licitações · Tucano
            </p>
            <h2 className="mt-3 text-balance text-3xl leading-[1.1] tracking-tight text-ink md:text-4xl">
              Venda para o governo sem virar especialista em edital.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">
              O Tucano é a plataforma de licitações da Tribe. Ele lê os editais publicados no
              país, avisa no WhatsApp da sua empresa o que é do seu ramo e, quando você diz
              quero, o nosso time cuida da proposta até o resultado.
            </p>
            <ul className="mt-6 flex flex-col gap-2.5">
              {pontos.map((p) => (
                <li key={p} className="flex gap-3 text-ink-muted">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-500" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/tucano"
                data-umami-event="tucano-home-conhecer"
                className="inline-flex items-center gap-2 rounded-full bg-forest-500 px-6 py-3 text-sm font-medium text-bg transition-all duration-300 ease-out-quart hover:-translate-y-0.5 hover:bg-forest-700"
              >
                Ver como funciona
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="/editais/"
                data-umami-event="tucano-home-editais"
                className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                Editais abertos hoje
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
