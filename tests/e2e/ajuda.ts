import { expect, type Locator, type Page } from "@playwright/test";

export const TEMAS = ["sutil", "lote", "oficina", "multiverso"] as const;
export type Tema = (typeof TEMAS)[number];

/**
 * Abre a página já no universo, como quem volta ao site (o aviso da
 * primeira visita já foi visto).
 */
export async function abrirNoTema(page: Page, tema: Tema) {
  await page.addInitScript(() =>
    localStorage.setItem("universos-aviso-visto", "1"),
  );
  await page
    .context()
    .addCookies([
      { name: "universo", value: tema, url: "http://localhost:3100" },
    ]);
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", tema);
  await page.evaluate(() => document.fonts.ready);
  await esperarAnimacoes(page);
}

/**
 * Espera as animações de entrada (as finitas) terminarem. A barrinha dos
 * carrosséis fica de fora: ela espera a seção aparecer na tela.
 */
export async function esperarAnimacoes(page: Page) {
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter(
          (a) =>
            a.effect?.getTiming().iterations !== Infinity &&
            (a as CSSAnimation).animationName !== "barra",
        )
        .map((a) => a.finished.catch(() => undefined)),
    ),
  );
}

/** Toca com o dedo no celular e clica com o mouse no computador. */
export function acionar(alvo: Locator, celular: boolean) {
  return celular ? alvo.tap() : alvo.click();
}
