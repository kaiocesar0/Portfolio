import type { PorTema } from "@/themes/ids";

/**
 * Ids das seções. São iguais em todos os temas para que um link com # continue
 * valendo depois de trocar de universo; só os textos mudam.
 */
export const SECOES = {
  topo: "topo",
  projetos: "projetos",
  sobre: "sobre",
  universos: "universos",
  experiencia: "experiencia",
  contato: "contato",
} as const;

export const navegacao: PorTema<
  ReadonlyArray<{ id: keyof typeof SECOES; rotulo: string }>
> = {
  padrao: [
    { id: "projetos", rotulo: "Projetos" },
    { id: "sobre", rotulo: "Sobre" },
    { id: "experiencia", rotulo: "Experiência" },
    { id: "contato", rotulo: "Contato" },
  ],
  lote: [
    { id: "projetos", rotulo: "Lotes" },
    { id: "sobre", rotulo: "Origem" },
    { id: "experiencia", rotulo: "Safras" },
    { id: "contato", rotulo: "Contato" },
  ],
};

export const titulos = {
  projetos: { padrao: "Projetos", lote: "Lotes selecionados" },
  sobre: {
    padrao: "Código com olhar de quem gosta de arte.",
    lote: "Origem controlada",
  },
  universos: { padrao: "4 universos, pensados por mim." },
  experiencia: { padrao: "Experiência", lote: "Histórico de safras" },
  formacao: { padrao: "Formação" },
  stack: { padrao: "Stack", lote: "Ingredientes" },
  verProjetos: { padrao: "Ver projetos", lote: "Provar os lotes" },
  voltarAoTopo: { padrao: "Voltar ao topo" },
} as const satisfies Record<string, PorTema<string>>;

export const universosTexto =
  "O mesmo portfólio em quatro estéticas. Cada uma nasceu de algo que me move: café, os lugares onde morei, ofício e cinema. Escolha a sua, o conteúdo é o mesmo em todas.";
