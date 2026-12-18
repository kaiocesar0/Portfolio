import type { NomeIcone } from "./types";

/** Ids das seções: iguais nos 4 universos, para os links com # valerem sempre. */
export const SECOES = {
  topo: "topo",
  experiencia: "experiencia",
  universos: "universos",
  projetos: "projetos",
  recomendacoes: "recomendacoes",
  certificados: "certificados",
  contato: "contato",
} as const;

export type SecaoId = keyof typeof SECOES;

/** Ícones do dock, na ordem do design. */
export const navegacao: ReadonlyArray<{
  id: SecaoId;
  rotulo: string;
  icone: NomeIcone | "grade";
}> = [
  { id: "experiencia", rotulo: "Experiência", icone: "maleta" },
  { id: "projetos", rotulo: "Projetos", icone: "grade" },
  { id: "recomendacoes", rotulo: "Recomendações", icone: "balao" },
  { id: "certificados", rotulo: "Certificados", icone: "medalha" },
];

export const universosTexto =
  "O mesmo portfólio em quatro estéticas. Cada uma nasceu de algo que me move: café, os lugares onde morei, ofício e cinema. Escolha a sua, o conteúdo é o mesmo em todas.";
