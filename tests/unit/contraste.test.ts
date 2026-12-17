import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { contraste } from "@/lib/contraste";

const css = readFileSync(join(process.cwd(), "src/themes/tokens.css"), "utf8");

/** Lê os tokens de cor de um bloco [data-theme="..."] do tokens.css. */
function tokensDo(tema: string): Record<string, string> {
  const bloco = new RegExp(
    `\\[data-theme="${tema}"\\]\\s*\\{([\\s\\S]*?)\\n\\}`,
  ).exec(css)?.[1];
  if (!bloco) return {};
  const tokens: Record<string, string> = {};
  for (const [, nome, valor] of bloco.matchAll(
    /(--[\w-]+):\s*(#[0-9a-fA-F]{3,6})\s*;/g,
  )) {
    tokens[nome!] = valor!;
  }
  return tokens;
}

// [texto, fundo, mínimo]. Texto normal pede 4,5:1.
const pares: ReadonlyArray<readonly [string, string, number]> = [
  ["--c-texto", "--c-fundo", 4.5],
  ["--c-suave", "--c-fundo", 4.5],
  ["--c-suave-2", "--c-fundo", 4.5],
  ["--c-cta-texto", "--c-cta", 4.5],
  ["--c-selo-texto", "--c-selo", 4.5],
  ["--c-ph-texto", "--c-ph", 4.5],
  ["--c-selecao-texto", "--c-selecao", 4.5],
  ["--sec-sobre-texto", "--sec-sobre", 4.5],
  ["--sec-exp-texto", "--sec-exp", 4.5],
  ["--sec-exp-data", "--sec-exp", 4.5],
  ["--sec-contato-texto", "--sec-contato", 4.5],
  ["--sec-contato-cta-texto", "--sec-contato-cta", 4.5],
  // Foco precisa de 3:1 contra o fundo onde aparece.
  ["--c-foco", "--c-fundo", 3],
  ["--sec-exp-foco", "--sec-exp", 3],
];

const temasProntos = ["sutil"];

describe("contraste dos tokens", () => {
  it("calcula como a WCAG", () => {
    expect(contraste("#000", "#fff")).toBeCloseTo(21, 0);
    expect(contraste("#777777", "#ffffff")).toBeCloseTo(4.48, 1);
  });

  it("marca de pendência é legível", () => {
    expect(contraste("#3a2a00", "#fff3a8")).toBeGreaterThanOrEqual(4.5);
  });

  for (const tema of temasProntos) {
    describe(tema, () => {
      const tokens = tokensDo(tema);
      it.each(pares)("%s sobre %s", (texto, fundo, minimo) => {
        const a = tokens[texto];
        const b = tokens[fundo];
        expect(a, `${texto} não definido`).toBeDefined();
        expect(b, `${fundo} não definido`).toBeDefined();
        expect(contraste(a!, b!)).toBeGreaterThanOrEqual(minimo);
      });
    });
  }
});
