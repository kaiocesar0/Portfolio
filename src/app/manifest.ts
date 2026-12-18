import type { MetadataRoute } from "next";
import { pastaDosIcones, registro } from "@/themes/registry";
import { lerTema } from "@/themes/servidor";

/**
 * Manifest do universo ativo. Os site.webmanifest do kit da marca apontam
 * para a raiz do site; aqui os caminhos levam à pasta do universo.
 */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const tema = await lerTema();
  const pasta = pastaDosIcones(tema);
  const cor = registro[tema].corDaBarra;
  return {
    name: "Kaio Cabral · Dev Full Stack",
    short_name: "Kaio Cabral",
    start_url: "/",
    display: "standalone",
    theme_color: cor,
    background_color: cor,
    icons: [
      { src: `${pasta}/icon-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${pasta}/icon-512.png`, sizes: "512x512", type: "image/png" },
      {
        src: `${pasta}/maskable-512.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
