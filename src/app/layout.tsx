import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaio Cabral · Dev Full Stack",
  description:
    "Portfólio de Kaio Cabral, dev full stack. Construo software de ponta a ponta, do problema à entrega.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
