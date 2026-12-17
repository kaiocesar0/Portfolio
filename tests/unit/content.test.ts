import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import * as conteudo from "@/content";
import {
  experiencia,
  navegacao,
  perfil,
  projetos,
  titulos,
  vitrine,
} from "@/content";
import { TEMAS, porTema } from "@/themes/ids";

const tudo = JSON.stringify(conteudo);

function coletarHrefs(valor: unknown, acc: string[] = []): string[] {
  if (Array.isArray(valor)) valor.forEach((v) => coletarHrefs(v, acc));
  else if (valor && typeof valor === "object") {
    for (const [chave, v] of Object.entries(valor)) {
      if (chave === "href" && typeof v === "string") acc.push(v);
      else coletarHrefs(v, acc);
    }
  }
  return acc;
}

describe("conteúdo", () => {
  it("não publica telefone", () => {
    expect(tudo).not.toMatch(/tel:/i);
    expect(tudo).not.toMatch(/whatsapp|wa\.me/i);
    // Sequências de 8+ dígitos (com ou sem separadores) parecem telefone.
    expect(tudo).not.toMatch(/\(?\d{2}\)?[\s.-]?9?\d{4}[\s.-]?\d{4}/);
  });

  it("tem os links de contato do SPEC", () => {
    expect(perfil.links.github.href).toBe("https://github.com/kaiocesar0");
    expect(perfil.links.linkedin.href).toBe(
      "https://www.linkedin.com/in/kaioc",
    );
    expect(perfil.links.email.href).toBe(
      `mailto:${perfil.links.email.endereco}`,
    );
  });

  it("só usa links https, mailto ou âncoras", () => {
    for (const href of coletarHrefs(conteudo)) {
      expect(href).toMatch(/^(https:\/\/|mailto:|#)/);
    }
  });

  it("tem os três projetos na ordem do SPEC, com a Confraria como principal", () => {
    expect(projetos.map((p) => p.id)).toEqual([
      "confraria",
      "defensoria",
      "tabnews",
    ]);
    expect(projetos.filter((p) => p.principal).map((p) => p.id)).toEqual([
      "confraria",
    ]);
  });

  it("usa as proporções fixas nas imagens", () => {
    const imagens = [
      ...vitrine,
      ...projetos.flatMap((p) => p.imagens),
      perfil.foto,
    ];
    for (const img of imagens) {
      expect(["16/10", "9/19", "4/5"]).toContain(img.proporcao);
      expect(img.alt.length).toBeGreaterThan(0);
    }
    expect(perfil.foto.proporcao).toBe("4/5");
  });

  it("resolve textos, títulos e navegação em todos os temas", () => {
    for (const tema of TEMAS) {
      for (const titulo of Object.values(titulos)) {
        expect(porTema<string>(titulo, tema)).toBeTruthy();
      }
      expect(porTema(navegacao, tema)).toHaveLength(4);
      expect(porTema(experiencia, tema).length).toBeGreaterThanOrEqual(4);
      expect(porTema(perfil.frase, tema)).toBeTruthy();
    }
  });

  it("usa os títulos do Lote", () => {
    expect(porTema<string>(titulos.projetos, "lote")).toBe(
      "Lotes selecionados",
    );
    expect(porTema<string>(titulos.sobre, "lote")).toBe("Origem controlada");
    expect(porTema<string>(titulos.experiencia, "lote")).toBe(
      "Histórico de safras",
    );
  });

  it("experiência começa no cargo atual", () => {
    const atual = porTema(experiencia, "sutil")[0];
    expect(atual?.periodo).toBe("2026 – hoje");
    expect(atual?.organizacao).toBe("Defensoria Pública de SC");
  });
});

describe("Confraria do Café", () => {
  it("mostra o número de pessoas, sem placeholder", () => {
    const confraria = projetos.find((p) => p.id === "confraria");
    const uso = confraria?.destaques.find((d) => d.rotulo === "Uso");
    expect(uso).toBeDefined();
    for (const tema of TEMAS) {
      const partes = porTema(uso!.texto, tema);
      expect(partes.every((p) => typeof p === "string")).toBe(true);
      expect(partes.join("")).toMatch(/^15 /);
    }
  });
});

describe("imagens", () => {
  it("todo src aponta para um arquivo em public/", () => {
    const imagens = [
      ...vitrine,
      ...projetos.flatMap((p) => p.imagens),
      perfil.foto,
    ];
    for (const img of imagens) {
      if (!img.src) continue;
      expect(img.src).toMatch(/^\/images\//);
      expect(existsSync(join(process.cwd(), "public", img.src)), img.src).toBe(
        true,
      );
    }
  });
});

describe("destino dos links de imagem", () => {
  it("descreve para onde o link leva", async () => {
    const { destinoDoLink } = await import("@/lib/texto");
    expect(destinoDoLink("https://github.com/kaiocesar0")).toBe(
      "o perfil no GitHub",
    );
    expect(destinoDoLink("https://github.com/kaiocesar0/clone-tabnews")).toBe(
      "o código no GitHub",
    );
    expect(destinoDoLink("https://defensoria.sc.def.br")).toBe(
      "defensoria.sc.def.br",
    );
  });
});
