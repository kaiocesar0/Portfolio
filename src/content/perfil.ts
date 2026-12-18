import { TOTAL_RECOMENDACOES } from "./recomendacoes";
import type { Numero, Perfil } from "./types";

export const perfil = {
  nome: "Kaio Cabral",
  apelido: "a.k.a. o dev da Confraria do Café · código, café e arte",
  cargo:
    "Dev Full Stack e Assessor de Tecnologia na Defensoria Pública de Santa Catarina.",
  texto:
    "Comecei como jovem aprendiz, passei por suporte e QA e hoje construo o Design System e os sistemas da Defensoria. Escrevo a spec, registro as decisões e entrego coisas que as pessoas usam.",
  pilulas: [
    { icone: "local", texto: "São José, SC" },
    { icone: "maleta", texto: "Full Stack" },
    { icone: "medalha", texto: "curso.dev 2026" },
  ],
  principios: [
    { icone: "documento", texto: "Spec antes do código" },
    { icone: "check", texto: "Testo o que construo" },
    { icone: "olho", texto: "Olhar de quem gosta de arte" },
    { icone: "bandeira", texto: "Do problema à entrega" },
  ],
  retratos: {
    sutil: {
      src: "/images/topo-sutil.webp",
      alt: "Retrato ilustrado de Kaio Cabral, de óculos e camisa de linho branca",
      rotulo: "Retrato do Sutil",
    },
    lote: {
      src: "/images/topo-lote.webp",
      alt: "Retrato em gravura de Kaio Cabral como barista, com uma xícara de café na mão",
      rotulo: "Retrato do Lote",
    },
    oficina: {
      src: "/images/topo-oficina.webp",
      alt: "Retrato pintado de Kaio Cabral como inventor, de jaqueta de couro e lenço mostarda",
      rotulo: "Retrato da Oficina",
    },
    multiverso: {
      src: "/images/topo-multiverso.webp",
      alt: "Retrato de Kaio Cabral em traje tecnológico preto, com o ombro virando poeira",
      rotulo: "Retrato do Multiverso",
    },
  },
  disponibilidade: "Aberto a conversas",
  frase: "Software de ponta a ponta, do problema à entrega. São José, SC.",
  local: "São José",
  links: {
    github: { rotulo: "GitHub", href: "https://github.com/kaiocesar0" },
    linkedin: { rotulo: "LinkedIn", href: "https://www.linkedin.com/in/kaioc" },
    email: {
      rotulo: "E-mail",
      endereco: "kcesar0910@gmail.com",
      href: "mailto:kcesar0910@gmail.com",
    },
  },
} as const satisfies Perfil;

/** Números do topo. O de recomendações espera as recomendações reais. */
export const numeros: readonly Numero[] = [
  {
    valor: "4+",
    rotulo: "anos em tecnologia",
    ancora: "experiencia",
    ornamento: "ondas",
  },
  {
    valor: "3",
    rotulo: "projetos em produção",
    ancora: "projetos",
    ornamento: "ponte",
  },
  {
    valor: "5",
    rotulo: "certificados",
    ancora: "certificados",
    ornamento: "azulejo",
  },
  {
    valor:
      TOTAL_RECOMENDACOES === null
        ? { pendente: "Nº" }
        : String(TOTAL_RECOMENDACOES),
    rotulo: "recomendações",
    ancora: "recomendacoes",
    ornamento: "arcos",
  },
];
