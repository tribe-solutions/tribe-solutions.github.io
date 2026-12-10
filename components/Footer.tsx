import Image from "next/image";
import Link from "next/link";
import { organizationJsonLd as org } from "@/lib/structured-data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line/60 bg-bg pt-12 pb-28 md:pb-12">
      <div className="container-tight flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center">
          <Image
            src="/lockup.webp"
            alt="Tribe Solutions"
            width={640}
            height={203}
            className="h-11 w-auto"
          />
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-muted">
          <Link href="/#servicos" className="transition-colors hover:text-ink">
            Serviços
          </Link>
          <Link href="/#cases" className="transition-colors hover:text-ink">
            Cases
          </Link>
          <Link href="/#licitacoes" className="transition-colors hover:text-ink">
            Licitações
          </Link>
          <Link href="/artigos" className="transition-colors hover:text-ink">
            Artigos
          </Link>
          <Link href="/#sobre" className="transition-colors hover:text-ink">
            Sobre
          </Link>
          <Link href="/#contato" className="transition-colors hover:text-ink">
            Contato
          </Link>
        </nav>

        <p className="text-xs leading-relaxed text-ink-faint">
          © {year} {org.legalName}
          <br />
          CNPJ {org.taxID} · Manaus / AM ·{" "}
          <Link href="/privacidade" className="underline-offset-2 transition-colors hover:text-ink hover:underline">
            Privacidade
          </Link>
        </p>
      </div>
    </footer>
  );
}
