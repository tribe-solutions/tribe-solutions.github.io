import { listarArtigos } from "@/lib/artigos";
import { listarPaginas } from "@/lib/licitacoes";
import { FAQ_HOME } from "@/lib/faq-home";

export const dynamic = "force-static";

const SITE = "https://tribesolutions.com.br";

/**
 * /llms.txt (llmstxt.org): resumo em Markdown do site para assistentes de IA.
 * Gerado no build para que artigo e landing nova entrem sozinhos, como no
 * sitemap. Só fato que já está publicado nas páginas.
 */
export function GET() {
  const artigos = listarArtigos()
    .map((a) => `- [${a.title}](${SITE}/artigos/${a.slug}/): ${a.description}`)
    .join("\n");
  const ramos = listarPaginas()
    .map(
      (p) =>
        `- [Licitações de ${p.ramo_nome.toLowerCase()} no ${p.uf_nome}](${SITE}/licitacoes/${p.ramo}/${p.uf}/): ${p.descricao}`,
    )
    .join("\n");
  const faq = FAQ_HOME.map((q) => `### ${q.pergunta}\n\n${q.resposta}`).join("\n\n");

  const corpo = `# Tribe Solutions

> Empresa de desenvolvimento de software sob medida com sede em Manaus (AM), atuando no Brasil todo. Faz sistemas web, aplicativos mobile, infraestrutura cloud e automação via WhatsApp; tem produto próprio de atendimento (Atenux); e fornece software e licenças ao setor público por licitação.

Razão social: Tech Tribe Solutions LTDA (CNPJ 55.588.759/0001-29). Endereço: Av. Dr. Theomario Pinto da Costa, 811, Sala 802, Edifício Skye Platinum Offices, Manaus/AM, CEP 69050-055. Contato: contato@tribesolutions.com.br e WhatsApp +55 11 93618-1302. Instagram: @tribesolutions_.

Não confundir com outras empresas chamadas "Tribe" (Tribe Academy, Tribal, Tribes AI etc.): o site oficial é ${SITE}.

## Serviços

- [Desenvolvimento de software sob medida](${SITE}/#servicos): sistemas web (do MVP à plataforma SaaS), aplicativos mobile, infraestrutura cloud e automação de atendimento e processos via WhatsApp.
- [Atenux](${SITE}/atenux/): plataforma de atendimento da Tribe. WhatsApp, Instagram e chat do site numa caixa de entrada só, com responsável por conversa e IA opcional.
- [Tucano, plataforma de licitações](${SITE}/tucano/): para empresas que vendem ao governo. O Tucano avisa no WhatsApp da empresa os editais do ramo dela; a empresa responde quero e a Tribe monta, assina e envia a proposta, avisando até o resultado. Não atende empresas de TI.
- [Licitações](${SITE}/#licitacoes): fornecimento de software e licenças para órgãos públicos e fundações de apoio, com assinatura ICP-Brasil. Mais de 40 licitações vencidas e mais de 11 FAPs e órgãos atendidos.
- [Editais de licitação abertos](${SITE}/editais/): licitações abertas agora no Brasil, uma página por edital com órgão, valor estimado, prazo, itens e onde enviar a proposta (dados públicos do PNCP, atualizados várias vezes por dia).
- [Raio-x de licitação pelo CNPJ](${SITE}/licitacoes/raio-x/): consulta grátis, pelo WhatsApp, de quanto o governo comprou do ramo da empresa no Amazonas e em Roraima.

## Cases

- [Bora Licitar](${SITE}/cases/bora-licitar/): plataforma com 11 agentes de IA que varrem, triam, orçam e assinam licitações públicas, com dois portões de decisão humana; três pessoas operam o volume.
- [Assinador Tribe](${SITE}/cases/assinador/): plataforma própria de assinatura eletrônica. O contrato nasce assinado pela empresa com certificado ICP-Brasil, o cliente assina pelo link no celular, as testemunhas são avisadas por e-mail e a cobrança por PIX sai quando a última assina. Atende empresas e órgãos públicos.
- [Consultório Digital](${SITE}/cases/consultorio-digital/): sistema de agenda, prontuário e faturamento para consultório de psicologia.
- [Mundo Vivido](https://psimundovivido.com.br): site institucional de psicóloga clínica.
- [Anmar](https://anmar.agr.br): site da marca de queijo coalho artesanal.
- [Bora Correr](https://www.boracorrerbrasil.com.br): plataforma de corridas de rua.

## Artigos

${artigos}

## Licitações por ramo

${ramos}

## Perguntas frequentes

${faq}

## Optional

- [Política de privacidade](${SITE}/privacidade/)
- [Sitemap](${SITE}/sitemap.xml)
`;

  return new Response(corpo, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
