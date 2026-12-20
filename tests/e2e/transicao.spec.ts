import { expect, test, type Page } from "@playwright/test";
import { TEMAS, abrirNoTema, type Tema } from "./ajuda";

const VEM_DE: Record<Tema, Tema> = {
  sutil: "lote",
  lote: "oficina",
  oficina: "multiverso",
  multiverso: "sutil",
};

type Registro = {
  /** Cada fase da cena, e se as animações dela seguram o primeiro e o último quadro. */
  fases: { destino?: string; fase?: string; firmes: boolean; total: number }[];
  /** Fase da cena no instante em que o tema da página mudou. */
  faseNaTroca: string | null;
};

/** Anota as fases da cena de dentro da página: elas passam rápido demais. */
async function observarCena(page: Page) {
  await page.evaluate(() => {
    const registro: Registro = { fases: [], faseNaTroca: null };
    Object.assign(window, { registro });
    const cena = () =>
      document.querySelector<HTMLElement>("body > [data-transicao]");
    let ultima = "";
    new MutationObserver(() => {
      const el = cena();
      const fase = el?.dataset.fase ?? "";
      if (fase === ultima) return;
      ultima = fase;
      if (!el) return;
      // As que se repetem (asas, ondas, roda) não têm último quadro.
      const animacoes = el
        .getAnimations({ subtree: true })
        .filter((a) => a.effect?.getTiming().iterations !== Infinity);
      registro.fases.push({
        destino: el.dataset.transicao,
        fase,
        total: animacoes.length,
        firmes: animacoes.every((a) => a.effect?.getTiming().fill === "both"),
      });
    }).observe(document.body, {
      childList: true,
      subtree: true,
      attributeFilter: ["data-fase"],
    });
    new MutationObserver(() => {
      registro.faseNaTroca = cena()?.dataset.fase ?? "sem cena";
    }).observe(document.documentElement, { attributeFilter: ["data-theme"] });
  });
}

const registroDa = (page: Page) =>
  page.evaluate(() => (window as unknown as { registro: Registro }).registro);

const rolagem = (page: Page) => page.evaluate(() => window.scrollY);

async function trocarPeloBotao(page: Page, tema: Tema) {
  await page.getByRole("button", { name: /^Trocar universo/ }).click();
  await page
    .getByRole("navigation", { name: "Universos" })
    .locator(`a[href="/universo/${tema}"]`)
    .click();
}

test.describe("transição entre universos", () => {
  for (const tema of TEMAS) {
    test(
      `para ${tema}: a cena toca inteira e a página abre no topo`,
      { tag: "@iphone" },
      async ({ page }) => {
        await abrirNoTema(page, VEM_DE[tema]);
        await page.evaluate(() => {
          window.location.hash = "projetos";
        });
        await expect.poll(() => rolagem(page)).toBeGreaterThan(500);
        await observarCena(page);
        await trocarPeloBotao(page, tema);

        await expect(page.locator("html")).toHaveAttribute("data-theme", tema);
        await expect(page.locator("[data-transicao]")).toHaveCount(0);
        expect(await rolagem(page)).toBe(0);
        expect(new URL(page.url()).hash).toBe("");

        const { fases, faseNaTroca } = await registroDa(page);
        expect(fases.map((f) => [f.destino, f.fase])).toEqual([
          [tema, "preparar"],
          [tema, "entrar"],
        ]);
        // O tema só muda depois do gesto inicial, nunca no meio da entrada.
        expect(faseNaTroca).toBe("preparar");
        for (const f of fases) {
          expect(f.total).toBeGreaterThan(0);
          expect(f.firmes).toBe(true);
        }
      },
    );
  }

  test("pelo quadro da seção Universos, o foco sobe junto", async ({
    page,
  }) => {
    await abrirNoTema(page, "sutil");
    await page.locator("#universos a[href='/universo/lote']").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "lote");
    await expect(page.locator("[data-transicao]")).toHaveCount(0);
    expect(await rolagem(page)).toBe(0);
    await expect(page.locator("#topo")).toBeFocused();
  });

  test("com menos movimento, troca direto e vai para o topo", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await abrirNoTema(page, "oficina");
    await page.locator("#projetos").scrollIntoViewIfNeeded();
    expect(await rolagem(page)).toBeGreaterThan(500);
    await observarCena(page);
    await trocarPeloBotao(page, "multiverso");
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      "multiverso",
    );
    await expect.poll(() => rolagem(page)).toBe(0);
    expect((await registroDa(page)).fases).toEqual([]);
  });

  test("um segundo pedido durante a cena não atropela o primeiro", async ({
    page,
  }) => {
    await abrirNoTema(page, "sutil");
    await page.evaluate(() => {
      const quadro = (t: string) =>
        document.querySelector<HTMLElement>(
          `#universos a[href='/universo/${t}']`,
        )!;
      quadro("oficina").click();
      quadro("lote").click();
    });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
    await expect(page.locator("[data-transicao]")).toHaveCount(0);
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
  });

  test("sem a View Transitions API, troca direto e vai para o topo", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Reflect.deleteProperty(Document.prototype, "startViewTransition");
    });
    await abrirNoTema(page, "lote");
    await page.locator("#projetos").scrollIntoViewIfNeeded();
    await observarCena(page);
    await trocarPeloBotao(page, "sutil");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "sutil");
    await expect.poll(() => rolagem(page)).toBe(0);
    expect((await registroDa(page)).fases).toEqual([]);
  });

  test("com a rede lenta, a cena sai e a troca acontece quando a página chega", async ({
    page,
  }) => {
    await abrirNoTema(page, "sutil");
    let liberar = () => {};
    const liberada = new Promise<void>((r) => (liberar = r));
    await page.route("**/*", async (rota) => {
      if (rota.request().headers()["rsc"]) await liberada;
      await rota.continue();
    });
    await page.locator("#projetos").scrollIntoViewIfNeeded();
    await trocarPeloBotao(page, "multiverso");
    await expect(page.locator("[data-transicao]")).toHaveCount(1);
    // A tela segue viva: congelada, o navegador não chamaria estes quadros.
    await page.waitForTimeout(800);
    await page.evaluate(async () => {
      for (let i = 0; i < 5; i++) await new Promise(requestAnimationFrame);
    });
    await expect(page.locator("[data-transicao]")).toHaveAttribute(
      "data-fase",
      "preparar",
    );
    await expect(page.locator("[data-transicao]")).toHaveCount(0, {
      timeout: 8000,
    });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "sutil");
    liberar();
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      "multiverso",
    );
    await expect.poll(() => rolagem(page)).toBe(0);
  });
});

/** Anota, de dentro da página, cada som que começa e a fase da cena. */
async function escutar(page: Page) {
  await page.addInitScript(() => {
    const sons: { segundos: number; fase?: string }[] = [];
    Object.assign(window, { sons });
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      sons.push({
        segundos: this.buffer?.duration ?? 0,
        fase: document.querySelector<HTMLElement>("body > [data-transicao]")
          ?.dataset.fase,
      });
      return start.apply(this, args);
    };
  });
}

const sonsDe = (page: Page) =>
  page.evaluate(
    () =>
      (window as unknown as { sons: { segundos: number; fase?: string }[] })
        .sons,
  );

async function esperarTroca(page: Page, tema: Tema) {
  await expect(page.locator("html")).toHaveAttribute("data-theme", tema);
  await expect(page.locator("[data-transicao]")).toHaveCount(0);
}

test.describe("som das trocas", () => {
  // Café e pássaros são contínuos; teia e portão têm um som por fase.
  const FASES: Record<Tema, string[]> = {
    lote: ["preparar"],
    sutil: ["preparar"],
    oficina: ["preparar", "entrar"],
    multiverso: ["preparar", "entrar"],
  };

  for (const tema of TEMAS) {
    test(`para ${tema}: o som acompanha a cena`, async ({ page }) => {
      await escutar(page);
      await abrirNoTema(page, VEM_DE[tema]);
      await page.getByRole("button", { name: /^Trocar universo/ }).click();
      // Abrir o painel já adianta os sons.
      await page.waitForLoadState("networkidle");
      expect(await sonsDe(page)).toEqual([]);
      await page
        .getByRole("navigation", { name: "Universos" })
        .locator(`a[href="/universo/${tema}"]`)
        .click();
      await esperarTroca(page, tema);
      const sons = await sonsDe(page);
      expect(sons.map((s) => s.fase)).toEqual(FASES[tema]);
      for (const s of sons) expect(s.segundos).toBeGreaterThan(0.5);
    });
  }

  test("dá para desligar, e a escolha fica guardada", async ({ page }) => {
    await escutar(page);
    await abrirNoTema(page, "lote");
    await page.getByRole("button", { name: /^Trocar universo/ }).click();
    await page.getByRole("button", { name: "Som ligado" }).click();
    const desligado = page.getByRole("button", { name: "Som desligado" });
    await expect(desligado).toBeVisible();
    expect((await desligado.boundingBox())!.height).toBeGreaterThanOrEqual(44);

    await page.reload();
    const pedidos: string[] = [];
    page.on("request", (r) => pedidos.push(r.url()));
    await trocarPeloBotao(page, "multiverso");
    await esperarTroca(page, "multiverso");
    expect(await sonsDe(page)).toEqual([]);
    expect(pedidos.filter((u) => u.includes("/sons/"))).toEqual([]);
  });

  test("com menos movimento não há cena nem som", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await escutar(page);
    await abrirNoTema(page, "lote");
    await trocarPeloBotao(page, "oficina");
    await esperarTroca(page, "oficina");
    expect(await sonsDe(page)).toEqual([]);
  });

  test("sem os arquivos de som, a troca acontece igual", async ({ page }) => {
    await page.route("**/sons/**", (rota) => rota.abort());
    const erros: string[] = [];
    page.on("pageerror", (e) => erros.push(e.message));
    await abrirNoTema(page, "lote");
    await trocarPeloBotao(page, "oficina");
    await esperarTroca(page, "oficina");
    expect(erros).toEqual([]);
  });
});
