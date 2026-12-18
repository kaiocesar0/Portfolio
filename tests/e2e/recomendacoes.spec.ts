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
      // Cinco avatares e a foto da citação, todas carregadas.
      await secao.scrollIntoViewIfNeeded();
      await expect(secao.locator("img")).toHaveCount(6);
      await expect
        .poll(() =>
          secao
            .locator("img")
            .evaluateAll((fotos) =>
              fotos.every((f) => (f as HTMLImageElement).naturalWidth > 0),
            ),
        )
        .toBe(true);
      await expect(
        secao.getByRole("group", { name: "Defensoria Pública de SC" }),
      ).toBeVisible();
      await expect(
        secao.getByRole("group", { name: "Fivelabs" }),
      ).toBeVisible();
    });

    test("estudos e certificados, com os canais ocultos", async ({ page }) => {
      // Oculta até os outros canais chegarem (MOSTRAR_CANAIS).
      await expect(page.locator("#canais")).toHaveCount(0);

      const estudos = page.locator("#certificados");
      await expect(
        estudos.getByRole("heading", { name: "Como estou estudando" }),
      ).toBeVisible();
      await expect(estudos.getByText(/curso de IA/)).toBeVisible();
      const lista = estudos.getByRole("list", { name: "Certificados" });
      await expect(lista.getByRole("listitem")).toHaveCount(5);
      await expect(lista).toContainText("curso.dev · 2026");
      await expect(lista).toContainText("Anthropic · 2026");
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
    // O anel em volta da foto é um círculo, não uma oval.
    const anel = (await dp.boundingBox())!;
    expect(Math.abs(anel.width - anel.height)).toBeLessThan(1);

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
