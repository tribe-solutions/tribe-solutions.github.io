"use client";

import Image from "next/image";
import { Fragment, useState, type FormEvent } from "react";
import {
  ArrowUp,
  Code2,
  Smartphone,
  MessageSquare,
  Gavel,
} from "lucide-react";
import { JungleBackdrop } from "./JungleBackdrop";
import { trackEvent } from "@/lib/site";
import { comAtribuicao, waLink } from "@/lib/whatsapp";

const prompts: { icon: typeof Code2; label: string; message: string }[] = [
  {
    icon: Code2,
    label: "Quero um sistema web",
    message: "Tenho interesse em desenvolver um sistema web sob medida.",
  },
  {
    icon: Smartphone,
    label: "Tenho ideia de app",
    message:
      "Tenho uma ideia de aplicativo mobile e queria conversar sobre o projeto.",
  },
  {
    icon: MessageSquare,
    label: "Automação no WhatsApp",
    message: "Quero automatizar atendimento ou processos via WhatsApp.",
  },
  {
    icon: Gavel,
    label: "Vender por licitação",
    message:
      "Quero conversar sobre vender software/licenças por licitação pública.",
  },
];

function openWhatsApp(codigo: string, text: string) {
  window.open(comAtribuicao(waLink(codigo, text)), "_blank", "noopener,noreferrer");
}

export function Hero() {
  const [value, setValue] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    trackEvent("hero-form-whatsapp", {
      preenchido: value.trim().length > 0,
      codigo: "SITE-HERO-FORM",
    });
    openWhatsApp("SITE-HERO-FORM", value);
  }

  return (
    <section className="relative grain overflow-hidden">
      <JungleBackdrop />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[5]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 50% 30%, var(--color-forest-50), transparent 70%)",
        }}
      />

      <div className="container-tight relative flex min-h-[88vh] flex-col items-center justify-center py-20 text-center md:min-h-[80vh]">
        <Image
          src="/logo.webp"
          alt="Tribe Solutions"
          width={256}
          height={256}
          preload
          className="rise h-20 w-auto md:h-22"
        />

        {/* A pergunta é o título visual, mas não diz o que a Tribe faz. Para o
            Google e para assistentes de IA o <h1> é a frase de baixo (mesmo
            visual de antes, só trocou a tag). */}
        <p className="mt-8 max-w-3xl font-display font-medium text-balance text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-6xl">
          {["Como", "podemos", "te"].map((word, i) => (
            <Fragment key={word}>
              <span
                className="cine-word inline-block"
                style={
                  { "--cine-delay": `${200 + i * 120}ms` } as React.CSSProperties
                }
              >
                {word}
              </span>{" "}
            </Fragment>
          ))}
          <span
            className="cine-word inline-block italic text-gold-700"
            style={{ "--cine-delay": "560ms" } as React.CSSProperties}
          >
            ajudar?
          </span>
        </p>

        <h1
          className="rise mt-5 max-w-xl font-sans font-normal tracking-normal text-pretty text-base leading-relaxed text-ink-muted md:text-lg"
          style={{ "--rise-delay": "750ms" } as React.CSSProperties}
        >
          Software sob medida e licitações inteligentes, feitos da Amazônia
          para o Brasil.
        </h1>

        <form
          onSubmit={handleSubmit}
          className="rise mt-10 w-full max-w-2xl"
          style={{ "--rise-delay": "850ms" } as React.CSSProperties}
        >
          <div className="group flex items-center gap-2 rounded-full border border-line-strong bg-bg-elevated p-2 shadow-[0_24px_80px_-32px_rgba(15,27,21,0.18)] transition-shadow focus-within:border-forest-500 focus-within:shadow-[0_24px_80px_-24px_rgba(15,27,21,0.25)]">
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Conte rapidinho sobre seu projeto…"
              aria-label="Conte sobre seu projeto"
              className="flex-1 bg-transparent px-5 py-3 text-base text-ink outline-none placeholder:text-ink-faint"
            />
            <button
              type="submit"
              aria-label="Enviar via WhatsApp"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-bg transition-colors hover:bg-forest-700"
            >
              <ArrowUp className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
          <p className="mt-2 text-[11px] text-ink-faint">
            Abre uma conversa no WhatsApp com sua mensagem.
          </p>
        </form>

        <div
          className="rise mt-6 flex flex-wrap items-center justify-center gap-2"
          style={{ "--rise-delay": "950ms" } as React.CSSProperties}
        >
          {prompts.map(({ icon: Icon, label, message }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                trackEvent("hero-chip-whatsapp", { chip: label, codigo: "SITE-HERO-CHIP" });
                openWhatsApp("SITE-HERO-CHIP", message);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated px-3.5 py-2 text-sm text-ink-muted transition-all duration-300 ease-out-quart hover:-translate-y-0.5 hover:border-forest-500 hover:bg-forest-50 hover:text-ink"
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
