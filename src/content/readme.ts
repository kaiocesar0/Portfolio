import type { Readme } from "./types";

export const readme = {
  itens: [
    {
      icone: "bandeira",
      rotulo: "Construindo",
      texto: ["a Confraria do Café, o app da copa do setor"],
    },
    {
      icone: "casa",
      rotulo: "Cuidando",
      texto: ["do site oficial e do Design System da Defensoria"],
    },
    {
      icone: "livro",
      rotulo: "Estudando",
      texto: [{ pendente: "o que está estudando" }],
    },
    {
      icone: "olho",
      rotulo: "Fora do código:",
      texto: ["arte, design e ", { pendente: "hobby" }],
    },
    {
      icone: "balao",
      rotulo: "Curiosidade:",
      texto: [
        "já morei no Rio, em BH e em Floripa, e cada lugar deixou uma cor nesta página",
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
  curriculo: { pendente: "PDF do currículo" },
  // A foto atual já aparece no topo; aqui vai uma foto real do dia a dia.
  foto: {
    src: null,
    alt: "Foto real do Kaio, sem filtro",
    rotulo: "Foto real, sem filtro",
  },
} as const satisfies Readme;
