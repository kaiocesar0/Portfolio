import { defensoria, fivelabs } from "./organizacoes";
import type { Recomendacao } from "./types";

/**
 * Recomendações reais do LinkedIn, agrupadas por empresa na ordem desta
 * lista. As longas estão em trechos: as frases são as originais, e "[…]"
 * marca o que ficou de fora.
 */
export const recomendacoes: readonly Recomendacao[] = [
  {
    empresa: defensoria,
    texto:
      "Sou supervisor direto do Kaio na Defensoria Pública de Santa Catarina e já tinha trabalhado com ele na Fivelabs. […] Também projetou o padrão visual que passou a guiar nossos sistemas, que ficaram mais modernos, atraentes e consistentes entre si. É um profissional que dispensa acompanhamento: assume as demandas com postura de dono e entrega sem precisar ser cobrado. […] Indico o Kaio a qualquer equipe que busque um desenvolvedor autônomo e confiável.",
    nome: "Conan Torres",
    detalhe: "Desenvolvedor Sênior Full Stack · supervisor direto · out/2026",
    foto: "/images/recomendacoes/conan-torres.jpg",
  },
  {
    empresa: defensoria,
    texto:
      "O Kaio teve participação importante no desenvolvimento e implantação do sistema PROEX, projeto que contribuiu diretamente para a maior expansão da Defensoria Pública de Santa Catarina, levando os serviços da instituição a um número maior de pessoas. […] Destaco especialmente sua postura profissional, proatividade e disposição em contribuir para além das próprias responsabilidades.",
    nome: "Vinicius Antônio Hames",
    detalhe: "Assessor de Tecnologia da Informação · mesma equipe · nov/2026",
    foto: "/images/recomendacoes/vinicius-hames.jpg",
  },
  {
    empresa: fivelabs,
    texto:
      "Kaio sempre demonstrou uma comunicação madura, direta e respeitosa, além de uma capacidade de adaptação acima da média — e isso ficou claro em cada transição que fez dentro da empresa. No desenvolvimento, destacou-se especialmente nas entregas em React, conduzindo desde demandas simples até funcionalidades mais complexas com foco e responsabilidade. […] Recomendo com confiança para qualquer equipe que valorize consistência técnica, boa comunicação e adaptabilidade.",
    nome: "Thales Salazar",
    detalhe: "Software Engineer · colega sênior · mar/2026",
    foto: "/images/recomendacoes/thales-salazar.jpg",
  },
  {
    empresa: fivelabs,
    texto:
      "Tive a oportunidade de trabalhar com ele e destaco sua boa visão em buscar entregas. Como desenvolvedor júnior, sempre demonstrou responsabilidade, vontade de aprender e preocupação em concluir o que foi proposto. É organizado, comprometido com prazos e aberto a feedback, o que contribuiu positivamente para o time.",
    nome: "Cristofer Batschauer",
    detalhe: "Senior Software Engineer · supervisor direto · dez/2025",
    foto: "/images/recomendacoes/cristofer-batschauer.jpg",
  },
  {
    empresa: fivelabs,
    texto:
      "Trabalhei com o Kaio na Fivelabs e ele é um desenvolvedor extremamente talentoso. Como Desenvolvedor Frontend, ele manda muito com React e TypeScript. Além disso, também resolvia tasks de backend quando necessário. Kaio é um colega colaborativo e prestativo; me ajudou inúmeras vezes no front, tirando dúvidas e explicando fluxos mais complexos do sistema! Recomendo ele de olhos fechados para qualquer desafio.",
    nome: "Conan Torres",
    detalhe: "Desenvolvedor Sênior Full Stack · mesma equipe · dez/2025",
    foto: "/images/recomendacoes/conan-torres.jpg",
  },
];

/** Quem recomenda: a mesma pessoa pode ter escrito mais de uma. */
export const PESSOAS_QUE_RECOMENDAM = new Set(recomendacoes.map((r) => r.nome))
  .size;
