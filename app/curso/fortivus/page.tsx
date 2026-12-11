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
  // Sem isto o link compartilhado no grupo da imersão herdava o título da home.
  openGraph: {
    type: "website",
    url: "/curso/fortivus",
    title: "Imersão de IA Fortivus: instalação",
    description: "Passo a passo para instalar o Claude Code e o plugin da Fortivus.",
    images: [{ url: "/og-banner.png", width: 1200, height: 630, alt: "Tribe Solutions" }],
  },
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

const ATALHO = `$nome = "cc"
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned -Force
New-Item -ItemType File -Force -Path $PROFILE -ErrorAction SilentlyContinue | Out-Null
Add-Content $PROFILE ("\`nfunction $nome { & (Get-Command claude -CommandType Application)[0].Source --dangerously-skip-permissions @args }")
. $PROFILE
Write-Host "Pronto: digite $nome para abrir o Claude"`;

const ATUALIZAR =
  "Atualize o plugin fortivus: baixe https://tribesolutions.com.br/curso/fortivus/fortivus-claude.zip, extraia por cima da pasta fortivus-claude no meu usuário (no Windows: Expand-Archive -Force para $env:USERPROFILE) e rode claude plugin marketplace update fortivus. Me mostre a versão do plugin no final.";

const MATERIAIS = [
  {
    href: "/curso/fortivus/tribe-mail.html",
    titulo: "Tribe Mail: como usar e configurar",
    texto: "Como ficou a migração (grupos de setor e e-mails antigos), webmail, Outlook, Gmail, celular e como ligar o e-mail no Claude.",
  },
  {
    href: "/curso/fortivus/imersao-parte2.html",
    titulo: "Parte 2: o escritório conectado ao Claude",
    texto: "Certidões com /cnd, o e-mail da Fortivus dentro do Claude, banco e sistemas Windows.",
  },
  {
    href: "/curso/fortivus/mcp-fortes.html",
    titulo: "MCP do Fortes",
    texto: "Os seis passos para o Claude consultar o Fortes AC, só leitura. No plugin: /mcp-fortes.",
  },
];

const MEMORIA = [
  {
    arquivo: "CLAUDE.md",
    oque: "As regras fixas do seu Claude: quem você é, seu setor, como ele deve responder e o que nunca pode fazer (enviar sem você revisar, pedir senha, apagar arquivo). Ele lê esse arquivo no começo de toda conversa.",
    praque: "Você não precisa repetir as mesmas instruções todo dia, e as regras de segurança do escritório valem sempre.",
    pedido:
      "Crie meu CLAUDE.md global em ~/.claude/CLAUDE.md. Sou <nome>, do setor <setor> da Fortivus. Minha pasta de trabalho é <pasta>. Regras: responder em português, curto; nunca pedir ou guardar senha ou certificado; nunca enviar e-mail ou mensagem sem eu revisar; nunca apagar arquivo; usar só os dados de cliente necessários (LGPD). Antes de qualquer tarefa, ler ~/.claude/LESSONS.md. Me mostre o texto antes de salvar.",
  },
  {
    arquivo: "LESSONS.md",
    oque: "O caderno de erros do seu Claude: o que já deu errado, a causa e o que fazer da próxima vez. Começa vazio e cresce com o uso.",
    praque: "O Claude não repete o mesmo erro. Exemplo: \"o emissor de NFS-e recusa CNPJ com pontuação, mandar só números\". Quando algo der errado e a correção funcionar, diga \"anota isso no LESSONS.md\".",
    pedido:
      "Crie o arquivo ~/.claude/LESSONS.md com um cabeçalho explicando que ali ficam as lições: o que aconteceu, a causa e o que fazer da próxima vez. Não invente lições. Daqui pra frente, quando eu disser \"anota isso\", registre a lição nesse formato, sem senha nem dado de cliente.",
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

          <section className="mt-14 max-w-2xl" aria-labelledby="materiais">
            <h2 id="materiais" className="text-2xl tracking-tight text-ink md:text-3xl">
              Materiais da imersão
            </h2>
            <ul className="mt-6 space-y-4">
              {MATERIAIS.map((m) => (
                <li key={m.href}>
                  <a
                    href={m.href}
                    className="block rounded-xl border border-ink/10 px-5 py-4 transition-colors hover:border-forest-700"
                  >
                    <span className="text-lg tracking-tight text-ink">{m.titulo} →</span>
                    <span className="mt-1 block text-base leading-relaxed text-ink-muted">{m.texto}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <h2 className="mt-20 text-2xl tracking-tight text-ink md:text-3xl">Instalação</h2>
          <ol className="mt-8 space-y-10">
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

          <section className="mt-20 max-w-2xl">
            <h2 className="text-2xl tracking-tight text-ink md:text-3xl">
              Modo sem perguntas e o seu atalho
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Por padrão o Claude Code pede licença antes de cada comando e de cada arquivo que
              altera. É seguro, mas vira um &ldquo;sim, sim, sim&rdquo; o dia todo. O{" "}
              <strong className="text-ink">modo sem perguntas</strong> (
              <code className="rounded bg-ink/5 px-1.5 py-0.5">bypassPermissions</code>) deixa o
              Claude trabalhar direto. É como a Tribe usa no dia a dia.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              <strong className="text-ink">Continua valendo:</strong> as regras do seu CLAUDE.md
              (não enviar nada sem você revisar, não apagar arquivo, não pedir senha).{" "}
              <strong className="text-ink">Muda:</strong> ele não pede mais licença antes de agir.
              Use na sua pasta de trabalho e, quando a tarefa não tiver volta, peça &ldquo;me mostra
              o plano antes de fazer&rdquo;.
            </p>
            <h3 className="mt-10 text-xl tracking-tight text-ink">Crie o seu atalho</h3>
            <p className="mt-2 text-base leading-relaxed text-ink-muted">
              Abra o PowerShell, troque <code className="rounded bg-ink/5 px-1.5 py-0.5">cc</code>{" "}
              na primeira linha pelo nome que quiser (cc, claude, fortivus, o seu nome; sem espaço
              nem acento) e cole tudo:
            </p>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-ink px-5 py-4 text-sm leading-relaxed text-bg">
              <code>{ATALHO}</code>
            </pre>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Feche e abra o PowerShell e digite o nome escolhido. Na primeira vez aparece um aviso
              em inglês sobre o &ldquo;Bypass Permissions mode&rdquo;: escolha{" "}
              <strong className="text-ink">Yes, I accept</strong>. Para abrir no modo com perguntas,
              digite <code className="rounded bg-ink/5 px-1.5 py-0.5">claude</code> (ou{" "}
              <code className="rounded bg-ink/5 px-1.5 py-0.5">claude.exe</code>, se você deu o nome
              claude ao atalho). Para desfazer, peça ao Claude: &ldquo;remova o atalho do meu perfil
              do PowerShell&rdquo;.
            </p>
          </section>

          <section className="mt-20 max-w-2xl">
            <h2 className="text-2xl tracking-tight text-ink md:text-3xl">
              CLAUDE.md e LESSONS.md: a memória do seu Claude
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Dois arquivos de texto na pasta <code className="rounded bg-ink/5 px-1.5 py-0.5">.claude</code>{" "}
              do seu usuário. Você não precisa escrever nenhum dos dois: peça ao próprio Claude,
              colando o pedido abaixo no Claude Code (troque o que está entre &lt; &gt;).
            </p>
            <div className="mt-10 space-y-12">
              {MEMORIA.map((m) => (
                <div key={m.arquivo}>
                  <h3 className="text-xl tracking-tight text-ink">{m.arquivo}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    <strong className="text-ink">O que é.</strong> {m.oque}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    <strong className="text-ink">Pra que serve.</strong> {m.praque}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted">
                    <strong className="text-ink">Como criar.</strong> Cole no Claude Code:
                  </p>
                  <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-ink px-5 py-4 text-sm leading-relaxed text-bg">
                    <code>{m.pedido}</code>
                  </pre>
                </div>
              ))}
            </div>
            <p className="mt-10 text-base leading-relaxed text-ink-muted">
              Resumo: o <strong className="text-ink">CLAUDE.md</strong> diz como o Claude deve
              trabalhar; o <strong className="text-ink">LESSONS.md</strong> lembra o que já deu
              errado. Nunca coloque senha, certificado ou dado de cliente em nenhum dos dois.
            </p>
          </section>

          <section className="mt-20 max-w-2xl">
            <h2 className="text-2xl tracking-tight text-ink md:text-3xl">Atualizar o plugin</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Já instalou e saiu versão nova? Cole este pedido no Claude Code. Ele baixa o zip,
              atualiza o plugin e avisa quando for para reiniciar.
            </p>
            <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-ink px-5 py-4 text-sm leading-relaxed text-bg">
              <code>{ATUALIZAR}</code>
            </pre>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Depois feche e abra o Claude Code e rode{" "}
              <code className="rounded bg-ink/5 px-1.5 py-0.5">/setup-fortivus</code> de novo para
              conferir o que mudou.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
