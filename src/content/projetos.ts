import type { Imagem, Projeto } from "./types";

/**
 * Quantas pessoas usam a Confraria no dia a dia.
 * `null` mostra o placeholder "[Nº de pessoas]" destacado na página.
 */
export const PESSOAS_NA_CONFRARIA: number | null = 15;

const pessoas =
  PESSOAS_NA_CONFRARIA === null
    ? { pendente: "Nº de pessoas" }
    : String(PESSOAS_NA_CONFRARIA);

/** Prints que aparecem no topo da página, abaixo do hero. */
export const vitrine: readonly Imagem[] = [
  {
    src: "/images/defensoria-home.png",
    projeto: "defensoria",
    alt: "Página inicial do novo site da Defensoria Pública de SC, com o destaque “Estamos de cara nova!” e os atalhos de atendimento",
    rotulo: { padrao: "Print do site da Defensoria" },
    proporcao: "16/10",
  },
  {
    src: "/images/confraria-celular.png",
    projeto: "confraria",
    alt: "Painel da Confraria do Café no celular: itens cadastrados, estoque baixo e itens sem estoque",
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
        src: "/images/confraria-estoque.png",
        alt: "Tela de estoque da Confraria do Café: café e leite em nível crítico, filtro em dia, com o próximo da vez de cada item",
        rotulo: { padrao: "Tela de estoque" },
        proporcao: "9/19",
      },
      {
        src: "/images/confraria-proximo.png",
        alt: "Fila de contribuição do café, ordenada por quem trouxe menos e, no empate, por quem está há mais tempo sem trazer",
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
        src: "/images/defensoria-interna.png",
        alt: "Página “Quem pode ser atendido” do site da Defensoria Pública de SC, com os critérios de renda e patrimônio",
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
        src: "/images/tabnews.png",
        alt: "Testes do clone do TabNews no GitHub Actions: 14 suítes e 58 testes passando",
        rotulo: {
          padrao: "Print da API ou dos testes",
          lote: "Print do projeto",
        },
        proporcao: "16/10",
      },
    ],
  },
];
