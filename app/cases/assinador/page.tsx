import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { AssinadorCelular, AssinadorPainel } from "@/components/case/AssinadorMockup";
import { waProps } from "@/lib/whatsapp";
import { breadcrumbJsonLd, caseJsonLd, ldJson } from "@/lib/structured-data";

const TITULO = "Assinador Tribe: o contrato sai assinado pela empresa e volta pago";
const DESCRICAO =
  "Plataforma própria de assinatura eletrônica da Tribe. O contrato nasce com o carimbo ICP-Brasil da empresa, o cliente assina pelo link no celular, as testemunhas são avisadas por e-mail e, quando a última assina, a cobrança por PIX sai sozinha.";

export const metadata: Metadata = {
  title: "Assinador Tribe: assinatura eletrônica de contratos com ICP-Brasil",
  description: DESCRICAO,
  alternates: { canonical: "/cases/assinador" },
  openGraph: {
    type: "article",
    url: "/cases/assinador",
    title: TITULO,
    description: DESCRICAO,
    // Repetido de propósito: no Next o openGraph do filho SUBSTITUI o do pai.
    images: [{ url: "/og-banner.png", width: 1200, height: 630, alt: "Tribe Solutions" }],
  },
};

/** A ordem real de um contrato da Tribe desde 10/12/2026. */
const PASSOS = [
  {
    titulo: "Nasce assinado",
    texto:
      "O contrato é gerado a partir dos dados do pedido e já sai com a assinatura da empresa por certificado e-CNPJ ICP-Brasil. Ninguém imprime, ninguém espera o diretor voltar de viagem.",
  },
  {
    titulo: "Cliente pelo link",
    texto:
      "Quem vendeu manda um link pelo WhatsApp. O cliente abre no celular, lê, assina com o dedo e conclui. Sem criar conta e sem instalar aplicativo.",
  },
  {
    titulo: "Testemunhas na sequência",
    texto:
      "Só depois do cliente as duas testemunhas recebem o e-mail. A ordem é da plataforma, não da memória de alguém, então nenhuma testemunha assina contrato que o cliente ainda não aceitou.",
  },
  {
    titulo: "PDF final e auditoria",
    texto:
      "Com todas as assinaturas, o PDF final é baixado junto com o relatório de auditoria: e-mail, IP, data e hora de cada passo de cada pessoa.",
  },
  {
    titulo: "Cobrança e funil",
    texto:
      "A página de pagamento com PIX e QR code libera sozinha, o extrato é conferido de tempos em tempos e o card do cliente anda no funil de vendas: assinaturas, pagamento, ganho.",
  },
];

export default function AssinadorCase() {
  return (
    <>
      <ScrollReveal />
      <Nav />
      <main className="flex-1">
        {/* ---------- Abertura ---------- */}
        <section className="py-16 md:py-24">
          <div className="container-tight">
            <div data-reveal className="max-w-3xl">
              <Link
                href="/#cases"
                className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4" />
                Cases
              </Link>

              <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-forest-500">
                Produto próprio · Assinatura eletrônica
              </p>
              <h1 className="mt-3 text-balance text-4xl leading-[1.08] tracking-tight text-ink md:text-6xl">
                O contrato sai assinado e volta pago.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
                O Assinador Tribe é a plataforma de assinatura eletrônica que a própria Tribe
                usa nos contratos dela. A empresa assina com certificado ICP-Brasil antes de o
                documento sair, o cliente assina pelo celular e a cobrança acontece no fim, sem
                ninguém conferir planilha.
              </p>
            </div>

            <figure data-reveal className="mt-14 md:mt-20">
              <AssinadorPainel />
              <figcaption className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-faint">
                Um contrato no meio do caminho: empresa e cliente já assinaram, a primeira
                testemunha foi avisada e o PIX espera. Reconstrução da tela com uma contratante
                fictícia, porque toda tela real tem nome e CPF de quem assinou.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- O caminho ---------- */}
        <section className="border-y border-line bg-bg-elevated py-16 md:py-24">
          <div className="container-tight">
            <div data-reveal className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-forest-500">
                Do pedido ao pagamento
              </p>
              <h2 className="mt-3 text-3xl tracking-tight text-ink md:text-4xl">
                Cinco passos, nenhum deles manual.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                Ferramenta de assinatura costuma parar no PDF assinado. O trabalho chato vem
                depois: cobrar, conferir se pagou, atualizar o CRM. Aqui o contrato só termina
                quando o dinheiro cai.
              </p>
            </div>

            <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
              {PASSOS.map((p, i) => (
                <li
                  key={p.titulo}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                  className="rounded-2xl border border-line bg-bg p-6"
                >
                  <span className="font-display text-sm text-gold-700">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-lg tracking-tight text-ink">{p.titulo}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Validade ---------- */}
        <section className="border-b border-line bg-forest-900 py-16 text-bg md:py-24">
          <div className="container-tight">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div data-reveal>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-300">
                  Validade
                </p>
                <h2 className="mt-3 text-balance text-3xl tracking-tight text-bg md:text-4xl">
                  Uma assinatura não apaga a outra.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-bg/70">
                  O erro comum é a plataforma de assinatura gerar um PDF novo por cima do
                  original. Aí o carimbo ICP-Brasil da empresa, aplicado antes, deixa de valer.
                  Aqui cada assinatura é acrescentada ao arquivo sem mexer no que já estava
                  assinado, e o PDF final carrega todas, conferíveis em qualquer validador.
                </p>
              </div>

              <div data-reveal className="lg:pt-16">
                <p className="text-lg leading-relaxed text-bg/70">
                  A base legal está no próprio contrato: a MP 2.200-2/2001, art. 10, § 2º,
                  admite outros meios de comprovar autoria aceitos pelas partes, e a Lei
                  14.063/2020 define as assinaturas simples, avançada e qualificada. A da
                  empresa é qualificada, por certificado ICP-Brasil; a do cliente é eletrônica,
                  com a trilha de auditoria como prova.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-bg/70">
                  Sem custo por envelope de terceiros: o servidor é da Tribe.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Celular ---------- */}
        <section className="py-16 md:py-24">
          <div className="container-tight">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div data-reveal>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-forest-500">
                  Do lado do cliente
                </p>
                <h2 className="mt-3 text-3xl tracking-tight text-ink md:text-4xl">
                  Um link e um botão.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                  O cliente não precisa de certificado digital, de conta nem de computador. Abre
                  o link que chegou no WhatsApp, lê o contrato, desenha a assinatura e conclui.
                  O link carrega a marca da empresa que vendeu, com o preview certo quando é
                  colado na conversa.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                  O primeiro uso foi em casa: desde dezembro de 2026 os contratos da própria
                  Tribe, de licença, implantação e e-mail corporativo, passam por aqui.
                </p>
              </div>

              <figure data-reveal className="min-w-0">
                <AssinadorCelular />
                <figcaption className="mt-4 text-center text-sm leading-relaxed text-ink-faint">
                  A tela que a contratante vê. Reconstrução com dados fictícios.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ---------- Fechamento ---------- */}
        <section className="border-t border-line bg-forest-50 py-16 md:py-24">
          <div className="container-tight">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div data-reveal>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-forest-500">
                  Para quem
                </p>
                <h2 className="mt-3 text-3xl tracking-tight text-ink md:text-4xl">
                  Empresas e órgãos públicos.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                  Serve para quem fecha contrato com cliente, coleta assinatura de fornecedor ou
                  precisa que a instituição assine com o próprio certificado A1 antes de o
                  documento circular. Prefeituras, câmaras e autarquias contratam por licitação
                  ou dispensa.
                </p>
              </div>

              <div data-reveal className="lg:pt-16">
                <h2 className="text-balance text-3xl leading-[1.15] tracking-tight text-ink md:text-4xl">
                  Quanto tempo o seu contrato passa esperando assinatura?
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                  Se a resposta envolve impressora, motoboy ou um &quot;já assinou?&quot; no
                  grupo, dá para começar por aí.
                </p>
                <a
                  {...waProps(
                    "SITE-CASE-ASSINADOR",
                    "Vi o case do Assinador Tribe e queria conversar sobre assinatura eletrônica.",
                  )}
                  data-umami-event="case-whatsapp"
                  data-umami-event-case="assinador"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest-500 px-7 py-3.5 text-sm font-medium text-bg transition-all duration-300 ease-out-quart hover:-translate-y-0.5 hover:bg-forest-700"
                >
                  Falar sobre assinatura eletrônica
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldJson(
            caseJsonLd({
              caminho: "/cases/assinador/",
              titulo: TITULO,
              descricao: DESCRICAO,
              produto: "Assinador Tribe",
              categoria: "BusinessApplication",
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldJson(breadcrumbJsonLd([["Assinador Tribe", "/cases/assinador/"]])),
        }}
      />
    </>
  );
}
