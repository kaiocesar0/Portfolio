import { expect, type Page } from "@playwright/test";

export const TEMAS = ["sutil", "lote", "oficina", "multiverso"] as const;
export type Tema = (typeof TEMAS)[number];

/** Abre a página já no universo, como quem volta ao site. */
export async function abrirNoTema(page: Page, tema: Tema) {
  await page
    .context()
    .addCookies([
      { name: "universo", value: tema, url: "http://localhost:3100" },
    ]);
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", tema);
  await page.evaluate(() => document.fonts.ready);
}
