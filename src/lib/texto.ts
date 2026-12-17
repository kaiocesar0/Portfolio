/** ["a", "b", "c"] → "a, b e c" */
export function listaPorExtenso(itens: readonly string[]): string {
  if (itens.length <= 1) return itens.join("");
  return `${itens.slice(0, -1).join(", ")} e ${itens.at(-1)}`;
}

/** Para onde um link leva, em palavras: "o código no GitHub", "defensoria.sc.def.br". */
export function destinoDoLink(href: string): string {
  const url = new URL(href);
  const host = url.hostname.replace(/^www\./, "");
  if (host === "github.com") {
    const partes = url.pathname.split("/").filter(Boolean);
    return partes.length <= 1 ? "o perfil no GitHub" : "o código no GitHub";
  }
  return host;
}
