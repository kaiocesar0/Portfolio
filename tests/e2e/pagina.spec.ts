import { expect, test, type Page } from "@playwright/test";
import { TEMAS, abrirNoTema } from "./ajuda";

const ORDEM = [
  "topo",
  "Trajetória",
  "experiencia",
  "README",
  "universos",
  "projetos",
  "recomendacoes",
  "canais",
  "certificados",
];

/** Seções do conteúdo, pelo id ou, sem id, pelo rótulo. */
function secoes(page: Page) {
  return page.evaluate(() =>
    [...document.querySelectorAll("main section")]
      .map((s) => s.id || s.getAttribute("aria-label") || "")
      .filter((s) => s !== "contato"),
  );
}

for (const tema of TEMAS) {
  test.describe(`página inteira no universo ${tema}`, () => {
    test.beforeEach(async ({ page }) => {
      await abrirNoTema(page, tema);
    });

    test("as seções vêm na mesma ordem, com um só contato", async ({
      page,
    }) => {
      expect(await secoes(page)).toEqual(ORDEM);
      await expect(page.locator("#contato")).toHaveCount(1);
    });

    test("todo controle tem alvo de toque de 44 px", async ({ page }) => {
      const pequenos = await page.evaluate(() =>
        [...document.querySelectorAll("a, button, summary")]
          .filter((e) => e.checkVisibility())
          .map((e) => {
            const r = e.getBoundingClientRect();
            const nome = (e.getAttribute("aria-label") ?? e.textContent ?? "")
              .trim()
              .slice(0, 40);
            return { nome, altura: Math.round(r.height) };
          })
          .filter((c) => c.altura < 44),
      );
      expect(pequenos).toEqual([]);
    });

    test("o que falta aparece como espaço reservado", async ({ page }) => {
      for (const texto of [
        "[Nº]",
        "[o que está estudando]",
        "[hobby]",
        "[PDF do currículo]",
        "[Canal 2]",
        "[O que está estudando agora]",
        "[instituição · ano]",
      ])
        await expect(
          page.locator("main").getByText(texto, { exact: true }).first(),
        ).toBeVisible();
      const reservados = page.locator("main [data-pendente]");
      expect(await reservados.count()).toBeGreaterThan(10);
      await expect(reservados.first()).toHaveCSS(
        "background-color",
        "rgb(255, 244, 204)",
      );
    });
  });
}
