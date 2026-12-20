import type { TemaId } from "./ids";

export type Tema = {
  id: TemaId;
  nome: string;
  descricao: string;
  /** Cores do logo KC neste universo (tabela do kit da marca). */
  marca: {
    /** K e texto. */
    k: string;
    /** C e destaque. */
    c: string;
    /** Fundo do círculo do avatar e do favicon. */
    fundo: string;
  };
  /** Cor da barra do navegador no celular (o fundo da página). */
  corDaBarra: string;
  esquema: "light" | "dark";
};

export const registro = {
  lote: {
    id: "lote",
    nome: "Lote de café",
    descricao: "Sacas, carimbos e papel kraft. O café que move o setor.",
    marca: { k: "#2a1a0f", c: "#7d1a13", fundo: "#c8a46e" },
    corDaBarra: "#c8a46e",
    esquema: "light",
  },
  sutil: {
    id: "sutil",
    // O id continua "sutil": está no cookie, nos links e nos arquivos.
    nome: "Migrações",
    descricao:
      "Calçadão do Rio, azulejo da Pampulha e ponte de Floripa. Minhas migrações, contadas pelas cidades onde morei.",
    marca: { k: "#111111", c: "#0f5f73", fundo: "#f6f4ee" },
    corDaBarra: "#ffffff",
    esquema: "light",
  },
  oficina: {
    id: "oficina",
    // Os ids "oficina" e "multiverso" também continuam, pelo mesmo motivo.
    nome: "Games",
    descricao:
      "Latão, engrenagens e luz de lampião. Os mundos dos games que me inspiram a construir.",
    marca: { k: "#efe3cf", c: "#d4a24c", fundo: "#10202a" },
    corDaBarra: "#10202a",
    esquema: "dark",
  },
  multiverso: {
    id: "multiverso",
    nome: "Cinema",
    descricao:
      "Teias, cidade à noite e cores desalinhadas. Como os super-heróis do cinema: não importa a pancada, a gente levanta e se supera.",
    marca: { k: "#f6f0ff", c: "#e8384f", fundo: "#140a26" },
    corDaBarra: "#140a26",
    esquema: "dark",
  },
} as const satisfies Record<TemaId, Tema>;

/** Ordem de exibição no botão e na seção Universos (a mesma dos designs). */
export const ORDEM: readonly TemaId[] = [
  "lote",
  "sutil",
  "oficina",
  "multiverso",
];

/** Ordem dos avatares na paleta ⌘K e na imagem de compartilhamento. */
export const ORDEM_AVATARES: readonly TemaId[] = [
  "sutil",
  "lote",
  "oficina",
  "multiverso",
];

/** Pasta dos ícones (favicon, apple-touch, manifest) do universo. */
export function pastaDosIcones(tema: TemaId) {
  return `/marca/icones/${tema}`;
}
