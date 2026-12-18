import type { Metadata } from "next";
import { TrocarUniverso } from "@/components/TrocarUniverso";
import { Dock } from "@/components/dock/Dock";
import { Logo } from "@/components/marca/Logo";
import { Contato } from "@/components/secoes/Contato";
import { Rodape } from "@/components/secoes/Rodape";
import { perfil } from "@/content";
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
      <Dock />
      {/* As seções do meio entram nas próximas etapas. */}
      <main>
        <section id="topo" className="mx-auto max-w-[1240px] px-8 py-16">
          <Logo tamanho={64} className="text-texto" />
          <h1 className="mt-6 titulo text-[clamp(52px,6.2vw,84px)] leading-[.96]">
            {perfil.nome}
          </h1>
        </section>
        {tema === "sutil" && <Contato />}
      </main>
      <Rodape tema={tema} />
      <TrocarUniverso tema={tema} />
    </>
  );
}
