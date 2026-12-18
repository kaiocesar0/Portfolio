import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { TEMAS, abrirNoTema } from "./ajuda";

const EMAIL = "kcesar0910@gmail.com";

for (const tema of TEMAS) {
  test.describe(`casca no universo ${tema}`, () => {
    test.beforeEach(async ({ page }) => {
      await abrirNoTema(page, tema);
    });

    test("dock com KC, seções e contato", async ({ page }) => {
      const dock = page.getByRole("navigation", { name: "Seções" });
      await expect(dock).toBeVisible();
      await expect(dock.getByRole("link", { name: "Início" })).toHaveAttribute(
        "href",
        "#topo",
      );
      for (const [nome, href] of [
        ["Experiência", "#experiencia"],
        ["Projetos", "#projetos"],
        ["Recomendações", "#recomendacoes"],
        ["Certificados", "#certificados"],
        ["Contato", "#contato"],
      ]) {
        await expect(
          dock.getByRole("link", { name: nome, exact: true }),
        ).toHaveAttribute("href", href!);
      }
      // O dock cabe na tela.
      const caixa = await dock.boundingBox();
      const largura = page.viewportSize()!.width;
      expect(caixa!.x).toBeGreaterThanOrEqual(0);
      expect(caixa!.x + caixa!.width).toBeLessThanOrEqual(largura);
    });

    test("relógio de São José no desktop, escondido no celular", async ({
      page,
      isMobile,
    }) => {
      const relogio = page.getByTestId("relogio");
      if (isMobile) {
        await expect(relogio).toBeHidden();
      } else {
        await expect(relogio).toHaveText(/^\d{2}:\d{2} · São José$/);
      }
    });

    test("tem contato e rodapé", async ({ page }) => {
      await expect(page.locator("#contato")).toHaveCount(1);
      if (tema === "sutil") {
        await expect(
          page.getByRole("heading", { name: "Bora tomar um café?" }),
        ).toBeVisible();
        await expect(
          page.locator("#contato").getByRole("link", { name: EMAIL }),
        ).toHaveAttribute("href", `mailto:${EMAIL}`);
      } else {
        await expect(page.locator("footer#contato")).toHaveCount(1);
      }
      const rodape = page.getByRole("contentinfo");
      await expect(rodape).toContainText(
        "© 2026 Kaio Cabral · feito com café em São José, SC",
      );
      for (const rede of ["LinkedIn", "GitHub"]) {
        await expect(
          rodape.getByRole("link", { name: new RegExp(`^${rede}`) }),
        ).toHaveAttribute("target", "_blank");
      }
    });

    test("nenhum telefone na página", async ({ page }) => {
      await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
    });

    test("nada passa da largura da tela", async ({ page }) => {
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
      expect(
        serias.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" ")}`),
      ).toEqual([]);
    });
  });
}

test.describe("trocar universo", () => {
  test("botão com os avatares; no celular, só o atual", async ({
    page,
    isMobile,
  }) => {
    await abrirNoTema(page, "lote");
    const botao = page.getByRole("button", {
      name: "Trocar universo. Atual: Lote de café",
    });
    await expect(botao).toBeVisible();
    await expect(
      botao.locator("[data-avatar]").filter({ visible: true }),
    ).toHaveCount(isMobile ? 1 : 4);
    await expect(botao.locator('[data-avatar="lote"]')).toHaveAttribute(
      "data-atual",
      "true",
    );
  });

  test("abre o painel, Esc fecha e devolve o foco", async ({
    page,
    isMobile,
  }) => {
    await abrirNoTema(page, "sutil");
    const botao = page.getByRole("button", { name: /^Trocar universo/ });
    await botao.click();
    const painel = page.getByRole("navigation", { name: "Universos" });
    await expect(painel).toBeVisible();
    // No celular o atual já é o próprio botão: a lista traz os outros três.
    await expect(painel.getByRole("link")).toHaveCount(isMobile ? 3 : 4);
    await expect(painel.locator("a:focus")).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(painel).toBeHidden();
    await expect(botao).toBeFocused();
  });

  test("a troca vale na hora e é lembrada depois de recarregar", async ({
    page,
  }) => {
    await abrirNoTema(page, "sutil");
    await page.getByRole("button", { name: /^Trocar universo/ }).click();
    await page
      .getByRole("navigation", { name: "Universos" })
      .getByRole("link", { name: /Oficina/ })
      .click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
  });

  test("depois do link /?universo=, a troca pelo botão não é desfeita", async ({
    page,
  }) => {
    await page.goto("/?universo=lote");
    await expect(page).toHaveURL(/\/$/);
    await page.getByRole("button", { name: /^Trocar universo/ }).click();
    await page
      .getByRole("navigation", { name: "Universos" })
      .getByRole("link", { name: /Multiverso/ })
      .click();
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      "multiverso",
    );
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      "multiverso",
    );
  });

  for (const tema of TEMAS) {
    test(`no celular não cobre os botões do topo (${tema})`, async ({
      page,
      isMobile,
    }) => {
      test.skip(!isMobile, "só no celular");
      await abrirNoTema(page, tema);
      const botao = page.getByRole("button", { name: /^Trocar universo/ });
      const fixo = (await botao.boundingBox())!;
      expect(fixo.width).toBeLessThanOrEqual(48);
      // O ícone preenche o círculo, sem faixa em volta.
      const icone = botao.locator("[data-avatar]").filter({ visible: true });
      expect((await icone.boundingBox())!.width).toBeGreaterThan(fixo.width);
      const topo = page.locator("#topo");
      for (const acao of [
        topo.getByRole("link", { name: "Ver recomendações" }),
        topo.getByRole("button", { name: /Copiar e-mail/ }),
      ]) {
        const caixa = (await acao.boundingBox())!;
        expect(caixa.x + caixa.width).toBeLessThanOrEqual(fixo.x);
      }
    });
  }

  test("aviso da primeira visita aparece uma vez só", async ({ page }) => {
    await page.goto("/");
    const aviso = page.getByText("Este portfólio tem 4 universos");
    await expect(aviso).toBeVisible();
    await page.reload();
    await page.waitForTimeout(1500);
    await expect(aviso).toBeHidden();
  });
});

test.describe("sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("troca de universo pelo link comum", async ({ page }) => {
    await page.goto("/universo/oficina");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
  });
});

test.describe("copiar e-mail", () => {
  test.use({ permissions: ["clipboard-read", "clipboard-write"] });

  test("o botão do rodapé copia e confirma", async ({ page }) => {
    await abrirNoTema(page, "oficina");
    await page
      .getByRole("contentinfo")
      .getByRole("button", { name: /Copiar e-mail/ })
      .click();
    await expect(
      page.getByRole("status").filter({ hasText: "copiado" }),
    ).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      EMAIL,
    );
  });
});
