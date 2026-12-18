import type { Projeto } from "./types";

/**
 * Quantas pessoas usam a Confraria no dia a dia.
 * `null` mostra o espaço reservado "[Nº de pessoas]".
 */
export const PESSOAS_NA_CONFRARIA: number | null = 15;

const pessoas =
  PESSOAS_NA_CONFRARIA === null
    ? { pendente: "Nº de pessoas" }
    : `${PESSOAS_NA_CONFRARIA} pessoas`;

export const projetos: readonly Projeto[] = [
  {
    id: "confraria",
    nome: "Confraria do Café",
    principal: true,
    contexto: "App interno · em uso desde 2026",
    texto: [
      "Estoque da copa no celular e rodízio justo de quem repõe, com aviso no Google Chat. ",
      pessoas,
      " usando no dia a dia.",
    ],
    stack: ["Next.js", "Drizzle", "Neon", "Vitest"],
    link: {
      rotulo: "Ver código",
      href: "https://github.com/kaiocesar0/cafe-com-geti",
    },
    formato: "celular",
    imagens: [
      {
        src: "/images/confraria-celular.png",
        alt: "Painel da Confraria do Café no celular: itens cadastrados, estoque baixo e itens sem estoque",
        rotulo: "Print · Confraria do Café",
      },
      {
        src: "/images/confraria-estoque.png",
        alt: "Tela de estoque da Confraria do Café: café e leite em nível crítico, filtro em dia, com o próximo da vez de cada item",
        rotulo: "Print · Estoque",
      },
      {
        src: "/images/confraria-proximo.png",
        alt: "Fila de contribuição do café, ordenada por quem trouxe menos e, no empate, por quem está há mais tempo sem trazer",
        rotulo: "Print · Próximo da vez",
      },
    ],
  },
  {
    id: "defensoria",
    nome: "Site da Defensoria Pública de SC",
    principal: false,
    contexto: "Site oficial · no ar desde 2026",
    texto: [
      "Feito do zero sobre o Design System institucional, com foco em acessibilidade e performance.",
    ],
    stack: ["Laravel", "Tailwind"],
    link: {
      rotulo: "defensoria.sc.def.br",
      href: "https://defensoria.sc.def.br",
    },
    formato: "desktop",
    imagens: [
      {
        src: "/images/defensoria-home.png",
        alt: "Página inicial do novo site da Defensoria Pública de SC, com o destaque “Estamos de cara nova!” e os atalhos de atendimento",
        rotulo: "Print · Site da Defensoria Pública de SC",
      },
    ],
  },
  {
    id: "tabnews",
    nome: "Clone do TabNews",
    principal: false,
    contexto: "Projeto de estudo · curso.dev",
    texto: [
      "API versionada, ativação por e-mail, sessões e migrations, com 14 suítes de teste de integração.",
    ],
    stack: ["Next.js", "PostgreSQL", "Jest"],
    link: {
      rotulo: "Ver código",
      href: "https://github.com/kaiocesar0/clone-tabnews",
    },
    formato: "desktop",
    imagens: [
      {
        src: "/images/tabnews.png",
        alt: "Testes do clone do TabNews no GitHub Actions: 14 suítes e 58 testes passando",
        rotulo: "Print · Clone do TabNews",
      },
    ],
  },
];
