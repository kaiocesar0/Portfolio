import type { Metadata, Viewport } from "next";
import { ProvedorDaTroca } from "@/components/transicao/ProvedorDaTroca";
import { DESCRICAO, URL_DO_SITE } from "@/lib/site";
import { registro } from "@/themes/registry";
import { lerTema } from "@/themes/servidor";
import { variaveisDeFonte } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: URL_DO_SITE,
  title: "Kaio Cabral · Dev Full Stack",
  description: DESCRICAO,
  applicationName: "Kaio Cabral",
  authors: [{ name: "Kaio Cabral", url: "https://github.com/kaiocesar0" }],
  creator: "Kaio Cabral",
  keywords: [
    "Kaio Cabral",
    "dev full stack",
    "desenvolvedor",
    "Next.js",
    "React",
    "TypeScript",
    "São José",
    "Santa Catarina",
    "portfólio",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

/** Cor da barra do navegador no celular acompanha o universo. */
export async function generateViewport(): Promise<Viewport> {
  const { corDaBarra, esquema } = registro[await lerTema()];
  return { themeColor: corDaBarra, colorScheme: esquema };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // O tema vem do cookie para a página já chegar no universo certo.
  const tema = await lerTema();
  return (
    <html lang="pt-BR" data-theme={tema} className={variaveisDeFonte}>
      <body>
        <ProvedorDaTroca>{children}</ProvedorDaTroca>
      </body>
    </html>
  );
}
