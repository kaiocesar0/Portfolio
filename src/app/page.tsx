import type { Metadata } from "next";
import { TrocarUniverso } from "@/components/TrocarUniverso";
import { Dock } from "@/components/dock/Dock";
import { Paleta } from "@/components/dock/Paleta";
import { Canais } from "@/components/secoes/Canais";
import { Contato } from "@/components/secoes/Contato";
import { Estudos } from "@/components/secoes/Estudos";
import { Experiencias } from "@/components/secoes/Experiencias";
import { Projetos } from "@/components/secoes/Projetos";
import { Readme } from "@/components/secoes/Readme";
import { Recomendacoes } from "@/components/secoes/Recomendacoes";
import { Rodape } from "@/components/secoes/Rodape";
import { Topo } from "@/components/secoes/Topo";
import { Trajetoria } from "@/components/secoes/Trajetoria";
import { Universos } from "@/components/secoes/Universos";
import { MOSTRAR_CANAIS, perfil } from "@/content";
import { DESCRICAO, URL_DO_SITE } from "@/lib/site";
import { pastaDosIcones, registro } from "@/themes/registry";
import { lerTema } from "@/themes/servidor";

const TITULO = "Kaio Cabral · Dev Full Stack";

/** A prévia do link mostra o universo em que a página foi aberta. */
export async function generateMetadata(): Promise<Metadata> {
  const tema = await lerTema();
  const imagem = {
    url: `/opengraph-image/${tema}`,
    width: 1200,
    height: 630,
    alt: `Kaio Cabral, dev full stack. Portfólio no universo ${registro[tema].nome}.`,
  };
  const pasta = pastaDosIcones(tema);
  return {
    // Favicon e ícones do universo ativo (kit da marca).
    icons: {
      icon: [
        { url: `${pasta}/favicon.ico`, sizes: "48x48" },
        { url: `${pasta}/favicon.svg`, type: "image/svg+xml" },
      ],
      apple: `${pasta}/apple-touch-icon.png`,
    },
    openGraph: {
      type: "profile",
      locale: "pt_BR",
      url: "/",
      siteName: "Kaio Cabral",
      title: TITULO,
      description: DESCRICAO,
      firstName: "Kaio",
      lastName: "Cabral",
      images: [imagem],
    },
    twitter: {
      card: "summary_large_image",
      title: TITULO,
      description: DESCRICAO,
      images: [imagem],
    },
  };
}

// Dados estruturados (schema.org). Sem telefone.
const pessoa = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: perfil.nome,
  jobTitle: "Assessor de Tecnologia · Dev Full Stack",
  worksFor: {
    "@type": "GovernmentOrganization",
    name: "Defensoria Pública de Santa Catarina",
    url: "https://defensoria.sc.def.br",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "São José",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  email: perfil.links.email.href,
  url: URL_DO_SITE.href,
  sameAs: [perfil.links.github.href, perfil.links.linkedin.href],
  knowsAbout: ["React", "TypeScript", "Next.js", "Node.js", "Acessibilidade"],
};

export default async function Home() {
  const tema = await lerTema();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pessoa).replace(/</g, "\\u003c"),
        }}
      />
      <Dock atalho={<Paleta tema={tema} />} />
      <main>
        <Topo tema={tema} />
        <Trajetoria />
        <Experiencias tema={tema} />
        <Readme tema={tema} />
        <Universos tema={tema} />
        <Projetos />
        <Recomendacoes />
        {MOSTRAR_CANAIS && <Canais />}
        <Estudos />
        {tema === "sutil" && <Contato />}
      </main>
      <Rodape tema={tema} />
      <TrocarUniverso tema={tema} />
    </>
  );
}
