import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { TEMAS, abrirNoTema } from "./ajuda";

const COR_DO_C = {
  sutil: "rgb(15, 95, 115)",
  lote: "rgb(125, 26, 19)",
  oficina: "rgb(212, 162, 76)",
  multiverso: "rgb(232, 56, 79)",
} as const;

for (const tema of TEMAS) {
  test.describe(`marca no universo ${tema}`, () => {
    test("favicon, apple-touch e manifest são os do universo", async ({
      page,
    }) => {
      await abrirNoTema(page, tema);
      const pasta = `/marca/icones/${tema}`;
      await expect(
        page.locator('link[rel="icon"][type="image/svg+xml"]'),
      ).toHaveAttribute("href", `${pasta}/favicon.svg`);
      await expect(
        page.locator('link[rel="apple-touch-icon"]'),
      ).toHaveAttribute("href", `${pasta}/apple-touch-icon.png`);

      const manifest = await (
        await page.request.get("/manifest.webmanifest")
      ).json();
      expect(manifest.icons.length).toBeGreaterThan(0);
      for (const icone of manifest.icons) {
        expect(icone.src).toMatch(new RegExp(`^${pasta}/`));
        expect((await page.request.get(icone.src)).status()).toBe(200);
      }
    });

    test("/favicon.ico é o arquivo do kit do universo", async ({ page }) => {
      await abrirNoTema(page, tema);
      const res = await page.request.get("/favicon.ico");
      expect(res.status()).toBe(200);
      const kit = readFileSync(
        join(process.cwd(), "public/marca/icones", tema, "favicon.ico"),
      );
      expect(Buffer.from(await res.body()).equals(kit)).toBe(true);
    });

    test("o C do logo usa a cor do universo", async ({ page }) => {
      await abrirNoTema(page, tema);
      const c = page.locator('svg path[fill="var(--kc-c)"]').first();
      await expect(c).toHaveCSS("fill", COR_DO_C[tema]);
    });
  });
}
