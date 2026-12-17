export const TEMAS = ["sutil", "lote", "oficina", "multiverso"] as const;

export type TemaId = (typeof TEMAS)[number];

export const TEMA_PADRAO: TemaId = "sutil";

export function ehTema(valor: unknown): valor is TemaId {
  return (
    typeof valor === "string" && (TEMAS as readonly string[]).includes(valor)
  );
}

/** Valor com um padrão e, opcionalmente, uma variação por tema. */
export type PorTema<T> = { padrao: T } & Partial<Record<TemaId, T>>;

export function porTema<T>(valor: PorTema<T>, tema: TemaId): T {
  return valor[tema] ?? valor.padrao;
}
