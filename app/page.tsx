import { About } from "@/components/About";
import { Atenux } from "@/components/Atenux";
import { Cases } from "@/components/Cases";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Licitacoes } from "@/components/Licitacoes";
import { Nav } from "@/components/Nav";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Services } from "@/components/Services";
import { Tucano } from "@/components/Tucano";
import type { Metadata } from "next";

/**
 * Canonical da home. As outras páginas já declaravam; a home não, e o site
 * responde também em http:// e com parâmetros (?utm, ?fbclid). Sem canonical o
 * Google escolhe sozinho qual versão indexar (já indexou http://).
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Services />
        <Atenux />
        <Tucano />
        <Cases />
        <Licitacoes />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
