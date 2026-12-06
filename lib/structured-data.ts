import type { Artigo } from "./artigos";
import type { PaginaLicitacao } from "./licitacoes";
import { WHATSAPP_NUMBER } from "./site";

const SITE_URL = "https://tribesolutions.com.br";

/**
 * JSON-LD de LocalBusiness. Alimenta o Google com os sinais de negócio local
 * (endereço, telefone, área de atuação) que o HTML sozinho não transmite.
 *
 * Só entra aqui dado conferido: sem geo (não temos lat/long), sem
 * openingHours nem priceRange. Campo inventado aqui vira informação errada no
 * resultado de busca.
 *
 * Telefone = o WhatsApp comercial que todos os CTAs do site usam. Antes estava
 * um (92) que não aparecia em lugar nenhum da página: NAP divergente confunde
 * buscador e assistente de IA na hora de dizer "como falo com a Tribe".
 *
 * sameAs liga a marca aos perfis oficiais. É o que ajuda Google e LLMs a não
 * confundirem "Tribe Solutions" com as outras "Tribe" (o GSC mostra buscas por
 * "tribe academy", "tribal ai"...). Só entra perfil conferido no ar.
 */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "Tribe Solutions",
  legalName: "Tech Tribe Solutions LTDA",
  taxID: "55.588.759/0001-29",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-full.png`,
  image: `${SITE_URL}/og-banner.png`,
  description:
    "Desenvolvimento de software sob medida em Manaus: sistemas web, aplicativos mobile, infraestrutura cloud e automação via WhatsApp. Também fornecemos software e licenças para o setor público por licitação.",
  telephone: `+${WHATSAPP_NUMBER}`,
  email: "contato@tribesolutions.com.br",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: `+${WHATSAPP_NUMBER}`,
    email: "contato@tribesolutions.com.br",
    availableLanguage: "Portuguese",
    url: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  sameAs: ["https://www.instagram.com/tribesolutions_/"],
  founder: { "@type": "Person", name: "Anderson Pimentel" },
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Avenida Dr. Theomario Pinto da Costa, 811 — Sala 802, Edifício Skye Platinum Offices",
    addressLocality: "Manaus",
    addressRegion: "AM",
    postalCode: "69050-055",
    addressCountry: "BR",
  },
  areaServed: [
    { "@type": "City", name: "Manaus" },
    { "@type": "State", name: "Amazonas" },
    { "@type": "Country", name: "Brasil" },
  ],
  knowsAbout: [
    "Desenvolvimento de software sob medida",
    "Sistemas web",
    "Aplicativos mobile",
    "Infraestrutura cloud",
    "Automação de atendimento via WhatsApp",
    "Licitação pública de software",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços",
    itemListElement: [
      ["Sistemas web", "Sistemas web sob medida, do MVP à plataforma SaaS."],
      ["Aplicativos mobile", "Aplicativos mobile nativos e multiplataforma."],
      ["Infraestrutura cloud", "Arquitetura, deploy e operação em nuvem."],
      [
        "Automação via WhatsApp",
        "Bots e automação de atendimento e processos no WhatsApp.",
      ],
      [
        "Atenux",
        "Plataforma de atendimento: WhatsApp, Instagram e chat do site numa caixa de entrada só, com atendentes ilimitados e IA opcional.",
      ],
      [
        "Software por licitação",
        "Desenvolvimento e fornecimento de software para o setor público, com assinatura ICP-Brasil.",
      ],
      [
        "Licenças de software",
        "Fornecimento de licenças de software para órgãos públicos via licitação.",
      ],
    ].map(([name, description]) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, description },
    })),
  },
};

/**
 * JSON-LD do artigo. `publisher`/`author` apontam para o @id da organização
 * acima em vez de repetir os dados — é o mesmo nó do grafo, e duplicar
 * abriria espaço pra os dois divergirem.
 */
export function articleJsonLd(artigo: Artigo) {
  const url = `${SITE_URL}/artigos/${artigo.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: artigo.title,
    description: artigo.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: artigo.date,
    dateModified: artigo.updated ?? artigo.date,
    inLanguage: "pt-BR",
    keywords: artigo.keywords,
    image: `${SITE_URL}/og-banner.png`,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

/**
 * JSON-LD da página de dados `/licitacoes/<ramo>/<uf>`: um Dataset (o
 * número com período, fonte e data da coleta) e, se houver perguntas, um
 * FAQPage com o mesmo texto que aparece na página.
 */
export function licitacaoJsonLd(p: PaginaLicitacao) {
  const url = `${SITE_URL}/licitacoes/${p.ramo}/${p.uf}/`;
  const nome = `Licitações de ${p.ramo_nome.toLowerCase()} no ${p.uf_nome}`;
  const grafo: Record<string, unknown>[] = [
    {
      "@type": "Dataset",
      "@id": `${url}#dataset`,
      name: nome,
      description: p.descricao,
      url,
      inLanguage: "pt-BR",
      dateModified: p.atualizado,
      temporalCoverage: `${p.periodo.inicio}/${p.periodo.fim}`,
      spatialCoverage: { "@type": "State", name: p.uf_nome },
      isBasedOn: p.fonte.url,
      creator: { "@id": `${SITE_URL}/#organization` },
      variableMeasured: p.numeros.map((n) => n.rotulo),
    },
  ];
  if (p.perguntas.length) {
    grafo.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: p.perguntas.map((q) => ({
        "@type": "Question",
        name: q.pergunta,
        acceptedAnswer: { "@type": "Answer", text: q.resposta },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": grafo };
}

/**
 * Trilha de navegação (Início > Seção > Página). Vira o caminho que o Google
 * mostra no lugar da URL e diz a assistentes de IA onde a página se encaixa.
 * `itens` são [nome, caminho] a partir da raiz, sem a Home.
 */
export function breadcrumbJsonLd(itens: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Início", "/"] as [string, string], ...itens].map(
      ([name, caminho], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: `${SITE_URL}${caminho}`,
      }),
    ),
  };
}

/**
 * JSON-LD de case: um Article sobre um projeto real, com o produto entregue
 * como `about`. Número concreto do case (ex.: "8.257 registros varridos")
 * é o tipo de frase que assistente de IA cita, então ele vai no headline.
 */
export function caseJsonLd(c: {
  caminho: string;
  titulo: string;
  descricao: string;
  produto: string;
  categoria: string;
}) {
  const url = `${SITE_URL}${c.caminho}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: c.titulo,
        description: c.descricao,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        inLanguage: "pt-BR",
        articleSection: "Cases",
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        image: `${SITE_URL}/og-banner.png`,
        about: {
          "@type": "SoftwareApplication",
          name: c.produto,
          applicationCategory: c.categoria,
          creator: { "@id": `${SITE_URL}/#organization` },
        },
      },
    ],
  };
}

/** Converte JSON-LD em string segura para <script> (sem fechar a tag). */
export function ldJson(dado: unknown) {
  return JSON.stringify(dado).replace(/</g, "\\u003c");
}
