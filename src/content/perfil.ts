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
  foto: {
    src: "/images/fotoPerfil.jpg",
    alt: "Kaio Cabral, de óculos e camisa azul-marinho, ao ar livre",
    rotulo: "Retrato ilustrado",
  },
  fotoRecorte: {
    src: "/images/kaio-recorte.webp",
    alt: "Kaio Cabral, de óculos e camisa azul-marinho",
    rotulo: "Retrato sem fundo",
  },
  fotoPoeira: {
    src: "/images/kaio-poeira.webp",
    alt: "Kaio Cabral, de óculos e camisa azul-marinho, com o ombro se desfazendo em poeira",
    rotulo: "Retrato virando poeira",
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
