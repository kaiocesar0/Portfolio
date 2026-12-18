import { expect, test } from "@playwright/test";
import { TEMAS, abrirNoTema } from "./ajuda";

const NOMES = {
  sutil: "Sutil",
  lote: "Lote de café",
  oficina: "Oficina",
  multiverso: "Multiverso",
} as const;

for (const tema of TEMAS) {
  test.describe(`universos e projetos no universo ${tema}`, () => {
    test.beforeEach(async ({ page }) => {
      await abrirNoTema(page, tema);
    });

    test("quatro quadros com o nome fatiado; o atual marcado", async ({
      page,
    }) => {
      const secao = page.locator("#universos");
      await expect(
        secao.getByRole("heading", { name: "4 universos, pensados por mim." }),
      ).toBeVisible();
      await expect(secao.locator(".fatia")).toHaveCount(4);
      const atual = secao.getByRole("link", {
        name: `Universo atual: ${NOMES[tema]}`,
      });
      await expect(atual).toHaveAttribute("aria-current", "true");
      await expect(atual.getByText("você está aqui")).toBeAttached();
      for (const outro of TEMAS.filter((t) => t !== tema))
        await expect(
          secao.getByRole("link", {
            name: `Entrar no universo ${NOMES[outro]}`,
          }),
        ).toBeVisible();
    });

    test("projetos com a Confraria em destaque e links externos", async ({
      page,
    }) => {
      const secao = page.locator("#projetos");
      await expect(
        secao.getByRole("heading", { level: 2, name: "Projetos" }),
      ).toBeVisible();
      await expect(secao.getByRole("article")).toHaveCount(3);
      await expect(
        secao.getByRole("article").first().getByRole("heading", { level: 3 }),
      ).toHaveText("Confraria do Café");
      await expect(secao).toContainText("15 pessoas usando no dia a dia");
      await expect(
        secao.getByRole("link", { name: /Todos no GitHub/ }),
      ).toHaveAttribute("href", "https://github.com/kaiocesar0");
      for (const link of await secao.getByRole("link").all())
        await expect(link).toHaveAttribute("target", "_blank");
      await expect(
        secao.getByRole("img", { name: /Confraria do Café/ }).first(),
      ).toBeVisible();
    });
  });
}

test("clicar num quadro troca de universo", async ({ page }) => {
  await abrirNoTema(page, "sutil");
  await page
    .locator("#universos")
    .getByRole("link", { name: "Entrar no universo Multiverso" })
    .click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    "multiverso",
  );
  await expect(
    page.getByRole("link", { name: "Universo atual: Multiverso" }),
  ).toBeVisible();
});
