import { expect, test } from "@playwright/test";
import { TEMAS, abrirNoTema, acionar } from "./ajuda";

const NOMES = {
  sutil: "Migrações",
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

test(
  "clicar num quadro troca de universo",
  { tag: "@iphone" },
  async ({ page, isMobile }) => {
    await abrirNoTema(page, "sutil");
    await acionar(
      page
        .locator("#universos")
        .getByRole("link", { name: "Entrar no universo Multiverso" }),
      isMobile,
    );
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      "multiverso",
    );
    await expect(
      page.getByRole("link", { name: "Universo atual: Multiverso" }),
    ).toBeVisible();
  },
);

test.describe("projetos no celular", () => {
  test.skip(({ isMobile }) => !isMobile, "só no celular");

  test(
    "ficam num carrossel que desliza com o dedo",
    { tag: "@iphone" },
    async ({ page }) => {
      await abrirNoTema(page, "sutil");
      const secao = page.locator("#projetos");
      const cartoes = secao.getByRole("article");
      const trilho = secao.getByTestId("trilho");
      // O cartão é mais alto que a tela: o que conta é caber na largura.
      const inteiroNaLargura = (i: number) =>
        expect
          .poll(async () => {
            const c = (await cartoes.nth(i).boundingBox())!;
            return c.x >= 0 && c.x + c.width <= 390;
          })
          .toBe(true);
      const a = (await cartoes.nth(0).boundingBox())!;
      const b = (await cartoes.nth(1).boundingBox())!;
      expect(Math.abs(a.y - b.y)).toBeLessThan(2);
      // O próximo aparece na beirada, para mostrar que há mais.
      expect(b.x).toBeLessThan(390);
      await expect(trilho).toHaveAttribute("data-atual", "0");
      for (const i of [1, 2]) {
        await trilho.evaluate((el, i) => {
          el.scrollTo({ left: (el.children[i] as HTMLElement).offsetLeft });
        }, i);
        await expect(trilho).toHaveAttribute("data-atual", String(i));
        await inteiroNaLargura(i);
      }
      // A página em si não rola para o lado.
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(390);
    },
  );
});

test("no computador os projetos ficam em bento, sem setas", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "só no computador");
  await abrirNoTema(page, "sutil");
  const secao = page.locator("#projetos");
  await expect(secao.getByRole("button")).toHaveCount(0);
  const a = (await secao.getByRole("article").nth(1).boundingBox())!;
  const b = (await secao.getByRole("article").nth(2).boundingBox())!;
  expect(a.x).toBeCloseTo(b.x, 0);
});
