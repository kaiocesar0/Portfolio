import { describe, expect, it } from "vitest";
import { COOKIE_TEMA, cookieDoTema } from "@/themes/cookie";
import { TEMAS, TEMA_PADRAO, ehTema } from "@/themes/ids";
import { ORDEM, proximoTema, registro } from "@/themes/registry";

describe("registro de temas", () => {
  it("tem os 4 universos, com Sutil como padrão", () => {
    expect([...TEMAS].sort()).toEqual(
      ["lote", "multiverso", "oficina", "sutil"].sort(),
    );
    expect(TEMA_PADRAO).toBe("sutil");
    expect([...ORDEM].sort()).toEqual([...TEMAS].sort());
  });

  it("cada tema tem nome, descrição e duas cores hex", () => {
    for (const id of TEMAS) {
      const t = registro[id];
      expect(t.id).toBe(id);
      expect(t.nome).toBeTruthy();
      expect(t.descricao.length).toBeGreaterThan(20);
      expect(t.cores).toHaveLength(2);
      for (const cor of t.cores) expect(cor).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it("usa as descrições do SPEC", () => {
    expect(registro.lote.descricao).toBe(
      "Sacas, carimbos e papel kraft. O café que move o setor e virou a Confraria.",
    );
    expect(registro.multiverso.descricao).toMatch(/^Noite na cidade/);
  });

  it("a igrejinha percorre os 4 universos em ciclo", () => {
    const visitados = new Set<string>();
    let t = TEMA_PADRAO;
    for (let i = 0; i < 4; i++) {
      visitados.add(t);
      t = proximoTema(t);
    }
    expect(visitados.size).toBe(4);
    expect(t).toBe(TEMA_PADRAO);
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
