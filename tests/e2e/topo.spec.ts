import { expect, test } from "@playwright/test";
import { perfil } from "../../src/content/perfil";
import { TEMAS, abrirNoTema } from "./ajuda";

for (const tema of TEMAS) {
  test.describe(`topo no universo ${tema}`, () => {
    test.beforeEach(async ({ page }) => {
      await abrirNoTema(page, tema);
    });

    test("quem é, o que faz e os princípios, logo de cara", async ({
      page,
    }) => {
      const topo = page.locator("#topo");
      await expect(
        topo.getByRole("heading", { level: 1, name: "Kaio Cabral" }),
      ).toBeVisible();
      await expect(topo).toContainText(
        "a.k.a. o dev da Confraria do Café · código, café e arte",
      );
      await expect(topo).toContainText(
        "Dev Full Stack e Assessor de Tecnologia na Defensoria Pública de Santa Catarina.",
      );
      for (const p of ["São José, SC", "Full Stack", "curso.dev 2026"])
        await expect(topo.getByText(p, { exact: true })).toBeVisible();
      await expect(
        topo.getByRole("list", { name: "Como trabalho" }).getByRole("listitem"),
      ).toHaveText([
        "Spec antes do código",
        "Testo o que construo",
        "Olhar de quem gosta de arte",
        "Do problema à entrega",
      ]);
    });

    test("botões de recomendações e de copiar e-mail", async ({ page }) => {
      const topo = page.locator("#topo");
      await expect(
        topo.getByRole("link", { name: "Ver recomendações" }),
      ).toHaveAttribute("href", "#recomendacoes");
      await expect(
        topo.getByRole("button", { name: "Copiar e-mail" }),
      ).toBeVisible();
    });

    test("retrato com o selo e os quatro números", async ({ page }) => {
      const topo = page.locator("#topo");
      await expect(
        topo.getByRole("img", { name: /Kaio Cabral/ }),
      ).toBeVisible();
      await expect(topo.getByText(perfil.disponibilidade)).toBeVisible();
      const numeros = topo.getByRole("list", { name: "Em números" });
      await expect(numeros.getByRole("link")).toHaveCount(4);
      await expect(
        numeros.getByRole("link", { name: /4\+ anos em tecnologia/ }),
      ).toHaveAttribute("href", "#experiencia");
      await expect(
        numeros.getByRole("link", { name: /5 recomendações/ }),
      ).toHaveAttribute("href", "#recomendacoes");
    });

    test("números ficam em duas colunas, inclusive no celular", async ({
      page,
    }) => {
      const cards = page
        .getByRole("list", { name: "Em números" })
        .getByRole("listitem");
      const [a, b] = await Promise.all([
        cards.nth(0).boundingBox(),
        cards.nth(1).boundingBox(),
      ]);
      expect(Math.abs(a!.y - b!.y)).toBeLessThan(2);
    });

    test("trajetória de 2018 a 2026 com o ponto atual", async ({
      page,
      isMobile,
    }) => {
      if (isMobile) {
        // No celular ela some: as experiências contam a mesma história.
        await expect(
          page.locator('section[aria-label="Trajetória"]'),
        ).toBeHidden();
        return;
      }
      const lista = page
        .getByRole("region", { name: "Trajetória" })
        .getByRole("listitem");
      await expect(lista).toHaveCount(6);
      await expect(lista.first()).toContainText("2018");
      await expect(lista.last()).toContainText("Assessor de Tecnologia");
      await expect(lista.last()).toHaveAttribute("aria-current", "step");
    });
  });
}

test("Sutil: o retrato fica sobre as ondas do calçadão, com o sol", async ({
  page,
}) => {
  await abrirNoTema(page, "sutil");
  const retrato = page.getByTestId("retrato");
  await expect(retrato.locator('[data-decor="ondas"]')).toHaveCount(1);
  await expect(retrato.locator('[data-decor="sol"]')).toHaveCount(1);
});

const ARTE = {
  sutil: "ondas",
  lote: "cafe",
  oficina: "moldura",
  multiverso: "teia",
} as const;

for (const tema of TEMAS)
  test(`${tema}: o retrato tem a arte do universo, e só ela`, async ({
    page,
  }) => {
    await abrirNoTema(page, tema);
    const retrato = page.getByTestId("retrato");
    for (const arte of Object.values(ARTE))
      await expect(retrato.locator(`[data-decor="${arte}"]`)).toHaveCount(
        arte === ARTE[tema] ? 1 : 0,
      );
    // A foto carrega de verdade, e o selo não passa do quadro.
    const foto = retrato.getByRole("img");
    await expect(foto).toHaveCount(1);
    await expect(foto).toHaveAttribute("src", new RegExp(`topo-${tema}`));
    await expect
      .poll(() => foto.evaluate((i: HTMLImageElement) => i.naturalWidth))
      .toBeGreaterThan(0);
    const quadro = (await retrato.boundingBox())!;
    const selo = (await retrato
      .getByText(perfil.disponibilidade)
      .boundingBox())!;
    expect(selo.x).toBeGreaterThan(quadro.x);
    expect(selo.x + selo.width).toBeLessThan(quadro.x + quadro.width);
  });
