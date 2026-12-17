import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("tema Sutil", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("chega no Sutil por padrão, em português", async ({ page }) => {
    const html = page.locator("html");
    await expect(html).toHaveAttribute("lang", "pt-BR");
    await expect(html).toHaveAttribute("data-theme", "sutil");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      /Kaio\s*Cabral/,
    );
  });

  test("tem as seções na ordem do design", async ({ page }) => {
    const ids = await page
      .locator("main section[id]")
      .evaluateAll((s) => s.map((e) => e.id));
    expect(ids).toEqual([
      "topo",
      "projetos",
      "sobre",
      "universos",
      "experiencia",
      "contato",
    ]);
  });

  test("mostra os placeholders pendentes", async ({ page }) => {
    await expect(page.locator('[data-pendente="imagem"]')).toHaveCount(7);
    await expect(page.locator('[data-pendente="texto"]')).toHaveText(
      "[Nº de pessoas]",
    );
  });

  test("não publica telefone", async ({ page }) => {
    await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
    const texto = await page.locator("body").innerText();
    expect(texto).not.toMatch(/\(?\d{2}\)?[\s.-]?9?\d{4}[\s.-]?\d{4}/);
  });

  test("alvos de toque têm pelo menos 44 px", async ({ page }) => {
    const pequenos = await page.locator("a, button").evaluateAll((els) =>
      els
        .map((e) => ({
          t: e.textContent?.trim(),
          r: e.getBoundingClientRect(),
        }))
        .filter(({ r }) => r.width > 0 && (r.height < 44 || r.width < 24))
        .map(({ t }) => t),
    );
    expect(pequenos).toEqual([]);
  });

  test("não rola na horizontal", async ({ page }) => {
    const sobra = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(sobra).toBeLessThanOrEqual(0);
  });

  test("axe sem violações sérias", async ({ page }) => {
    const { violations } = await new AxeBuilder({ page }).analyze();
    const serias = violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(serias.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
});
