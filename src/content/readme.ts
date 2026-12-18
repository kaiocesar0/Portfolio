import type { Readme } from "./types";

export const readme: Readme = {
  itens: [
    {
      icone: "bandeira",
      rotulo: "Construindo",
      texto: ["o Portal da Transparência da Defensoria"],
    },
    {
      icone: "casa",
      rotulo: "Cuidando",
      texto: ["do site, PROEX, SIES e designs da Defensoria"],
    },
    {
      icone: "livro",
      rotulo: "Estudando",
      texto: ["IA para quem programa, no curso.dev"],
    },
    {
      icone: "olho",
      rotulo: "Fora do código:",
      texto: ["arte, design, games e brincar com a minha filha"],
    },
    {
      icone: "balao",
      rotulo: "Curiosidade:",
      texto: [
        "já morei no Rio, em BH e em Floripa, e cada lugar me moldou e deixou uma marca",
      ],
    },
  ],
  paragrafo:
    "Gosto de entender o problema antes de abrir o editor. Escrevo a spec, registro cada decisão num ADR e só considero pronto quando alguém de verdade está usando.",
  stack: [
    "React",
    "TypeScript",
    "Next.js",
    "Laravel",
    "Tailwind",
    "Playwright",
  ],
  // Gerado por `pnpm curriculo`, a partir de scripts/curriculo.html.
  curriculo: {
    rotulo: "Meu currículo em PDF",
    href: "/curriculo-kaio-cabral.pdf",
  },
  // A foto original; no topo ela aparece na versão de cada universo.
  foto: {
    src: "/images/fotoPerfil.jpg",
    alt: "Kaio Cabral ao ar livre, na foto original",
    rotulo: "Foto original",
  },
};
