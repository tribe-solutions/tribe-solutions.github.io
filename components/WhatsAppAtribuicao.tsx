"use client";

import { useEffect } from "react";
import { capturarAtribuicao, comAtribuicao } from "@/lib/whatsapp";

/**
 * Montado uma vez no layout. Guarda a campanha de chegada (utm/gclid/fbclid)
 * e, em qualquer clique num link wa.me do site, acrescenta o sufixo de
 * campanha ao código de origem antes da navegação. Fase de captura: roda
 * antes do clique seguir, então o href novo é o que abre.
 */
export function WhatsAppAtribuicao() {
  useEffect(() => {
    capturarAtribuicao();
    const aoClicar = (e: MouseEvent) => {
      const alvo = e.target as Element | null;
      const a = alvo?.closest?.('a[href^="https://wa.me/"]') as HTMLAnchorElement | null;
      if (a) a.href = comAtribuicao(a.href);
    };
    document.addEventListener("click", aoClicar, true);
    document.addEventListener("auxclick", aoClicar, true);
    return () => {
      document.removeEventListener("click", aoClicar, true);
      document.removeEventListener("auxclick", aoClicar, true);
    };
  }, []);
  return null;
}
