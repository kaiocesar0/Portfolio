import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { TEMAS, abrirNoTema, acionar } from "./ajuda";

const EMAIL = "kcesar0910@gmail.com";

for (const tema of TEMAS) {
  test.describe(`casca no universo ${tema}`, () => {
    test.beforeEach(async ({ page }) => {
      await abrirNoTema(page, tema);
    });

    test(
      "dock com KC, seções e contato",
      { tag: "@iphone" },
      async ({ page }) => {
        const dock = page.getByRole("navigation", { name: "Seções" });
        await expect(dock).toBeVisible();
        await expect(
          dock.getByRole("link", { name: "Início" }),
        ).toHaveAttribute("href", "#topo");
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
      },
    );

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

    test(
      "nada passa da largura da tela",
      { tag: "@iphone" },
      async ({ page }) => {
        const sobra = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect(sobra).toBeLessThanOrEqual(0);
      },
    );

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
  test("o botão mostra só o universo atual", async ({ page }) => {
    await abrirNoTema(page, "lote");
    const botao = page.getByRole("button", {
      name: "Trocar universo. Atual: Lote de café",
    });
    await expect(botao).toBeVisible();
    const icone = botao.locator("[data-avatar]");
    await expect(icone).toHaveCount(1);
    await expect(icone).toHaveAttribute("data-avatar", "lote");
    // O ícone preenche o círculo, sem faixa em volta.
    const circulo = (await botao.boundingBox())!;
    expect(circulo.width).toBe(48);
    expect(circulo.height).toBe(48);
    expect((await icone.boundingBox())!.width).toBeGreaterThan(circulo.width);
    // O C é concêntrico com o círculo: a folga à esquerda é igual à de cima.
    const folga = await icone.evaluate((svg) => {
      const disco = svg.querySelector("circle")!.getBoundingClientRect();
      const c = svg.querySelector("path")!.getBoundingClientRect();
      return { esquerda: c.left - disco.left, cima: c.top - disco.top };
    });
    expect(Math.abs(folga.esquerda - folga.cima)).toBeLessThan(0.1);
  });

  test(
    "abre os outros três, Esc fecha e devolve o foco",
    { tag: "@iphone" },
    async ({ page }) => {
      await abrirNoTema(page, "sutil");
      const botao = page.getByRole("button", { name: /^Trocar universo/ });
      await botao.click();
      const painel = page.getByRole("navigation", { name: "Universos" });
      await expect(painel).toBeVisible();
      await expect(painel.getByRole("link")).toHaveText([
        "Lote de café",
        "Oficina",
        "Multiverso",
      ]);
      await expect(painel.locator("a:focus")).toHaveCount(1);
      await page.keyboard.press("Escape");
      await expect(painel).toBeHidden();
      await expect(botao).toBeFocused();
    },
  );

  test(
    "a troca vale na hora e é lembrada depois de recarregar",
    { tag: "@iphone" },
    async ({ page, isMobile }) => {
      await abrirNoTema(page, "sutil");
      await acionar(
        page.getByRole("button", { name: /^Trocar universo/ }),
        isMobile,
      );
      await acionar(
        page
          .getByRole("navigation", { name: "Universos" })
          .getByRole("link", { name: /Oficina/ }),
        isMobile,
      );
      await expect(page.locator("html")).toHaveAttribute(
        "data-theme",
        "oficina",
      );
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute(
        "data-theme",
        "oficina",
      );
    },
  );

  test(
    "no iPhone, tocar num universo troca mesmo sem o link ganhar foco",
    { tag: "@iphone" },
    async ({ page }) => {
      await abrirNoTema(page, "sutil");
      const botao = page.getByRole("button", { name: /^Trocar universo/ });
      await botao.click();
      const painel = page.getByRole("navigation", { name: "Universos" });
      await expect(painel.locator("a:focus")).toHaveCount(1);
      // O Safari do iOS não dá foco ao link tocado: o foco só se perde, antes
      // do clique. A lista precisa continuar aberta para o clique valer.
      await page.evaluate(() => (document.activeElement as HTMLElement).blur());
      await expect(painel).toBeVisible();
      await painel
        .getByRole("link", { name: /Multiverso/ })
        .click({ timeout: 5000 });
      await expect(page.locator("html")).toHaveAttribute(
        "data-theme",
        "multiverso",
      );
    },
  );

  test(
    "depois do link /?universo=, a troca pelo botão não é desfeita",
    { tag: "@iphone" },
    async ({ page }) => {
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
    },
  );

  for (const tema of TEMAS) {
    test(
      `no celular não cobre os botões do topo (${tema})`,
      { tag: "@iphone" },
      async ({ page, isMobile }) => {
        test.skip(!isMobile, "só no celular");
        await abrirNoTema(page, tema);
        const botao = page.getByRole("button", { name: /^Trocar universo/ });
        const fixo = (await botao.boundingBox())!;
        const topo = page.locator("#topo");
        for (const acao of [
          topo.getByRole("link", { name: "Ver recomendações" }),
          topo.getByRole("button", { name: /Copiar e-mail/ }),
        ]) {
          const caixa = (await acao.boundingBox())!;
          expect(caixa.x + caixa.width).toBeLessThanOrEqual(fixo.x);
        }
      },
    );
  }

  for (const tema of TEMAS) {
    test(`o emblema tem o efeito do universo (${tema})`, async ({ page }) => {
      await abrirNoTema(page, tema);
      const botao = page.getByRole("button", { name: /^Trocar universo/ });
      const efeito = page.locator("[data-efeito]");
      const animacoes = () =>
        botao
          .locator("..")
          .evaluate((el) => el.getAnimations({ subtree: true }).length);
      await expect(efeito).toHaveAttribute("data-efeito", tema);
      expect(await animacoes()).toBeGreaterThan(0);

      // Com a lista aberta ele já cumpriu o papel: para.
      await botao.click();
      await expect(efeito).toHaveCount(0);
      await page.keyboard.press("Escape");
      await expect(efeito).toHaveCount(1);

      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect.poll(animacoes).toBe(0);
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
