import type { Metadata } from "next";
import { lerTema } from "@/themes/servidor";
import { variaveisDeFonte } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaio Cabral · Dev Full Stack",
  description:
    "Portfólio de Kaio Cabral, dev full stack. Construo software de ponta a ponta, do problema à entrega.",
};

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
