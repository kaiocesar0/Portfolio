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

// [texto, fundo, mínimo]. Texto normal pede 4,5:1; contorno de foco e
// ícones pedem 3:1.
const pares: ReadonlyArray<readonly [string, string, number]> = [
  ["--c-texto", "--c-fundo", 4.5],
  ["--c-texto", "--c-superficie", 4.5],
  ["--c-texto-2", "--c-fundo", 4.5],
  ["--c-texto-2", "--c-superficie", 4.5],
  // Texto em destaque só sobre a superfície (cartões).
  ["--c-destaque", "--c-superficie", 4.5],
  ["--c-sobre-destaque", "--c-destaque", 4.5],
  // Botão principal: fundo na cor do texto, letras na superfície.
  ["--c-superficie", "--c-texto", 4.5],
  // Selo "você está aqui" e aviso de copiado: fundo na cor do texto.
  ["--c-fundo", "--c-texto", 4.5],
  // Foco e ícones em destaque, sobre o fundo e a superfície.
  ["--c-destaque", "--c-fundo", 3],
];

// Seções ilustradas do Sutil.
const paresDoSutil: ReadonlyArray<readonly [string, string, number]> = [
  ["--sutil-sc-texto", "--sutil-sc", 4.5],
  ["--sutil-mg-texto", "--sutil-mg-foto", 4.5],
  ["--c-texto-2", "--sutil-mg", 4.5],
  ["--sutil-cafe-texto", "--sutil-cafe", 4.5],
  ["--sutil-cafe-cta-texto", "--sutil-cafe-cta", 4.5],
  // O amarelo do sol aparece como foco sobre o fundo azul das experiências.
  ["--sutil-sol", "--sutil-sc", 3],
];

const temasProntos = ["sutil", "lote", "oficina", "multiverso"];

describe("contraste dos tokens", () => {
  it("calcula como a WCAG", () => {
    expect(contraste("#000", "#fff")).toBeCloseTo(21, 0);
    expect(contraste("#777777", "#ffffff")).toBeCloseTo(4.48, 1);
  });

  it("marca de pendência é legível", () => {
    expect(contraste("#5a4a00", "#fff4cc")).toBeGreaterThanOrEqual(4.5);
  });

  for (const tema of temasProntos) {
    describe(tema, () => {
      // Tokens que o tema não define vêm do Sutil (:root).
      const tokens = { ...tokensDo("sutil"), ...tokensDo(tema) };
      it.each([...pares, ...(tema === "sutil" ? paresDoSutil : [])])(
        "%s sobre %s",
        (texto, fundo, minimo) => {
          const a = tokens[texto];
          const b = tokens[fundo];
          expect(a, `${texto} não definido`).toBeDefined();
          expect(b, `${fundo} não definido`).toBeDefined();
          expect(contraste(a!, b!)).toBeGreaterThanOrEqual(minimo);
        },
      );
    });
  }
});

describe("tokens da tabela da spec v2", () => {
  // fundo, superfície, texto, texto 2, linha, destaque, destaque 2, C do logo
  const tabela: Record<string, readonly string[]> = {
    sutil: [
      "#ffffff",
      "#ffffff",
      "#0d0d0d",
      "#4b4b4b",
      "#e4e4e4",
      "#0f5f73",
      "#ffc72c",
      "#0f5f73",
    ],
    lote: [
      "#c8a46e",
      "#dcc195",
      "#2a1a0f",
      "#4a3320",
      "#a8855a",
      "#7d1a13",
      "#f3e2b8",
      "#7d1a13",
    ],
    oficina: [
      "#10202a",
      "#172c38",
      "#efe3cf",
      "#c2b6a2",
      "#2c4554",
      "#d4a24c",
      "#e8c27a",
      "#d4a24c",
    ],
    multiverso: [
      "#140a26",
      "#1f1238",
      "#f6f0ff",
      "#cbbfe6",
      "#3a2a5c",
      "#ff5068",
      "#ffd23f",
      "#e8384f",
    ],
  };
  const nomes = [
    "--c-fundo",
    "--c-superficie",
    "--c-texto",
    "--c-texto-2",
    "--c-linha",
    "--c-destaque",
    "--c-destaque-2",
    "--kc-c",
  ];

  for (const [tema, valores] of Object.entries(tabela)) {
    it(tema, () => {
      const tokens = { ...tokensDo("sutil"), ...tokensDo(tema) };
      expect(nomes.map((n) => tokens[n])).toEqual(valores);
    });
  }
});
