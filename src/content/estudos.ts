import type { Certificado, Estudo } from "./types";

export const estudo: Estudo = {
  texto:
    "Concluí a formação Full Stack do curso.dev em dezembro de 2026. Agora estou no curso de IA, também do curso.dev.",
  capa: { titulo: "IA", origem: "curso.dev" },
};

/** Do mais recente para o mais antigo. */
export const certificados: readonly Certificado[] = [
  { nome: "Desenvolvimento Web Full Stack", origem: "curso.dev · 2026" },
  { nome: "Claude 101", origem: "Anthropic · 2026" },
  {
    nome: "PHP: conceitos, lidando com dados, loops e mais",
    origem: "Alura · 2024",
  },
  { nome: "JavaScript e HTML: lógica de programação", origem: "Alura · 2024" },
  {
    nome: "Quality Assurance: plano de teste e gestão de bugs",
    origem: "Alura · 2023",
  },
];
