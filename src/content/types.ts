import type { TemaId } from "@/themes/ids";
/** Trecho ainda não enviado. Aparece destacado em amarelo até ser trocado. */
export type Pendente = { pendente: string };

/** Texto que pode ter trechos pendentes no meio. */
export type TextoComPendencia = ReadonlyArray<string | Pendente>;

/** Valor conhecido ou ainda pendente. */
export type TalvezPendente<T> = T | Pendente;

export type Link = {
  rotulo: string;
  href: string;
};

/** Ícones de traço dos designs (ver components/ui/Icone). */
export type NomeIcone =
  | "local"
  | "maleta"
  | "experiencia"
  | "grade"
  | "medalha"
  | "documento"
  | "check"
  | "olho"
  | "bandeira"
  | "casa"
  | "livro"
  | "balao"
  | "copiar"
  | "externo"
  | "seta-baixo"
  | "seta"
  | "play"
  | "pausa"
  | "busca";

export type Imagem = {
  /** Caminho em /public. `null` mostra o espaço reservado. */
  src: string | null;
  alt: string;
  /** Texto do espaço reservado enquanto não há imagem. */
  rotulo: string;
};

export type Perfil = {
  nome: string;
  apelido: string;
  /** Linha logo abaixo do apelido. */
  cargo: string;
  texto: string;
  pilulas: ReadonlyArray<{ icone: NomeIcone; texto: string }>;
  principios: ReadonlyArray<{ icone: NomeIcone; texto: string }>;
  /** O retrato do topo em cada universo, sem fundo. */
  retratos: Record<TemaId, Imagem>;
  /** Selo sobre o retrato. */
  disponibilidade: string;
  /** Frase do rodapé. */
  frase: string;
  local: string;
  links: {
    github: Link;
    linkedin: Link;
    email: Link & { endereco: string };
  };
};

export type Numero = {
  valor: TalvezPendente<string>;
  rotulo: string;
  /** Seção para onde o card leva. */
  ancora: string;
  ornamento: "ondas" | "ponte" | "azulejo" | "arcos";
};

export type Marco = { ano: string; texto: string };

export type Organizacao = {
  nome: string;
  /** Sigla curta do ícone (DP, 5, K). */
  sigla: string;
  /** Cor do ícone. `null` usa a cor de destaque do universo. */
  cor: string | null;
};

export type Experiencia = {
  organizacao: Organizacao;
  cargo: string;
  periodo: string;
  resumo: string;
  /** Itens da lista; um trecho em `destaque` aparece em negrito. */
  itens: ReadonlyArray<{ destaque?: string; texto: string }>;
  tags: readonly string[];
};

export type ItemReadme = {
  icone: NomeIcone;
  rotulo: string;
  texto: TextoComPendencia;
};

export type Readme = {
  itens: readonly ItemReadme[];
  paragrafo: string;
  stack: readonly string[];
  curriculo: TalvezPendente<Link>;
  foto: Imagem;
};

export type Projeto = {
  id: string;
  nome: string;
  contexto: string;
  texto: TextoComPendencia;
  stack: readonly string[];
  link: Link;
  /** Prints do projeto: uma tela de computador ou telas de celular. */
  imagens: readonly Imagem[];
  formato: "desktop" | "celular";
  principal: boolean;
};

export type Recomendacao = {
  empresa: Organizacao;
  texto: string;
  nome: string;
  /** Cargo · relação · data. */
  detalhe: string;
  foto: string | null;
};

export type Canal = {
  nome: TalvezPendente<string>;
  motivo: TalvezPendente<string>;
  tema: TalvezPendente<string>;
  link: TalvezPendente<Link>;
};

export type Estudo = {
  texto: string;
  /** A capa é desenhada em código, com o título e a origem. */
  capa: { titulo: string; origem: string };
};

export type Certificado = {
  nome: string;
  origem: string;
};
