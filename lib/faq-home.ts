/**
 * Perguntas frequentes da home. O mesmo texto vira a seção visível e o
 * FAQPage do JSON-LD: o Google exige que o FAQ marcado esteja na página, e
 * assistentes de IA citam muito melhor uma resposta curta e direta do que um
 * parágrafo de marketing.
 *
 * Regra: só fato que já está publicado no site (serviços, sede, cases,
 * números de licitação). Nada de preço ou prazo aqui: isso depende do projeto.
 */
export const FAQ_HOME: { pergunta: string; resposta: string }[] = [
  {
    pergunta: "O que a Tribe Solutions faz?",
    resposta:
      "Desenvolvimento de software sob medida: sistemas web, aplicativos mobile, infraestrutura cloud e automação via WhatsApp. Também temos produto próprio, a Atenux (atendimento de WhatsApp, Instagram e chat do site numa caixa de entrada só), e fornecemos software e licenças para o setor público por licitação.",
  },
  {
    pergunta: "Onde fica a Tribe? Vocês atendem fora de Manaus?",
    resposta:
      "A sede é em Manaus (AM), na Av. Dr. Theomario Pinto da Costa, 811, Edifício Skye Platinum Offices. Atendemos projetos no Brasil todo: o trabalho é remoto e a conversa começa pelo WhatsApp.",
  },
  {
    pergunta: "Que tipo de sistema vocês já entregaram?",
    resposta:
      "O Bora Licitar, plataforma com 11 agentes de IA que varrem, triam e orçam licitações públicas; o Consultório Digital, sistema de agenda, prontuário e faturamento para consultório de psicologia; a plataforma de corridas Bora Correr; e sites institucionais como o da psicóloga Mundo Vivido e o da marca Anmar.",
  },
  {
    pergunta: "A Tribe vende para órgãos públicos?",
    resposta:
      "Sim. Já vencemos mais de 40 licitações e atendemos mais de 11 Fundações de Amparo à Pesquisa e órgãos públicos, com propostas assinadas com certificado ICP-Brasil.",
  },
  {
    pergunta: "Como começa um projeto com a Tribe?",
    resposta:
      "Você conta o problema pelo WhatsApp, a gente entende o processo da sua empresa e devolve um plano com escopo, prazo e preço. Sistema sob medida é desenhado a partir de como o seu negócio funciona, não de um modelo genérico.",
  },
];
