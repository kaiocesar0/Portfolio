export const TEMAS = ["sutil", "lote", "oficina", "multiverso"] as const;

export type TemaId = (typeof TEMAS)[number];

export const TEMA_PADRAO: TemaId = "sutil";

export function ehTema(valor: unknown): valor is TemaId {
  return (
    typeof valor === "string" && (TEMAS as readonly string[]).includes(valor)
  );
}
