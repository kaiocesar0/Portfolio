import { expect, test, type Page } from "@playwright/test";
import { TEMAS, abrirNoTema, acionar } from "./ajuda";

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
      // Um avatar e uma foto na citação para cada uma, todas carregadas.
      await secao.scrollIntoViewIfNeeded();
      await expect(secao.locator("img")).toHaveCount(10);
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

  test(
    "os avatares trocam a recomendação",
    { tag: "@iphone" },
    async ({ page, isMobile }) => {
      const secao = page.locator("#recomendacoes");
      const dp = secao.getByRole("button", {
        name: "Ver recomendação 1 de Defensoria Pública de SC",
      });
      const fl = secao.getByRole("button", {
        name: "Ver recomendação 1 de Fivelabs",
      });
      await expect(dp).toHaveAttribute("aria-pressed", "true");
      // O anel em volta da foto é um círculo, não uma oval.
      const anel = (await dp.boundingBox())!;
      expect(Math.abs(anel.width - anel.height)).toBeLessThan(1);

      // O mouse vira mãozinha: dá para ver que a foto é clicável.
      await expect(fl).toHaveCSS("cursor", "pointer");
      await acionar(fl, isMobile);
      await expect(fl).toHaveAttribute("aria-pressed", "true");
      await expect(dp).toHaveAttribute("aria-pressed", "false");
      await expect(secao.getByRole("figure")).toContainText("Thales Salazar");
      // Sem setas nem pausa: só os cinco avatares.
      await expect(secao.getByRole("button")).toHaveCount(5);
    },
  );
});

/** Qual item o carrossel mostra, a partir de 0. */
function itemAtual(page: Page, id: "#recomendacoes" | "#projetos") {
  const secao = page.locator(id);
  return id === "#projetos"
    ? secao.getByTestId("trilho").getAttribute("data-atual").then(Number)
    : secao
        .getByRole("button")
        .evaluateAll((bs) =>
          bs.findIndex((b) => b.getAttribute("aria-pressed") === "true"),
        );
}

test.describe("troca automática", () => {
  for (const [nome, id, total] of [
    ["recomendações", "#recomendacoes", 5],
    ["projetos", "#projetos", 3],
  ] as const) {
    test(
      `${nome}: quando a barrinha acaba, passa para o próximo`,
      { tag: "@iphone" },
      async ({ page, isMobile }) => {
        test.skip(
          id === "#projetos" && !isMobile,
          "no computador os três projetos já aparecem juntos",
        );
        await abrirNoTema(page, "sutil");
        const barra = page.locator(id).getByTestId("barra");
        const estado = () =>
          barra.evaluate((el) => el.getAnimations()[0]?.playState);

        // Fora da tela, o tempo não corre.
        expect(await estado()).toBe("paused");
        await barra.evaluate((el) => el.scrollIntoView({ block: "center" }));
        await expect.poll(estado).toBe("running");

        // Ao acabar, passa para o próximo e recomeça; do último, volta ao 1º.
        for (let i = 1; i <= total; i++) {
          await barra.evaluate((el) => el.getAnimations()[0]!.finish());
          await expect.poll(() => itemAtual(page, id)).toBe(i % total);
          await expect.poll(estado).toBe("running");
        }
      },
    );
  }

  test("o foco do teclado num avatar para o tempo", async ({ page }) => {
    await abrirNoTema(page, "sutil");
    const secao = page.locator("#recomendacoes");
    const barra = secao.getByTestId("barra");
    const estado = () =>
      barra.evaluate((el) => el.getAnimations()[0]?.playState);
    await barra.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect.poll(estado).toBe("running");
    await secao.getByRole("link", { name: /Ver todas/ }).focus();
    await page.keyboard.press("Tab");
    await expect(secao.getByRole("button").first()).toBeFocused();
    await expect.poll(estado).toBe("paused");
  });

  test(
    "os projetos trocam sozinhos, sem ninguém tocar",
    { tag: "@iphone" },
    async ({ page, isMobile }) => {
      test.skip(!isMobile, "só no celular");
      await abrirNoTema(page, "sutil");
      const atual = () => itemAtual(page, "#projetos");
      await page
        .locator("#projetos")
        .getByTestId("barra")
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
      expect(await atual()).toBe(0);
      await expect.poll(atual, { timeout: 12_000 }).toBe(1);
    },
  );

  test("a altura da seção não muda de uma recomendação para outra", async ({
    page,
  }) => {
    await abrirNoTema(page, "sutil");
    const secao = page.locator("#recomendacoes");
    const altura = async () => (await secao.boundingBox())!.height;
    const antes = await altura();
    for (const avatar of await secao.getByRole("button").all()) {
      await avatar.click();
      await expect(avatar).toHaveAttribute("aria-pressed", "true");
      await expect(secao.getByRole("blockquote")).toHaveCount(1);
      expect(await altura()).toBeCloseTo(antes, 0);
    }
  });

  test("com menos movimento, nada troca sozinho", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await abrirNoTema(page, "sutil");
    const secao = page.locator("#recomendacoes");
    await secao.scrollIntoViewIfNeeded();
    await expect(secao.getByTestId("barra")).toBeHidden();
    expect(
      await secao
        .getByTestId("barra")
        .evaluate((el) => el.getAnimations().length),
    ).toBe(0);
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
