import type { Metadata } from "next";
import { Cabecalho } from "@/components/Cabecalho";
import { Secoes } from "@/components/sections/Secoes";
import { TrocarUniverso } from "@/components/TrocarUniverso";
import { perfil } from "@/content";
import { DESCRICAO, URL_DO_SITE } from "@/lib/site";
import { registro } from "@/themes/registry";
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
  return {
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
      <Cabecalho tema={tema} />
      <main>
        <Secoes tema={tema} />
      </main>
      <TrocarUniverso tema={tema} />
    </>
  );
}
