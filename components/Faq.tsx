import { FAQ_HOME } from "@/lib/faq-home";
import { ldJson } from "@/lib/structured-data";

/** Perguntas frequentes da home + FAQPage com o mesmo texto. */
export function Faq() {
  return (
    <section id="perguntas" className="py-16 md:py-20">
      <div className="container-tight">
        <div data-reveal className="mx-auto max-w-2xl">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-forest-500">
            Perguntas frequentes
          </span>
          <h2 className="mt-3 text-balance text-3xl leading-[1.15] tracking-tight text-ink md:text-4xl">
            O que todo mundo pergunta antes de chamar.
          </h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {FAQ_HOME.map(({ pergunta, resposta }) => (
              <details key={pergunta} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-ink">
                  {pergunta}
                  <span
                    aria-hidden
                    className="text-xl leading-none text-forest-500 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-pretty leading-relaxed text-ink-muted">{resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldJson({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": "https://tribesolutions.com.br/#faq",
            mainEntity: FAQ_HOME.map((q) => ({
              "@type": "Question",
              name: q.pergunta,
              acceptedAnswer: { "@type": "Answer", text: q.resposta },
            })),
          }),
        }}
      />
    </section>
  );
}
