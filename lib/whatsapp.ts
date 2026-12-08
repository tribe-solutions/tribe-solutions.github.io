import { WHATSAPP_NUMBER } from "./site";

/**
 * TODO link de WhatsApp do site sai daqui. Nada de montar `wa.me` na mão.
 *
 * Cada link leva um CÓDIGO DE ORIGEM curto (SITE-HERO, ATENUX-PAGINA,
 * ARTIGO-<slug>...) na última linha da mensagem pré-preenchida. Quando a
 * conversa chega no WhatsApp, o código diz de qual botão ela veio, mesmo que
 * a pessoa apague o resto do texto. O mesmo código vai no evento do Umami
 * (`data-umami-event-codigo`), então dá pra cruzar clique com conversa.
 *
 * Se a visita chegou de campanha (utm_source/utm_medium/utm_campaign, gclid,
 * fbclid), o `WhatsAppAtribuicao` guarda isso no sessionStorage na primeira
 * página e, no clique, acrescenta um sufixo curto ao código:
 *   "Ref.: SITE-HERO" -> "Ref.: SITE-HERO · google/cpc/natal"
 * O site é estático, então o sufixo só existe no cliente; sem JS o link
 * continua funcionando com o código fixo.
 *
 * Mesmo padrão das páginas de edital (código ED-xxxxxx na mensagem).
 */

/**
 * Primeira linha de toda conversa aberta pelo site. Nomeia a origem de
 * propósito: é por ela que se sabe, na chegada da mensagem, que o lead veio
 * do site e não de indicação, licitação ou prospecção.
 */
const GREETING =
  "Olá! Cheguei pelo site da Tribe Solutions (tribesolutions.com.br).";

/** Prefixo da linha do código. O cliente procura por ele para pôr o sufixo de campanha. */
export const REF_PREFIXO = "Ref.: ";

/** Normaliza o código: maiúsculo, só letras, números e hífen, no máximo 60. */
export function normalizarCodigo(codigo: string) {
  return codigo
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** Monta o link wa.me com saudação + mensagem opcional + código de origem. */
export function waLink(
  codigo: string,
  mensagem?: string,
  numero: string = WHATSAPP_NUMBER,
) {
  const partes = [GREETING];
  if (mensagem?.trim()) partes.push(mensagem.trim());
  partes.push(`${REF_PREFIXO}${normalizarCodigo(codigo)}`);
  return `https://wa.me/${numero}?text=${encodeURIComponent(partes.join("\n\n"))}`;
}

/**
 * Atributos prontos para um <a> de WhatsApp: href com código, nova aba e o
 * código como propriedade do evento Umami. O `data-umami-event` (nome do
 * evento) continua explícito em cada link, para manter os nomes que já têm
 * histórico no Umami (contato-whatsapp, servico-whatsapp...).
 */
export function waProps(
  codigo: string,
  mensagem?: string,
  numero: string = WHATSAPP_NUMBER,
) {
  return {
    href: waLink(codigo, mensagem, numero),
    target: "_blank",
    rel: "noopener",
    "data-umami-event-codigo": normalizarCodigo(codigo),
  } as const;
}

/* ---------- Atribuição de campanha (só no cliente) ---------- */

const CHAVE = "tribe-atribuicao";

/**
 * Guarda a origem da visita na primeira página da sessão que veio com
 * parâmetro de campanha. Primeira origem vence: navegar pelo site depois não
 * sobrescreve.
 */
export function capturarAtribuicao() {
  try {
    if (sessionStorage.getItem(CHAVE)) return;
    const q = new URLSearchParams(window.location.search);
    const fonte =
      q.get("utm_source") ||
      (q.get("gclid") ? "google" : "") ||
      (q.get("fbclid") ? "meta" : "");
    if (!fonte) return;
    const partes = [fonte, q.get("utm_medium") || (q.get("gclid") ? "cpc" : ""), q.get("utm_campaign") || ""]
      .map((p) => p.trim().toLowerCase().replace(/[^a-z0-9_.-]+/g, "-").slice(0, 30))
      .filter(Boolean);
    sessionStorage.setItem(CHAVE, partes.join("/"));
  } catch {
    // sessionStorage bloqueado (modo privado antigo): segue sem sufixo.
  }
}

function sufixoAtribuicao() {
  try {
    return sessionStorage.getItem(CHAVE) || "";
  } catch {
    return "";
  }
}

/** Acrescenta o sufixo de campanha ao código de um link wa.me (se houver). */
export function comAtribuicao(href: string) {
  const sufixo = sufixoAtribuicao();
  if (!sufixo) return href;
  try {
    const url = new URL(href);
    const texto = url.searchParams.get("text") || "";
    const linhas = texto.split("\n");
    const ultima = linhas[linhas.length - 1];
    if (!ultima.startsWith(REF_PREFIXO) || ultima.includes(" · ")) return href;
    linhas[linhas.length - 1] = `${ultima} · ${sufixo}`;
    url.searchParams.set("text", linhas.join("\n"));
    return url.toString();
  } catch {
    return href;
  }
}
