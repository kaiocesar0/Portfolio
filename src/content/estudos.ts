import type { Certificado, Estudo } from "./types";

export const estudo: Estudo = {
  texto: [
    "Concluí a formação Full Stack do curso.dev em dezembro de 2026. ",
    { pendente: "O que está estudando agora" },
  ],
  capa: {
    src: null,
    alt: "Capa do livro ou curso que estou estudando",
    rotulo: "Capa do livro ou curso",
  },
};

const origemPendente = { pendente: "instituição · ano" };

export const certificados: readonly Certificado[] = [
  { nome: "Desenvolvimento Web Full Stack", origem: "curso.dev · 2026" },
  { nome: "JavaScript e HTML: lógica de programação", origem: origemPendente },
  {
    nome: "PHP: conceitos, lidando com dados, loops e mais",
    origem: origemPendente,
  },
  { nome: "Fundamentos de Python 3 · Mundo 01", origem: origemPendente },
  { nome: "Algoritmo", origem: origemPendente },
];
