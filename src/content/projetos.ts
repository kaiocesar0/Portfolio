import type { Imagem, Projeto } from "./types";

/**
 * Quantas pessoas usam a Confraria no dia a dia.
 * `null` mostra o placeholder "[Nº de pessoas]" destacado na página.
 */
export const PESSOAS_NA_CONFRARIA: number | null = null;

const pessoas =
  PESSOAS_NA_CONFRARIA === null
    ? { pendente: "Nº de pessoas" }
    : String(PESSOAS_NA_CONFRARIA);

/** Prints que aparecem no topo da página, abaixo do hero. */
export const vitrine: readonly Imagem[] = [
  {
    src: null,
    alt: "Página inicial do novo site da Defensoria Pública de SC",
    rotulo: { padrao: "Print do site da Defensoria" },
    proporcao: "16/10",
  },
  {
    src: null,
    alt: "Confraria do Café aberta no celular",
    rotulo: { padrao: "Confraria · celular" },
    proporcao: "9/19",
  },
];

export const projetos: readonly Projeto[] = [
  {
    id: "confraria",
    nome: "Confraria do Café",
    principal: true,
    selo: { padrao: "App interno · em uso desde 2026" },
    etiquetaLote: ["Lote 01 · App interno", "Safra 2026 · em uso"],
    descricao: {
      padrao:
        "Na copa do setor, café, leite e filtro acabavam e só então alguém percebia, e ninguém sabia de quem era a vez de repor. Criei um app que mostra o estoque no celular, calcula o próximo da vez por item e avisa o grupo no Google Chat na hora certa.",
    },
    destaques: [
      {
        rotulo: "Fila",
        texto: {
          padrao: [
            "Fila justa: quem contribuiu menos é o próximo; empate vai para quem deve há mais tempo",
          ],
          lote: [
            "Quem contribuiu menos é o próximo; empate vai para quem deve há mais tempo",
          ],
        },
      },
      {
        rotulo: "Alertas",
        texto: {
          padrao: ["Alertas só quando chega a 1, zera ou volta ao estoque"],
          lote: ["Só quando chega a 1, zera ou volta ao estoque"],
        },
      },
      {
        rotulo: "Método",
        texto: {
          padrao: ["Spec antes do código e 24 decisões em ADRs"],
          lote: ["Spec antes do código e 24 ADRs"],
        },
      },
      {
        rotulo: "Uso",
        texto: {
          padrao: [pessoas, " usando no dia a dia"],
          lote: [pessoas, " no dia a dia"],
        },
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "shadcn/ui",
      "Drizzle",
      "Neon",
      "Vitest",
      "Vercel",
    ],
    link: {
      padrao: {
        rotulo: "Ver código no GitHub",
        href: "https://github.com/kaiocesar0/cafe-com-geti",
      },
    },
    imagens: [
      {
        src: null,
        alt: "Tela de estoque da Confraria do Café",
        rotulo: { padrao: "Tela de estoque" },
        proporcao: "9/19",
      },
      {
        src: null,
        alt: "Tela com o próximo da vez para repor cada item",
        rotulo: { padrao: "Próximo da vez" },
        proporcao: "9/19",
      },
    ],
  },
  {
    id: "defensoria",
    nome: "Site da Defensoria Pública de SC",
    nomeCurto: "Site da Defensoria",
    principal: false,
    selo: { padrao: null },
    etiquetaLote: ["Lote 02 · Safra 2026"],
    descricao: {
      padrao:
        "Desenvolvi do zero o novo site oficial, com foco em acessibilidade e performance, sobre o Design System institucional que também criei.",
      lote: "Desenvolvi do zero o novo site oficial da Defensoria Pública de SC, com foco em acessibilidade e performance, sobre o Design System institucional que também criei.",
    },
    destaques: [],
    stack: [],
    link: {
      padrao: {
        rotulo: "defensoria.sc.def.br",
        href: "https://defensoria.sc.def.br",
      },
    },
    imagens: [
      {
        src: null,
        alt: "Página interna do site da Defensoria Pública de SC",
        rotulo: {
          padrao: "Print de uma página interna",
          lote: "Print do site",
        },
        proporcao: "16/10",
      },
    ],
  },
  {
    id: "tabnews",
    nome: "Clone do TabNews",
    principal: false,
    selo: { padrao: null },
    etiquetaLote: ["Lote 03 · Safra 2025 · curso.dev"],
    descricao: {
      padrao:
        "Reconstruí o TabNews do zero no curso do Filipe Deschamps: API versionada, ativação de usuários por e-mail, sessões e migrations, com 14 suítes de teste de integração.",
    },
    destaques: [],
    stack: [],
    link: {
      padrao: {
        rotulo: "Ver código",
        href: "https://github.com/kaiocesar0/clone-tabnews",
      },
    },
    imagens: [
      {
        src: null,
        alt: "Testes de integração do clone do TabNews",
        rotulo: {
          padrao: "Print da API ou dos testes",
          lote: "Print do projeto",
        },
        proporcao: "16/10",
      },
    ],
  },
];
