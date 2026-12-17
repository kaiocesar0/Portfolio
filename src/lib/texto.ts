/** ["a", "b", "c"] → "a, b e c" */
export function listaPorExtenso(itens: readonly string[]): string {
  if (itens.length <= 1) return itens.join("");
  return `${itens.slice(0, -1).join(", ")} e ${itens.at(-1)}`;
}
