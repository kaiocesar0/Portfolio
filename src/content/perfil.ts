import type { Perfil } from "./types";

export const perfil = {
  nome: "Kaio Cabral",
  cargo: "Dev Full Stack",
  local: "São José, SC",
  frase: {
    padrao:
      "Dev full stack. Construo software de ponta a ponta, do problema à entrega.",
    oficina:
      "Dev full stack. Construo software de ponta a ponta, com ofício e cuidado de artesão.",
  },
  apoio: {
    padrao:
      "Assessor de Tecnologia na Defensoria Pública de Santa Catarina. Escrevo a spec, registro as decisões e entrego coisas que as pessoas usam.",
    lote: "Assessor de Tecnologia na Defensoria Pública de Santa Catarina. Torro cada projeto do jeito certo: entendo o problema, escrevo a spec, registro as decisões e entrego coisas que as pessoas usam de verdade.",
  },
  selo: {
    padrao: null,
    lote: "Produto do Brasil · Safra 2026 · Full Stack",
  },
  sobre: {
    padrao:
      "Sou criativo: gosto de arte, de design e de detalhe bem acabado. Comecei como jovem aprendiz, liderei equipe no varejo, passei por suporte e QA até chegar ao desenvolvimento. Por isso testo o que construo e penso em quem vai usar.",
    lote: "Sou full stack e um cara criativo: gosto de arte, de design e de detalhe bem acabado. Comecei como jovem aprendiz, liderei equipe no varejo, passei por suporte e QA até chegar ao desenvolvimento. Por isso testo o que construo e penso em quem vai usar.",
  },
  lugares: [
    { sigla: "RJ", cidade: "Rio de Janeiro" },
    { sigla: "MG", cidade: "Belo Horizonte" },
    { sigla: "SC", cidade: "São José, hoje" },
  ],
  foto: {
    src: "/images/fotoPerfil.jpg",
    alt: "Kaio Cabral, de óculos e camisa azul-marinho, ao ar livre",
    rotulo: { padrao: "Foto do Kaio" },
    proporcao: "4/5",
  },
  links: {
    github: { rotulo: "GitHub", href: "https://github.com/kaiocesar0" },
    linkedin: { rotulo: "LinkedIn", href: "https://www.linkedin.com/in/kaioc" },
    email: {
      rotulo: "E-mail",
      endereco: "kcesar0910@gmail.com",
      href: "mailto:kcesar0910@gmail.com",
    },
  },
  contato: {
    titulo: "Bora tomar um café?",
    assinatura: {
      padrao: "Kaio Cabral · São José, SC",
      lote: "Torrado em São José, SC",
    },
  },
} as const satisfies Perfil;
