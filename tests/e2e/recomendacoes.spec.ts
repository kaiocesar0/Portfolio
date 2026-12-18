import { expect, test } from "@playwright/test";
import { TEMAS, abrirNoTema } from "./ajuda";

for (const tema of TEMAS) {
  test.describe(`recomendações, canais e estudos no universo ${tema}`, () => {
    test.beforeEach(async ({ page }) => {
      await abrirNoTema(page, tema);
    });

    test("recomendações reais, por empresa", async ({ page }) => {
      const secao = page.locator("#recomendacoes");
      await expect(
        secao.getByRole("heading", {
          name: "O que dizem sobre o meu trabalho",
        }),
      ).toBeVisible();
      await expect(
        secao.getByRole("link", { name: /Ver todas no LinkedIn/ }),
      ).toHaveAttribute("href", "https://www.linkedin.com/in/kaioc");
      await expect(secao.getByText("4 pessoas recomendam")).toBeVisible();
      await expect(secao.getByRole("blockquote")).toContainText(
        "postura de dono",
      );
      await expect(secao.getByRole("figure")).toContainText("Conan Torres");
      await expect(secao.locator("mark")).toHaveCount(0);
      await expect(
        secao.getByRole("group", { name: "Defensoria Pública de SC" }),
      ).toBeVisible();
      await expect(
        secao.getByRole("group", { name: "Fivelabs" }),
      ).toBeVisible();
    });

    test("canais e estudos", async ({ page }) => {
      const canais = page.locator("#canais");
      await expect(
        canais.getByRole("heading", { name: "Canais que me formaram" }),
      ).toBeVisible();
      await expect(canais.getByRole("article")).toHaveCount(3);
      await expect(
        canais.getByRole("link", { name: /Visitar canal/ }),
      ).toHaveAttribute("href", "https://www.youtube.com/@FilipeDeschamps");
      await expect(canais.getByText("[Canal 2]")).toBeVisible();

      const estudos = page.locator("#certificados");
      await expect(
        estudos.getByRole("heading", { name: "Como estou estudando" }),
      ).toBeVisible();
      await expect(
        estudos.getByText("[O que está estudando agora]"),
      ).toBeVisible();
      const lista = estudos.getByRole("list", { name: "Certificados" });
      await expect(lista.getByRole("listitem")).toHaveCount(5);
      await expect(lista).toContainText("curso.dev · 2026");
    });
  });
}

test.describe("carrossel de recomendações", () => {
  test.beforeEach(async ({ page }) => {
    await abrirNoTema(page, "sutil");
  });

  test("avatares e setas trocam a recomendação", async ({ page }) => {
    const secao = page.locator("#recomendacoes");
    const dp = secao.getByRole("button", {
      name: "Ver recomendação 1 de Defensoria Pública de SC",
    });
    const fl = secao.getByRole("button", {
      name: "Ver recomendação 1 de Fivelabs",
    });
    const contador = secao.getByTestId("contador");
    await expect(dp).toHaveAttribute("aria-pressed", "true");
    await expect(contador).toHaveText("1 / 5");

    await fl.click();
    await expect(fl).toHaveAttribute("aria-pressed", "true");
    await expect(dp).toHaveAttribute("aria-pressed", "false");
    await expect(contador).toHaveText("3 / 5");

    await expect(secao.getByRole("figure")).toContainText("Thales Salazar");

    await secao.getByRole("button", { name: "Próxima recomendação" }).click();
    await expect(contador).toHaveText("4 / 5");
    await secao.getByRole("button", { name: "Recomendação anterior" }).click();
    await expect(fl).toHaveAttribute("aria-pressed", "true");
  });
});

test.describe("certificados no celular", () => {
  test.skip(({ isMobile }) => !isMobile, "só no celular");

  test("ficam em duas colunas", async ({ page }) => {
    await abrirNoTema(page, "lote");
    const itens = page
      .locator("#certificados")
      .getByRole("list", { name: "Certificados" })
      .getByRole("listitem");
    const a = (await itens.nth(0).boundingBox())!;
    const b = (await itens.nth(1).boundingBox())!;
    expect(Math.abs(a.y - b.y)).toBeLessThan(2);
    expect(b.x).toBeGreaterThan(a.x + a.width - 1);
  });
});
