import { expect, test } from "@playwright/test";
import { TEMAS, abrirNoTema } from "./ajuda";

for (const tema of TEMAS) {
  test.describe(`experiências e README no universo ${tema}`, () => {
    test.beforeEach(async ({ page }) => {
      await abrirNoTema(page, tema);
    });

    test("linha do tempo numerada com a primeira aberta", async ({ page }) => {
      const secao = page.locator("#experiencia");
      await expect(
        secao.getByRole("heading", { level: 2, name: "Minhas experiências" }),
      ).toBeVisible();
      const cards = secao.locator("details");
      await expect(cards).toHaveCount(2);
      await expect(cards.nth(0)).toHaveAttribute("open", "");
      await expect(cards.nth(1)).not.toHaveAttribute("open", "");
      await expect(cards.nth(0)).toContainText("Defensoria Pública de SC");
      await expect(cards.nth(1)).toContainText(
        "Técnico de Operações → QA → Dev Full Stack",
      );
    });

    test("a linha liga o centro de um número ao do próximo e para no último", async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile, "no celular não há linha");
      const secao = page.locator("#experiencia");
      const numeros = secao.getByTestId("numero");
      const ligacoes = secao.getByTestId("ligacao");
      const total = await numeros.count();
      await expect(ligacoes).toHaveCount(total - 1);
      const centro = async (i: number) => {
        const c = (await numeros.nth(i).boundingBox())!;
        return { x: c.x + c.width / 2, y: c.y + c.height / 2 };
      };
      for (let i = 0; i < total - 1; i++) {
        const linha = (await ligacoes.nth(i).boundingBox())!;
        const [de, ate] = [await centro(i), await centro(i + 1)];
        expect(linha.x + linha.width / 2).toBeCloseTo(de.x, 1);
        expect(linha.y).toBeCloseTo(de.y, 1);
        expect(linha.y + linha.height).toBeCloseTo(ate.y, 1);
      }
    });

    test(
      '"Mais detalhes" abre e fecha o card',
      { tag: "@iphone" },
      async ({ page }) => {
        const card = page.locator("#experiencia details").nth(1);
        const resumo = card.getByText("Comecei na operação");
        await expect(resumo).toBeHidden();
        await card.locator("summary").click();
        await expect(card).toHaveAttribute("open", "");
        await expect(resumo).toBeVisible();
        await card.locator("summary").click();
        await expect(card).not.toHaveAttribute("open", "");
      },
    );

    test("abre pelo teclado", async ({ page }) => {
      const card = page.locator("#experiencia details").nth(1);
      await card.locator("summary").focus();
      await page.keyboard.press("Enter");
      await expect(card).toHaveAttribute("open", "");
    });

    test("README com o que falta em espaço reservado", async ({ page }) => {
      const readme = page.getByRole("region", { name: "README" });
      await expect(readme).toContainText("README.md");
      for (const rotulo of [
        "Construindo",
        "Cuidando",
        "Estudando",
        "Fora do código",
        "Curiosidade",
      ])
        await expect(
          readme.getByText(rotulo, { exact: false }).first(),
        ).toBeVisible();
      await expect(readme.getByText("IA para quem programa")).toBeVisible();
      await expect(
        readme.getByText(/games e brincar com a minha filha/),
      ).toBeVisible();
      await expect(readme).toContainText("Notas de degustação");
      await expect(
        readme.getByRole("link", { name: "Meu currículo em PDF" }),
      ).toHaveAttribute("href", "/curriculo-kaio-cabral.pdf");
      await expect(
        readme.getByRole("img", { name: /na foto original/ }),
      ).toBeVisible();
    });
  });
}

test("Sutil: ponte nas experiências e azulejo no README", async ({ page }) => {
  await abrirNoTema(page, "sutil");
  await expect(page.locator('[data-decor="ponte"]')).toHaveCount(1);
  await expect(
    page
      .getByRole("region", { name: "README" })
      .locator('[data-decor="azulejo"]'),
  ).toHaveCount(1);
});

test("Oficina: sem a ponte nem o azulejo do Sutil", async ({ page }) => {
  await abrirNoTema(page, "oficina");
  await expect(page.locator('[data-decor="ponte"]')).toHaveCount(0);
  await expect(page.locator('[data-decor="azulejo"]')).toHaveCount(0);
});

test("no celular o cartão de experiência usa a largura toda", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "só no celular");
  await abrirNoTema(page, "sutil");
  const cartao = page.locator("#experiencia details").first();
  expect((await cartao.boundingBox())!.width).toBeGreaterThanOrEqual(350);
  await expect(cartao.getByText("01", { exact: true })).toBeVisible();
});
