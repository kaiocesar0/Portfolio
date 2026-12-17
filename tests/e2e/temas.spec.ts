import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const TEMAS = ["sutil", "lote", "oficina", "multiverso"] as const;
type Tema = (typeof TEMAS)[number];

const ORDEM_DAS_SECOES = [
  "topo",
  "projetos",
  "sobre",
  "universos",
  "experiencia",
  "contato",
];

/** Títulos que mudam por tema (os do Lote vêm do design). */
const TITULO_PROJETOS: Record<Tema, string> = {
  sutil: "Projetos",
  lote: "Lotes selecionados",
  oficina: "Projetos",
  multiverso: "Projetos",
};

async function abrirNoTema(page: Page, tema: Tema) {
  await page
    .context()
    .addCookies([
      { name: "universo", value: tema, url: "http://localhost:3100" },
    ]);
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", tema);
  await page.evaluate(() => document.fonts.ready);
}

for (const tema of TEMAS) {
  test.describe(`universo ${tema}`, () => {
    test.beforeEach(async ({ page }) => {
      await abrirNoTema(page, tema);
    });

    test("seções na ordem do design, com os títulos do tema", async ({
      page,
    }) => {
      const ids = await page
        .locator("main section[id]")
        .evaluateAll((s) => s.map((e) => e.id));
      expect(ids).toEqual(ORDEM_DAS_SECOES);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        /Kaio\s*Cabral/i,
      );
      await expect(page.locator("#titulo-projetos")).toHaveText(
        new RegExp(TITULO_PROJETOS[tema], "i"),
      );
    });

    test("axe sem violações sérias", async ({ page }) => {
      const { violations } = await new AxeBuilder({ page }).analyze();
      const serias = violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical",
      );
      expect(
        serias.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" ")}`),
      ).toEqual([]);
    });

    test("nada de arte atrás de texto", async ({ page }) => {
      const sobreposicoes = await page.evaluate(() => {
        const artes = [
          ...document.querySelectorAll(
            'main svg[aria-hidden="true"], main div[aria-hidden="true"]',
          ),
        ]
          .filter(
            (e) =>
              !e.closest("a, button, [data-pendente], .fatia-quadro") &&
              !e.parentElement?.closest('svg[aria-hidden="true"]'),
          )
          .map((e) => e.getBoundingClientRect())
          .filter((b) => b.width > 0 && b.height > 0);
        const textos: DOMRect[] = [];
        const walker = document.createTreeWalker(
          document.querySelector("main")!,
          NodeFilter.SHOW_TEXT,
        );
        while (walker.nextNode()) {
          const n = walker.currentNode;
          if (!n.textContent?.trim()) continue;
          if (
            n.parentElement?.closest(
              'svg, [aria-hidden="true"], [data-pendente], .sr-only',
            )
          )
            continue;
          const r = document.createRange();
          r.selectNodeContents(n);
          for (const b of r.getClientRects()) if (b.width > 0) textos.push(b);
        }
        let total = 0;
        for (const a of artes)
          for (const b of textos) {
            const x = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (x > 2 && y > 2) total++;
          }
        return total;
      });
      expect(sobreposicoes).toBe(0);
    });

    test("títulos não partem palavras ao meio, nem em 320 px", async ({
      page,
    }) => {
      const partidas = () =>
        page.evaluate(() => {
          const achadas: string[] = [];
          for (const h of document.querySelectorAll("h1, h2, h3")) {
            const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) {
              const n = walker.currentNode;
              const re = /\S+/g;
              let m: RegExpExecArray | null;
              while ((m = re.exec(n.textContent ?? ""))) {
                const r = document.createRange();
                r.setStart(n, m.index);
                r.setEnd(n, m.index + m[0].length);
                const linhas = new Set(
                  [...r.getClientRects()]
                    .filter((b) => b.width > 0)
                    .map((b) => Math.round(b.top)),
                );
                if (linhas.size > 1) achadas.push(m[0]);
              }
            }
          }
          return achadas;
        });
      expect(await partidas()).toEqual([]);
      // Um celular de 320 px já carrega a página nessa largura.
      await page.setViewportSize({ width: 320, height: 800 });
      await page.reload();
      await page.evaluate(() => document.fonts.ready);
      expect(await partidas()).toEqual([]);
      const sobra = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(sobra).toBeLessThanOrEqual(0);
    });

    test("alvos de toque com pelo menos 44 px", async ({ page }) => {
      const pequenos = await page.locator("a, button").evaluateAll((els) =>
        els
          .map((e) => ({
            t: e.textContent?.trim().slice(0, 30),
            r: e.getBoundingClientRect(),
          }))
          .filter(({ r }) => r.width > 0 && r.height < 44)
          .map(({ t }) => t),
      );
      expect(pequenos).toEqual([]);
    });

    test("sem rolagem horizontal", async ({ page }) => {
      const sobra = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(sobra).toBeLessThanOrEqual(0);
    });

    test("não publica telefone", async ({ page }) => {
      await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
      const texto = await page.locator("body").innerText();
      expect(texto).not.toMatch(/\(?\d{2}\)?[\s.-]?9?\d{4}[\s.-]?\d{4}/);
    });

    test("número de pessoas da Confraria preenchido", async ({ page }) => {
      await expect(page.locator('[data-pendente="texto"]')).toHaveCount(0);
      await expect(page.locator("#projetos")).toContainText(
        /15 (usando )?no dia a dia/,
      );
    });

    test("prints e foto carregam, sem imagem pendente", async ({ page }) => {
      const imagens = page.locator("main img");
      expect(await imagens.count()).toBeGreaterThanOrEqual(4);
      for (const img of await imagens.all()) {
        await img.scrollIntoViewIfNeeded();
        await expect(img).toHaveJSProperty("complete", true);
        expect(
          await img.evaluate((e: HTMLImageElement) => e.naturalWidth),
        ).toBeGreaterThan(0);
        expect(await img.getAttribute("alt")).toBeTruthy();
      }
      await expect(page.locator('[data-pendente="imagem"]')).toHaveCount(0);
    });

    test("imagens levam ao projeto; a foto, ao GitHub", async ({ page }) => {
      const links = await page
        .locator("main a[data-imagem-link]")
        .evaluateAll((els) =>
          els.map((e) => ({
            href: e.getAttribute("href") ?? "",
            nome: e.getAttribute("aria-label") ?? "",
          })),
        );
      // 2 telas da Confraria, 2 prints e a foto; fora o Lote, mais os 2
      // prints da faixa do topo.
      expect(links).toHaveLength(tema === "lote" ? 5 : 7);
      for (const { href, nome } of links) {
        expect(href).toMatch(
          /^https:\/\/(defensoria\.sc\.def\.br|github\.com\/kaiocesar0)/,
        );
        expect(nome).toMatch(
          /\(abre (o perfil no GitHub|o código no GitHub|defensoria\.sc\.def\.br) em nova guia\)$/,
        );
      }
      const foto = page.locator("#sobre a[data-imagem-link]");
      await expect(foto).toHaveAttribute(
        "href",
        "https://github.com/kaiocesar0",
      );
      await expect(foto).toHaveAccessibleName(/abre o perfil no GitHub/);
      const defensoria = page.locator(
        '#projetos a[data-imagem-link][href="https://defensoria.sc.def.br"]',
      );
      await expect(defensoria).toHaveCount(1);
    });

    test("links externos abrem em nova guia, com aviso", async ({ page }) => {
      const externos = page.locator('a[href^="http"]');
      expect(await externos.count()).toBeGreaterThan(0);
      for (const link of await externos.all()) {
        await expect(link).toHaveAttribute("target", "_blank");
        await expect(link).toHaveAttribute("rel", "noopener noreferrer");
        await expect(link).toHaveAccessibleName(/nova guia/);
      }
      // E-mail, âncoras e trocas de universo continuam na mesma guia.
      const internos = page.locator(
        'a[href^="#"], a[href^="mailto:"], a[href^="/universo/"]',
      );
      for (const link of await internos.all()) {
        await expect(link).not.toHaveAttribute("target", "_blank");
      }
    });

    test("cabeçalho: no celular some o nome e o menu fica numa linha", async ({
      page,
      isMobile,
    }) => {
      const marca = page.locator(".cabecalho-marca");
      const nav = page.getByRole("navigation", { name: "Seções" });
      if (isMobile) {
        await expect(marca).toBeHidden();
        const altura = await nav.evaluate(
          (e) => e.getBoundingClientRect().height,
        );
        expect(altura).toBeLessThanOrEqual(48);
      } else {
        await expect(marca).toBeVisible();
      }
    });
  });
}

test.describe("movimento reduzido", () => {
  test.use({ reducedMotion: "reduce" });

  test("o glitch do Multiverso fica parado", async ({ page }) => {
    await abrirNoTema(page, "multiverso");
    const animacoes = await page
      .locator(".trava")
      .evaluateAll((els) => els.map((e) => getComputedStyle(e).animationName));
    expect(animacoes.length).toBeGreaterThan(0);
    expect(new Set(animacoes)).toEqual(new Set(["none"]));
  });
});

test("com movimento liberado, o glitch roda", async ({ page }) => {
  await abrirNoTema(page, "multiverso");
  const animacao = await page
    .locator(".trava")
    .first()
    .evaluate((e) => getComputedStyle(e).animationName);
  expect(animacao).toBe("trava");
});
