import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  FileSignature,
  FileText,
  LayoutDashboard,
  MessageCircle,
  ShieldCheck,
  Target,
} from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TucanoChat } from "@/components/TucanoChat";
import { TucanoVideo } from "@/components/TucanoVideo";
import { waLink } from "@/lib/site";

const TITULO = "Tucano: as licitações da sua empresa, no seu WhatsApp";
const DESCRICAO =
  "Plataforma de licitações da Tribe Solutions. O Tucano avisa no WhatsApp os editais do ramo da sua empresa; você responde quero e o time da Tribe monta, assina e envia a proposta.";

export const metadata: Metadata = {
  title: "Tucano: plataforma de licitações no WhatsApp | Tribe Solutions",
  description: DESCRICAO,
  alternates: { canonical: "/tucano" },
  openGraph: {
    type: "website",
    url: "/tucano",
    title: TITULO,
    description: DESCRICAO,
    // Repetido de propósito: no Next o openGraph do filho SUBSTITUI o do pai.
    images: [{ url: "/tucano/como-funciona.jpg", width: 1920, height: 1080, alt: "Tucano, licitações no WhatsApp" }],
  },
};

/** Mensagem própria da página: na chegada dá pra saber que o lead veio daqui. */
const WHATSAPP = waLink("Vi a página do Tucano e quero receber as licitações da minha empresa no WhatsApp.");
const PAINEL = "https://tucano.tribesolutions.com.br/";

const passos = [
  {
    n: "01",
    titulo: "Raio-x pelo CNPJ",
    texto: "Pelo CNPJ a gente vê o ramo da empresa, o que o governo compra dele e em quais portais.",
  },
  {
    n: "02",
    titulo: "Aviso no WhatsApp",
    texto: "Todo dia o Tucano avisa no grupo da sua empresa os editais que combinam: órgão, valor, prazo e onde disputar.",
  },
  {
    n: "03",
    titulo: "Você decide",
    texto: "Responde quero ou pula, no grupo ou na área do cliente. O motivo do pula ensina o que filtrar.",
  },
  {
    n: "04",
    titulo: "A Tribe faz o resto",
    texto: "Proposta, documentos, assinatura digital e envio. A sessão e o resultado chegam no mesmo grupo.",
  },
];

const recursos = [
  {
    icon: Target,
    titulo: "Só o que é do seu ramo",
    texto: "O Tucano lê o objeto e os itens de cada edital publicado no PNCP e nos portais. Chega para você o que a sua empresa pode fornecer.",
  },
  {
    icon: MessageCircle,
    titulo: "Tudo no WhatsApp",
    texto: "Um grupo da sua empresa com o Tucano e o time da Tribe. Sem sistema novo para aprender e sem senha.",
  },
  {
    icon: LayoutDashboard,
    titulo: "Área do cliente",
    texto: "Mande painel no grupo e receba o link da sua área: o que espera decisão, o que está em preparo, enviadas e ganhas.",
  },
  {
    icon: FileText,
    titulo: "Edital resumido",
    texto: "Cada aviso abre uma ficha com o resumo, os itens, a plataforma da disputa e o PDF oficial do edital.",
  },
  {
    icon: ShieldCheck,
    titulo: "Documentação em dia",
    texto: "Certidões e cadastros conferidos antes de cada envio, para a proposta não cair na habilitação.",
  },
  {
    icon: FileSignature,
    titulo: "Proposta assinada",
    texto: "A proposta sai no padrão do edital, com assinatura digital ICP-Brasil, e é enviada na plataforma certa.",
  },
];

const faq = [
  {
    p: "Que tipo de empresa o Tucano atende?",
    r: "Empresas que vendem o que prefeituras, secretarias, universidades e órgãos federais compram: material de construção e elétrico, alimentos, limpeza, uniformes, equipamentos, serviços. Empresas de software e TI ficam de fora, porque a própria Tribe disputa nesse ramo.",
  },
  {
    p: "Preciso ter cadastro nos portais de compras?",
    r: "Ajuda, mas não precisa começar com tudo pronto. Na implantação a gente confere o que a empresa já tem e faz os cadastros que faltam nos portais do seu ramo.",
  },
  {
    p: "Quem decide se a empresa participa?",
    r: "Sempre você. O Tucano só avisa; nada é enviado sem o seu quero. O preço da proposta também é combinado com você antes do envio.",
  },
  {
    p: "Quanto custa?",
    r: "Uma mensalidade baixa e um percentual só sobre o que a sua empresa ganhar. Na conversa a gente mostra o plano e quantos editais do seu ramo saem por mês.",
  },
];

export default function TucanoPage() {
  return (
    <>
      <ScrollReveal />
      <Nav />
      <main className="flex-1">
        {/* ---------- Abertura ---------- */}
        <section className="py-16 md:py-24">
          <div className="container-tight">
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
              <div data-reveal>
                <Link
                  href="/#tucano"
                  className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Início
                </Link>
                <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-forest-500">
                  Licitações · Plataforma Tucano
                </p>
                <h1 className="mt-3 text-balance text-4xl leading-[1.06] tracking-tight text-ink md:text-6xl">
                  As licitações da sua empresa, <em className="text-gold-700">no seu WhatsApp</em>.
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
                  Todo dia o governo abre milhares de compras. O Tucano avisa só o que é do seu
                  ramo, você responde quero, e o time da Tribe monta, assina e envia a proposta.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener"
                    data-umami-event="tucano-whatsapp"
                    data-umami-event-origem="pagina-topo"
                    className="inline-flex items-center gap-2 rounded-full bg-forest-500 px-7 py-3.5 text-sm font-medium text-bg transition-all duration-300 ease-out-quart hover:-translate-y-0.5 hover:bg-forest-700"
                  >
                    Quero o Tucano na minha empresa
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#como-funciona"
                    className="text-sm text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
                  >
                    Ver o vídeo (25 s)
                  </a>
                </div>
              </div>
              <figure data-reveal style={{ "--reveal-delay": "150ms" } as React.CSSProperties}>
                <TucanoChat />
                <figcaption className="mt-3 text-center text-sm text-ink-faint">
                  Mensagens no formato real do Tucano; edital de exemplo.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ---------- Vídeo ---------- */}
        <section id="como-funciona" className="scroll-mt-24 border-y border-line bg-bg-elevated py-16 md:py-24">
          <div className="container-tight">
            <div data-reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-forest-500">
                Como funciona
              </p>
              <h2 className="mt-3 text-3xl tracking-tight text-ink md:text-4xl">
                Do aviso ao resultado, em 25 segundos.
              </h2>
            </div>
            <div data-reveal className="mx-auto mt-10 max-w-5xl">
              <TucanoVideo origem="pagina" />
            </div>
            <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {passos.map((p, i) => (
                <li
                  key={p.n}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                >
                  <span className="font-display text-3xl text-gold-700">{p.n}</span>
                  <h3 className="mt-3 text-xl tracking-tight text-ink">{p.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Recursos ---------- */}
        <section className="py-16 md:py-24">
          <div className="container-tight">
            <div data-reveal className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-forest-500">
                O que vem no Tucano
              </p>
              <h2 className="mt-3 text-3xl tracking-tight text-ink md:text-4xl">
                Você vende. A burocracia fica com a gente.
              </h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {recursos.map(({ icon: Icon, titulo, texto }, i) => (
                <div
                  key={titulo}
                  data-reveal
                  style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as React.CSSProperties}
                  className="rounded-2xl border border-line bg-bg-elevated p-6"
                >
                  <Icon className="h-6 w-6 text-forest-700" strokeWidth={1.5} />
                  <h3 className="mt-4 text-xl tracking-tight text-ink">{titulo}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Prova ---------- */}
        <section className="border-y border-line bg-forest-900 py-16 text-bg md:py-24">
          <div className="container-tight">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
              <div data-reveal>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-300">
                  Feito por quem disputa
                </p>
                <h2 className="mt-3 text-3xl leading-[1.1] tracking-tight text-bg md:text-4xl">
                  O Tucano nasceu da operação de licitação da própria Tribe.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-bg/70">
                  É a mesma esteira que lê, filtra, monta e assina as propostas com que a Tribe vende
                  software para órgãos públicos e fundações de apoio. Agora ela trabalha para a sua
                  empresa.
                </p>
              </div>
              <div data-reveal className="grid grid-cols-2 gap-6">
                {[
                  { v: "40+", l: "licitações vencidas pela Tribe" },
                  { v: "11+", l: "FAPs e órgãos atendidos" },
                  { v: "ICP-Brasil", l: "assinatura digital das propostas" },
                  { v: "PNCP", l: "e portais lidos todos os dias" },
                ].map((f) => (
                  <div key={f.l} className="rounded-xl border border-bg/10 bg-bg/[0.03] px-5 py-4">
                    <p className="font-display text-3xl text-bg">{f.v}</p>
                    <p className="mt-1 text-sm text-bg/60">{f.l}</p>
                  </div>
                ))}
              </div>
            </div>
            <div data-reveal className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <a
                href="/editais/"
                data-umami-event="tucano-pagina-editais"
                className="inline-flex items-center gap-1.5 text-gold-300 underline decoration-gold-500/40 underline-offset-4 hover:decoration-gold-300"
              >
                Ver os editais abertos hoje <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PAINEL}
                data-umami-event="tucano-pagina-area-cliente"
                className="inline-flex items-center gap-1.5 text-bg/70 underline decoration-bg/30 underline-offset-4 hover:text-bg"
              >
                Já é cliente? Entrar na área do cliente
              </a>
            </div>
          </div>
        </section>

        {/* ---------- Dúvidas + chamada ---------- */}
        <section className="bg-forest-50 py-16 md:py-24">
          <div className="container-tight">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div data-reveal>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-forest-500">
                  Dúvidas
                </p>
                <dl className="mt-6 flex flex-col gap-6">
                  {faq.map((f) => (
                    <div key={f.p}>
                      <dt className="font-display text-xl tracking-tight text-ink">{f.p}</dt>
                      <dd className="mt-2 leading-relaxed text-ink-muted">{f.r}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div data-reveal className="lg:pt-10">
                <h2 className="text-balance text-3xl leading-[1.15] tracking-tight text-ink md:text-4xl">
                  Mande o CNPJ. A gente mostra o que o governo compra do seu ramo.
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                  Pelo WhatsApp, sem compromisso. A gente mostra o que o governo compra do seu ramo e
                  o que está aberto agora; se fizer sentido, monta o grupo da sua empresa com o
                  Tucano.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener"
                    data-umami-event="tucano-whatsapp"
                    data-umami-event-origem="pagina-fim"
                    className="inline-flex items-center gap-2 rounded-full bg-forest-500 px-7 py-3.5 text-sm font-medium text-bg transition-all duration-300 ease-out-quart hover:-translate-y-0.5 hover:bg-forest-700"
                  >
                    Falar no WhatsApp
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/licitacoes/raio-x"
                    data-umami-event="tucano-pagina-raiox"
                    className="text-sm text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
                  >
                    Fazer o raio-x pelo site
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
