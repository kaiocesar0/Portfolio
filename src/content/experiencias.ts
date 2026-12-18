import { antes, defensoria, fivelabs } from "./organizacoes";
import type { Experiencia } from "./types";

/** Da mais recente para a mais antiga. A primeira começa aberta. */
export const experiencias: readonly Experiencia[] = [
  {
    organizacao: defensoria,
    cargo: "Assessor de Tecnologia",
    periodo: "2026 – hoje",
    resumo:
      "Criei o Design System institucional e entreguei do zero o novo site oficial da Defensoria.",
    itens: [
      {
        texto:
          "Assessor de Tecnologia desde set/2026; entrei como Desenvolvedor de Software em jan/2026",
      },
      { texto: "Design System e boilerplate base usados nos projetos da casa" },
      {
        texto:
          "Novo site oficial com foco em acessibilidade e performance, no ar desde dez/2026",
      },
      {
        texto:
          "UI/UX e front-end dos sistemas internos usados por defensores e servidores",
      },
    ],
    tags: ["WordPress", "Laravel", "React", "TypeScript", "Tailwind"],
  },
  {
    organizacao: fivelabs,
    cargo: "Técnico de Operações → QA → Dev Full Stack",
    periodo: "set/2022 – dez/2025 · 3 anos e 4 meses",
    resumo:
      "Comecei na operação e fui promovido duas vezes até o desenvolvimento.",
    itens: [
      {
        destaque: "Dev Full Stack · 2025",
        texto:
          "integração via WebSockets que mantém os painéis do Qlik ao vivo; os dados alimentavam um módulo de IA",
      },
      {
        destaque: "Analista de QA · 2024",
        texto:
          "planos de teste para um CRM e um sistema de comissões; deixei a CI cerca de 2 horas mais rápida",
      },
      {
        destaque: "Técnico de Operações · 2022–2023",
        texto: "suporte Salesforce e integrações de landing pages com o CRM",
      },
    ],
    tags: ["Node.js", "React", "WebSockets", "Qlik", "Playwright"],
  },
  {
    organizacao: antes,
    cargo: "Antes da tecnologia",
    periodo: "2018 – 2022",
    resumo: "Coordenei mais de 20 pessoas como fiscal de caixa no Grupo Koch.",
    itens: [
      { texto: "Assistente administrativo na COPASA, em Belo Horizonte" },
      { texto: "Jovem aprendiz na Supermix" },
    ],
    tags: [],
  },
];
