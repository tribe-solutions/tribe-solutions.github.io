import Image from "next/image";
import Link from "next/link";
import { organizationJsonLd as org } from "@/lib/structured-data";

const UFS: [string, string][] = [
  ["AC", "Acre"], ["AL", "Alagoas"], ["AM", "Amazonas"], ["AP", "Amapá"], ["BA", "Bahia"], ["CE", "Ceará"],
  ["DF", "Distrito Federal"], ["ES", "Espírito Santo"], ["GO", "Goiás"], ["MA", "Maranhão"], ["MG", "Minas Gerais"],
  ["MS", "Mato Grosso do Sul"], ["MT", "Mato Grosso"], ["PA", "Pará"], ["PB", "Paraíba"], ["PE", "Pernambuco"], ["PI", "Piauí"],
  ["PR", "Paraná"], ["RJ", "Rio de Janeiro"], ["RN", "Rio Grande do Norte"], ["RO", "Rondônia"], ["RR", "Roraima"],
  ["RS", "Rio Grande do Sul"], ["SC", "Santa Catarina"], ["SE", "Sergipe"], ["SP", "São Paulo"], ["TO", "Tocantins"],
];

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
          <a href="/editais/" className="transition-colors hover:text-ink">
            Editais abertos
          </a>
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
      {/* editais por estado em todo o site: os índices do Tucano (/editais/<uf>/) ganham link interno de cada página */}
      <nav aria-label="Editais por estado" className="container-tight mt-8 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-faint">
        <span>Editais por estado:</span>
        {UFS.map(([uf, nome]) => (
          <a key={uf} href={`/editais/${uf.toLowerCase()}/`} title={`Editais abertos em ${nome}`} className="transition-colors hover:text-ink">
            {uf}
          </a>
        ))}
      </nav>
    </footer>
  );
}
