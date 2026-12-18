import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import * as conteudo from "@/content";
import {
  canais,
  certificados,
  experiencias,
  numeros,
  perfil,
  projetos,
  readme,
  recomendacoes,
  trajetoria,
} from "@/content";
import { destinoDoLink } from "@/lib/texto";

const tudo = JSON.stringify(conteudo);

function coletar(valor: unknown, chave: string, acc: unknown[] = []) {
  if (Array.isArray(valor)) valor.forEach((v) => coletar(v, chave, acc));
  else if (valor && typeof valor === "object") {
    for (const [k, v] of Object.entries(valor)) {
      if (k === chave) acc.push(v);
      else coletar(v, chave, acc);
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

  it("tem os links de contato", () => {
    expect(perfil.links.github.href).toBe("https://github.com/kaiocesar0");
    expect(perfil.links.linkedin.href).toBe(
      "https://www.linkedin.com/in/kaioc",
    );
    expect(perfil.links.email.href).toBe(
      `mailto:${perfil.links.email.endereco}`,
    );
  });

  it("o currículo existe e não tem telefone", () => {
    const { curriculo } = readme;
    if ("pendente" in curriculo) throw new Error("currículo pendente");
    expect(existsSync(join(process.cwd(), "public", curriculo.href))).toBe(
      true,
    );
    const fonte = readFileSync("scripts/curriculo.html", "utf8");
    expect(fonte).not.toMatch(/tel:|whatsapp|wa\.me/i);
    expect(fonte).not.toMatch(/\(?\d{2}\)?[\s.-]?9?\d{4}[\s.-]?\d{4}/);
  });

  it("só usa links https, mailto ou âncoras, fora o currículo", () => {
    for (const href of coletar(conteudo, "href")) {
      if (href === "/curriculo-kaio-cabral.pdf") continue;
      expect(href).toMatch(/^(https:\/\/|mailto:|#)/);
    }
  });

  it("todo src de imagem aponta para um arquivo em public/", () => {
    for (const src of coletar(conteudo, "src")) {
      if (src === null) continue;
      expect(src).toMatch(/^\/images\//);
      expect(
        existsSync(join(process.cwd(), "public", src as string)),
        String(src),
      ).toBe(true);
    }
  });

  it("toda imagem tem texto alternativo e rótulo de espaço reservado", () => {
    const imagens = [
      ...Object.values(perfil.retratos),
      readme.foto,
      ...projetos.flatMap((p) => p.imagens),
    ];
    for (const img of imagens) {
      expect(img.alt.length).toBeGreaterThan(0);
      expect(img.rotulo.length).toBeGreaterThan(0);
    }
  });
});

describe("topo", () => {
  it("tem as pílulas, os 4 princípios e os 4 números da spec", () => {
    expect(perfil.pilulas.map((p) => p.texto)).toEqual([
      "São José, SC",
      "Full Stack",
      "curso.dev 2026",
    ]);
    expect(perfil.principios.map((p) => p.texto)).toEqual([
      "Spec antes do código",
      "Testo o que construo",
      "Olhar de quem gosta de arte",
      "Do problema à entrega",
    ]);
    expect(numeros.map((n) => n.rotulo)).toEqual([
      "anos em tecnologia",
      "projetos em produção",
      "certificados",
      "recomendações",
    ]);
  });

  it("o número de certificados bate com a lista", () => {
    const certs = numeros.find((n) => n.rotulo === "certificados");
    expect(certs?.valor).toBe(String(certificados.length));
  });

  it("o número de projetos bate com a lista", () => {
    const n = numeros.find((n) => n.rotulo === "projetos em produção");
    expect(n?.valor).toBe(String(projetos.length));
  });

  it("o número de recomendações bate com a lista", () => {
    const rec = numeros.find((n) => n.rotulo === "recomendações");
    expect(rec?.valor).toBe(String(recomendacoes.length));
  });
});

describe("trajetória e experiências", () => {
  it("vai de 2018 a 2026 e termina no cargo atual", () => {
    expect(trajetoria[0]?.ano).toBe("2018");
    expect(trajetoria.at(-1)).toEqual({
      ano: "2026",
      texto: "Assessor de Tecnologia",
    });
  });

  it("Fivelabs é um item só, com a progressão de cargos", () => {
    const fivelabs = experiencias.filter(
      (e) => e.organizacao.nome === "Fivelabs",
    );
    expect(fivelabs).toHaveLength(1);
    expect(fivelabs[0]?.cargo).toBe(
      "Técnico de Operações → QA → Dev Full Stack",
    );
  });

  it("começa no cargo atual", () => {
    expect(experiencias[0]?.periodo).toBe("2026 – hoje");
    expect(experiencias[0]?.organizacao.nome).toBe("Defensoria Pública de SC");
  });
});

describe("projetos", () => {
  it("tem os três projetos na ordem da spec, com a Confraria em destaque", () => {
    expect(projetos.map((p) => p.id)).toEqual([
      "confraria",
      "defensoria",
      "tabnews",
    ]);
    expect(projetos.filter((p) => p.principal).map((p) => p.id)).toEqual([
      "confraria",
    ]);
  });

  it("todo projeto tem ao menos um print", () => {
    for (const p of projetos) expect(p.imagens.length).toBeGreaterThan(0);
  });

  it("a Confraria mostra 15 pessoas, sem espaço reservado", () => {
    const confraria = projetos.find((p) => p.id === "confraria");
    expect(confraria?.texto.every((p) => typeof p === "string")).toBe(true);
    expect(confraria?.texto.join("")).toContain("15 pessoas usando");
  });
});

describe("conteúdo que ainda não chegou fica reservado", () => {
  it("agrupa as recomendações por Defensoria e Fivelabs", () => {
    expect([...new Set(recomendacoes.map((r) => r.empresa.nome))]).toEqual([
      "Defensoria Pública de SC",
      "Fivelabs",
    ]);
  });

  it("o primeiro canal é o Filipe Deschamps; os outros são reservados", () => {
    expect(canais[0]?.nome).toBe("Filipe Deschamps");
    for (const c of canais.slice(1)) expect(c.nome).toHaveProperty("pendente");
  });
});

describe("destino dos links", () => {
  it("descreve para onde o link leva", () => {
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
