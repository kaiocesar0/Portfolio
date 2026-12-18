import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { COOKIE_TEMA, cookieDoTema } from "@/themes/cookie";
import { TEMAS, TEMA_PADRAO, ehTema } from "@/themes/ids";
import {
  ORDEM,
  ORDEM_AVATARES,
  pastaDosIcones,
  registro,
} from "@/themes/registry";

const HEX = /^#[0-9a-f]{6}$/i;

describe("registro de temas", () => {
  it("tem os 4 universos, com Sutil como padrão", () => {
    expect([...TEMAS].sort()).toEqual(
      ["lote", "multiverso", "oficina", "sutil"].sort(),
    );
    expect(TEMA_PADRAO).toBe("sutil");
    expect([...ORDEM].sort()).toEqual([...TEMAS].sort());
    expect([...ORDEM_AVATARES].sort()).toEqual([...TEMAS].sort());
  });

  it("cada tema tem nome, descrição e as cores do kit da marca", () => {
    for (const id of TEMAS) {
      const t = registro[id];
      expect(t.id).toBe(id);
      expect(t.nome).toBeTruthy();
      expect(t.descricao.length).toBeGreaterThan(20);
      for (const cor of [t.marca.k, t.marca.c, t.marca.fundo, t.corDaBarra])
        expect(cor).toMatch(HEX);
    }
  });

  it("usa as cores do logo da tabela do kit (LEIA-ME da marca)", () => {
    expect(registro.sutil.marca).toEqual({
      k: "#111111",
      c: "#0f5f73",
      fundo: "#f6f4ee",
    });
    expect(registro.lote.marca.c).toBe("#7d1a13");
    expect(registro.oficina.marca.c).toBe("#d4a24c");
    expect(registro.multiverso.marca.c).toBe("#e8384f");
  });

  it("valida o valor do cookie", () => {
    expect(ehTema("lote")).toBe(true);
    expect(ehTema("LOTE")).toBe(false);
    expect(ehTema("<script>")).toBe(false);
    expect(ehTema(undefined)).toBe(false);
  });

  it("grava o cookie por um ano, em todo o site", () => {
    const c = cookieDoTema("oficina");
    expect(c).toContain(`${COOKIE_TEMA}=oficina`);
    expect(c).toContain("path=/");
    expect(c).toContain("max-age=31536000");
    expect(c).toContain("SameSite=Lax");
  });
});

describe("kit da marca em public/", () => {
  it("cada universo tem favicon, apple-touch e ícones do manifest", () => {
    for (const id of TEMAS) {
      const pasta = join(process.cwd(), "public", pastaDosIcones(id));
      for (const arquivo of [
        "favicon.ico",
        "favicon.svg",
        "apple-touch-icon.png",
        "icon-192.png",
        "icon-512.png",
        "maskable-512.png",
      ]) {
        expect(existsSync(join(pasta, arquivo)), `${id}/${arquivo}`).toBe(true);
      }
    }
  });

  it("os arquivos são cópias exatas do kit", () => {
    for (const id of TEMAS) {
      for (const arquivo of ["favicon.svg", `kc-${id}-favicon.svg`]) {
        const kit = readFileSync(
          join(process.cwd(), "portfolio-v2/marca/icones", id, arquivo),
        );
        const publico = readFileSync(
          join(process.cwd(), "public/marca/icones", id, arquivo),
        );
        expect(publico.equals(kit), `${id}/${arquivo}`).toBe(true);
      }
    }
  });
});
