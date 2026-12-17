import { expect, test } from "@playwright/test";

test.describe("troca de universo", () => {
  test("botão abre o painel, Esc fecha e devolve o foco", async ({ page }) => {
    await page.goto("/");
    const botao = page.getByRole("button", { name: /Trocar universo/ });
    await expect(botao).toHaveAccessibleName("Trocar universo. Atual: Sutil");
    await botao.click();
    await expect(botao).toHaveAttribute("aria-expanded", "true");
    const painel = page.getByRole("navigation", { name: "Universos" });
    await expect(painel.getByRole("link")).toHaveCount(4);
    await expect(painel.locator('[aria-current="true"]')).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(painel).toBeHidden();
    await expect(botao).toBeFocused();
  });

  test("troca sem recarregar e lembra depois do reload", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      (window as unknown as { marca: string }).marca = "mesma página";
    });
    await page.getByRole("button", { name: /Trocar universo/ }).click();
    await page
      .getByRole("navigation", { name: "Universos" })
      .getByRole("link", { name: /Oficina/ })
      .click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
    expect(
      await page.evaluate(
        () => (window as unknown as { marca?: string }).marca,
      ),
    ).toBe("mesma página");

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
  });

  test("funciona sem JavaScript pela rota /universo", async ({ browser }) => {
    const contexto = await browser.newContext({ javaScriptEnabled: false });
    const page = await contexto.newPage();
    await page.goto("/universo/lote");
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "lote");
    await contexto.close();
  });

  test("valor inválido no cookie cai no Sutil", async ({ page, context }) => {
    await context.addCookies([
      { name: "universo", value: "xpto", url: "http://localhost:3100" },
    ]);
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "sutil");
  });

  test("a igrejinha leva para o próximo universo", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Igrejinha da Pampulha/ }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
  });

  test("aviso da primeira visita aparece uma vez", async ({ page }) => {
    await page.goto("/");
    const aviso = page.getByRole("status");
    await expect(aviso).toHaveText("Este portfólio tem 4 universos");
    await expect(aviso).toHaveText("", { timeout: 10_000 });
    await page.reload();
    await page.waitForTimeout(1500);
    await expect(aviso).toHaveText("");
  });

  test("seção Universos: 4 fatias, a atual marcada, e cada uma troca o tema", async ({
    page,
  }) => {
    await page.goto("/");
    const secao = page.locator("#universos");
    await expect(
      secao.getByRole("heading", { name: "4 universos, pensados por mim." }),
    ).toBeVisible();
    const fatias = secao.getByRole("link");
    await expect(fatias).toHaveCount(4);
    const atual = secao.locator('a[aria-current="true"]');
    await expect(atual).toHaveAccessibleName(/^Sutil/);
    await expect(atual).toContainText("você está aqui");
    await secao.getByRole("link", { name: /Entrar no universo Lote/ }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "lote");
    await expect(secao.locator('a[aria-current="true"]')).toHaveAccessibleName(
      /^Lote de café/,
    );
  });
});
