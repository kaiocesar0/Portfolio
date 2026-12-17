import type { Formacao } from "./types";

export const formacao = [
  { curso: "Engenharia de Software", instituicao: "curso.dev" },
  {
    curso: "Administração e Negócios",
    instituicao: "Estácio",
    periodo: "2021–2023",
  },
  {
    curso: "Aprendizagem",
    instituicao: "SENAI BH CECOTEG",
    periodo: "2018–2020",
  },
] as const satisfies readonly Formacao[];
