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
