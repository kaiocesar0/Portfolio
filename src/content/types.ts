import type { PorTema } from "@/themes/ids";

/** Trecho ainda não preenchido. Aparece destacado na página até ser trocado. */
export type Pendente = { pendente: string };

/** Texto que pode ter trechos pendentes no meio. */
export type TextoComPendencia = ReadonlyArray<string | Pendente>;

export type Link = {
  rotulo: string;
  href: string;
};

export type Proporcao = "16/10" | "9/19" | "4/5";

export type Imagem = {
  /** Caminho em /public (ex.: "/images/defensoria.png"). `null` mostra o placeholder. */
  src: string | null;
  alt: string;
  /** Texto mostrado no placeholder enquanto não há imagem. */
  rotulo: PorTema<string>;
  proporcao: Proporcao;
  /** Projeto a que o print pertence (a imagem leva ao link dele). */
  projeto?: string;
};

export type Perfil = {
  nome: string;
  cargo: string;
  local: string;
  frase: PorTema<string>;
  apoio: PorTema<string>;
  /** Linha curta exibida abaixo do nome em temas que a usam (ex.: Lote). */
  selo: PorTema<string | null>;
  sobre: PorTema<string>;
  lugares: ReadonlyArray<{ sigla: string; cidade: string }>;
  foto: Imagem;
  links: {
    github: Link;
    linkedin: Link;
    email: Link & { endereco: string };
  };
  contato: {
    titulo: string;
    assinatura: PorTema<string>;
  };
};

export type Destaque = {
  /** Rótulo curto, usado em temas que mostram os destaques como ficha (Lote). */
  rotulo: string;
  texto: PorTema<TextoComPendencia>;
};

export type Projeto = {
  id: string;
  nome: string;
  /** Nome curto, para temas com títulos grandes (ex.: Lote). */
  nomeCurto?: string;
  /** Linha curta do projeto (ex.: "App interno · em uso desde 2026"). */
  selo: PorTema<string | null>;
  /** Etiqueta de lote/safra do tema Lote. */
  etiquetaLote: readonly string[];
  descricao: PorTema<string>;
  destaques: readonly Destaque[];
  stack: readonly string[];
  link: PorTema<Link>;
  imagens: readonly Imagem[];
  /** O projeto principal ganha mais espaço e telas de celular. */
  principal: boolean;
};

export type Experiencia = {
  periodo: string;
  cargo: PorTema<string>;
  organizacao: string;
  resumo: PorTema<string>;
};

export type Formacao = {
  curso: string;
  instituicao: string;
  periodo?: string;
};
