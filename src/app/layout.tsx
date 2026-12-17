import type { Metadata, Viewport } from "next";
import { DESCRICAO, URL_DO_SITE } from "@/lib/site";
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
const corDoTema = {
  sutil: { themeColor: "#ffffff", colorScheme: "light" },
  lote: { themeColor: "#c8a46e", colorScheme: "light" },
  oficina: { themeColor: "#0c1820", colorScheme: "dark" },
  multiverso: { themeColor: "#140a26", colorScheme: "dark" },
} as const satisfies Record<string, Viewport>;

export async function generateViewport(): Promise<Viewport> {
  const tema = await lerTema();
  return corDoTema[tema];
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // O tema vem do cookie para a página já chegar no universo certo.
  const tema = await lerTema();
  return (
    <html lang="pt-BR" data-theme={tema} className={variaveisDeFonte}>
      <body>{children}</body>
    </html>
  );
}
