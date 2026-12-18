import type { Canal } from "./types";

const reservado = (n: number): Canal => ({
  nome: { pendente: `Canal ${n}` },
  motivo: { pendente: "Por que você recomenda" },
  tema: { pendente: "tema" },
  link: { pendente: "link do canal" },
});

export const canais: readonly Canal[] = [
  {
    nome: "Filipe Deschamps",
    motivo: "Onde aprendi a construir o TabNews do zero no curso.dev.",
    tema: "Carreira · Engenharia",
    link: {
      rotulo: "Visitar canal",
      href: "https://www.youtube.com/@FilipeDeschamps",
    },
  },
  reservado(2),
  reservado(3),
];
