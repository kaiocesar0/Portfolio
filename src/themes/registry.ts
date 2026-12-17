import type { TemaId } from "./ids";

export type Tema = {
  id: TemaId;
  nome: string;
  descricao: string;
  /** As duas cores da bolinha no botão "Trocar universo": fundo e metade. */
  cores: readonly [string, string];
};

export const registro = {
  lote: {
    id: "lote",
    nome: "Lote de café",
    descricao:
      "Sacas, carimbos e papel kraft. O café que move o setor e virou a Confraria.",
    cores: ["#c8a46e", "#7d1a13"],
  },
  sutil: {
    id: "sutil",
    nome: "Sutil",
    descricao:
      "Calçadão do Rio, azulejo da Pampulha e a ponte de Floripa, só no fundo. Tem uma igrejinha escondida.",
    cores: ["#ffc72c", "#0d0d0d"],
  },
  oficina: {
    id: "oficina",
    nome: "Oficina",
    descricao:
      "Latão, engrenagens e luz de lampião. Software feito com cuidado de artesão.",
    cores: ["#10202a", "#d4a24c"],
  },
  multiverso: {
    id: "multiverso",
    nome: "Multiverso",
    descricao:
      "Noite na cidade, cores desalinhadas e uma travadinha de quadro de vez em quando.",
    cores: ["#140a26", "#e8384f"],
  },
} as const satisfies Record<TemaId, Tema>;

/** Ordem de exibição no botão e na seção Universos (a mesma dos designs). */
export const ORDEM: readonly TemaId[] = [
  "lote",
  "sutil",
  "oficina",
  "multiverso",
];

export function proximoTema(atual: TemaId): TemaId {
  const i = ORDEM.indexOf(atual);
  return ORDEM[(i + 1) % ORDEM.length] ?? ORDEM[0]!;
}
