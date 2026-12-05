import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

/**
 * Página da imersão de IA da Fortivus: só o download do plugin e o passo a passo.
 * Fora do sitemap e com noindex: é material de turma, não página de busca.
 * O zip sai de tribe-solutions/fortivus-claude (scripts/empacotar.sh).
 */
export const metadata: Metadata = {
  title: "Imersão de IA Fortivus: instalação",
  description: "Passo a passo para instalar o Claude Code e o plugin da Fortivus.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/curso/fortivus" },
};

const ZIP = "/curso/fortivus/fortivus-claude.zip";

const PASSOS = [
  {
    titulo: "Instale o Claude Code",
    texto: "Abra o PowerShell (menu Iniciar, digite PowerShell) e cole:",
    codigo: "irm https://claude.ai/install.ps1 | iex",
  },
  {
    titulo: "Entre com a conta da Fortivus",
    texto: "Feche e abra o PowerShell, digite o comando abaixo e faça login com a conta da Fortivus.",
    codigo: "claude",
  },
  {
    titulo: "Baixe o plugin da Fortivus",
    texto: "Em outra janela do PowerShell, cole as duas linhas (ou use o botão de download e extraia na sua pasta de usuário):",
    codigo:
      "iwr https://tribesolutions.com.br/curso/fortivus/fortivus-claude.zip -OutFile $env:TEMP\\fortivus-claude.zip\nExpand-Archive -Force $env:TEMP\\fortivus-claude.zip $env:USERPROFILE",
  },
  {
    titulo: "Instale o plugin no Claude Code",
    texto: "De volta ao Claude Code, cole uma linha de cada vez:",
    codigo: "/plugin marketplace add ~/fortivus-claude\n/plugin install fortivus@fortivus",
  },
  {
    titulo: "Rode o setup",
    texto: "Feche e abra o Claude Code e digite o comando abaixo. Ele confere o seu computador e instala o que faltar, sempre perguntando antes.",
    codigo: "/setup-fortivus",
  },
];

export default function CursoFortivus() {
  return (
    <>
      <Nav />
      <main className="relative flex-1">
        <div className="container-tight py-20 md:py-28">
          <p className="text-sm font-medium uppercase tracking-wider text-forest-700">
            Imersão de IA · Fortivus
          </p>
          <h1 className="mt-3 max-w-2xl text-balance text-3xl leading-[1.15] tracking-tight text-ink md:text-5xl">
            Claude Code no seu computador em 5 passos
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-muted">
            Computador com Windows. Leva uns 15 minutos. Se travar em algum passo, chame alguém
            da Tribe.
          </p>
          <a
            href={ZIP}
            download
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-forest-700"
          >
            <Download className="h-4 w-4" />
            Baixar o plugin (fortivus-claude.zip)
          </a>

          <ol className="mt-14 space-y-10">
            {PASSOS.map((p, i) => (
              <li key={p.titulo} className="max-w-2xl">
                <h2 className="text-xl tracking-tight text-ink">
                  <span className="mr-2 text-forest-700">{i + 1}.</span>
                  {p.titulo}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">{p.texto}</p>
                <pre className="mt-3 overflow-x-auto rounded-xl bg-ink px-5 py-4 text-sm leading-relaxed text-bg">
                  <code>{p.codigo}</code>
                </pre>
              </li>
            ))}
          </ol>

          <p className="mt-14 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Para atualizar o plugin depois, repita o passo 3 e rode{" "}
            <code className="rounded bg-ink/5 px-1.5 py-0.5">/plugin marketplace update fortivus</code>{" "}
            no Claude Code.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
