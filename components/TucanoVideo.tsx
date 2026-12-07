"use client";

import { useRef } from "react";
import { trackEvent } from "@/lib/site";

/**
 * Vídeo "como funciona" do Tucano (25 s, sem fala: tudo que importa está escrito
 * na tela). Fonte e render em ~/Tribe/tucano-video. Evento no 1º play e quando
 * chega ao fim, para saber quantos assistem inteiro.
 */
export function TucanoVideo({ origem }: { origem: string }) {
  const tocou = useRef(false);
  return (
    <video
      className="aspect-video w-full rounded-2xl border border-line bg-bg-elevated shadow-[0_40px_90px_-50px_rgba(15,27,21,0.5)]"
      controls
      playsInline
      preload="metadata"
      poster="/tucano/como-funciona.jpg"
      onPlay={() => {
        if (!tocou.current) {
          tocou.current = true;
          trackEvent("tucano-video-play", { origem });
        }
      }}
      onEnded={() => trackEvent("tucano-video-fim", { origem })}
    >
      <source src="/tucano/como-funciona.mp4" type="video/mp4" />
    </video>
  );
}
