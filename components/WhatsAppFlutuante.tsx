"use client";

import { usePathname } from "next/navigation";
import { waProps } from "@/lib/whatsapp";

/** Páginas que já são um botão de WhatsApp (ou redirecionam): sem flutuante. */
const SEM_BOTAO = ["/links", "/whatsapp"];

/**
 * Botão flutuante de WhatsApp, só no celular. Fica à ESQUERDA porque o canto
 * direito é do chat do site. O código de origem leva a página:
 * FLUTUANTE-HOME, FLUTUANTE-ATENUX, FLUTUANTE-ARTIGOS...
 */
export function WhatsAppFlutuante() {
  const caminho = (usePathname() || "/").replace(/\/+$/, "") || "/";
  if (SEM_BOTAO.some((p) => caminho === p || caminho.startsWith(`${p}/`))) return null;
  const pagina = caminho === "/" ? "HOME" : caminho.split("/")[1];

  return (
    <a
      {...waProps(`FLUTUANTE-${pagina}`)}
      data-umami-event="flutuante-whatsapp"
      data-umami-event-pagina={caminho}
      aria-label="Conversar no WhatsApp"
      className="fixed bottom-5 left-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_-12px_rgba(15,27,21,0.55)] transition-transform hover:scale-105 md:hidden"
    >
      <svg viewBox="0 0 24 24" aria-hidden className="h-7 w-7" fill="currentColor">
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44a9.4 9.4 0 0 1 9.44 9.45c0 5.2-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.67 5.8.67 12.07c0 2 .52 3.96 1.52 5.69L.57 23.7l6.07-1.6a11.35 11.35 0 0 0 5.43 1.38h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.33-8.05" />
      </svg>
    </a>
  );
}
