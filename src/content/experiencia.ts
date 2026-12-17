import type { PorTema } from "@/themes/ids";
import type { Experiencia } from "./types";

const base: readonly Experiencia[] = [
  {
    periodo: "2026 – hoje",
    cargo: { padrao: "Assessor de Tecnologia" },
    organizacao: "Defensoria Pública de SC",
    resumo: {
      padrao:
        "Design System e boilerplate da casa, novo site oficial e front-end dos sistemas internos",
      lote: "Entrei como desenvolvedor e desde set/2026 sou assessor. Criei o Design System e o boilerplate da casa, o novo site oficial e cuido do front-end dos sistemas internos.",
    },
  },
  {
    periodo: "2025",
    cargo: { padrao: "Desenvolvedor Full Stack" },
    organizacao: "Fivelabs",
    resumo: {
      padrao:
        "WebSockets que mantêm os painéis do Qlik atualizados em tempo real",
      lote: "Integração via WebSockets que mantém os painéis do Qlik atualizados em tempo real dentro de um software com módulo de IA.",
    },
  },
  {
    periodo: "2024",
    cargo: {
      padrao: "Analista de QA",
      lote: "Analista de Garantia de Qualidade",
    },
    organizacao: "Fivelabs",
    resumo: {
      padrao:
        "Planos de teste num CRM e num sistema de comissões; CI cerca de 2 horas mais rápida",
      lote: "Planos de teste num CRM e num sistema de comissões. Enxuguei a CI em cerca de 2 horas.",
    },
  },
  {
    periodo: "2022 – 2023",
    cargo: { padrao: "Técnico de Operações" },
    organizacao: "Fivelabs",
    resumo: {
      padrao: "Suporte Salesforce e integrações com o CRM",
      lote: "Suporte na plataforma Salesforce e integrações de landing pages com o CRM.",
    },
  },
  {
    periodo: "2018 – 2022",
    cargo: { padrao: "Antes da tecnologia" },
    organizacao: "",
    resumo: {
      padrao:
        "Jovem aprendiz na Supermix, assistente administrativo na COPASA e fiscal de caixa no Grupo Koch, coordenando mais de 20 pessoas",
      lote: "Supermix e COPASA em Belo Horizonte; fiscal de caixa no Grupo Koch, coordenando mais de 20 pessoas.",
    },
  },
];

/** No Multiverso, os dois últimos períodos viram um card só. */
const multiverso: readonly Experiencia[] = [
  ...base.slice(0, 3),
  {
    periodo: "2018 – 2023",
    cargo: { padrao: "Do suporte para trás" },
    organizacao: "Fivelabs, Koch, COPASA, Supermix",
    resumo: {
      padrao:
        "Técnico de operações, fiscal de caixa coordenando 20+ pessoas, assistente administrativo e jovem aprendiz",
    },
  },
];

export const experiencia: PorTema<readonly Experiencia[]> = {
  padrao: base,
  multiverso,
};
