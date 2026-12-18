import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { proxy } from "@/proxy";

describe("link compartilhável /?universo=", () => {
  it("aplica o tema já nesta requisição e grava o cookie", () => {
    const req = new NextRequest("http://localhost/?universo=lote", {
      headers: { cookie: "universo=sutil; outro=1" },
    });
    const res = proxy(req);
    expect(res.cookies.get("universo")?.value).toBe("lote");
    // O cabeçalho de cookie repassado para a renderização já vem com o tema.
    const repassado = res.headers.get("x-middleware-request-cookie") ?? "";
    expect(repassado).toContain("universo=lote");
    expect(repassado).toContain("outro=1");
    expect(repassado).not.toContain("universo=sutil");
  });

  it("ignora valores inválidos", () => {
    const res = proxy(new NextRequest("http://localhost/?universo=xpto"));
    expect(res.cookies.get("universo")).toBeUndefined();
  });

  it("não mexe em nada sem o parâmetro", () => {
    const res = proxy(new NextRequest("http://localhost/"));
    expect(res.cookies.getAll()).toEqual([]);
  });
});

describe("favicon por universo", () => {
  it("/favicon.ico serve o ícone do universo do cookie", () => {
    const res = proxy(
      new NextRequest("http://localhost/favicon.ico", {
        headers: { cookie: "universo=oficina" },
      }),
    );
    expect(res.headers.get("x-middleware-rewrite")).toMatch(
      /\/marca\/icones\/oficina\/favicon\.ico$/,
    );
  });

  it("sem cookie (ou com valor inválido), serve o do Sutil", () => {
    for (const cookie of ["", "universo=xpto"]) {
      const res = proxy(
        new NextRequest("http://localhost/favicon.ico", {
          headers: { cookie },
        }),
      );
      expect(res.headers.get("x-middleware-rewrite")).toMatch(
        /\/marca\/icones\/sutil\/favicon\.ico$/,
      );
    }
  });
});

describe("robots e sitemap", () => {
  it("libera o site, esconde as rotas de troca e aponta o sitemap", () => {
    const r = robots();
    const regras = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect(regras?.allow).toBe("/");
    expect(regras?.disallow).toBe("/universo/");
    expect(r.sitemap).toMatch(/\/sitemap\.xml$/);
  });

  it("lista a página inicial", () => {
    const s = sitemap();
    expect(s).toHaveLength(1);
    expect(new URL(s[0]!.url).pathname).toBe("/");
  });
});
