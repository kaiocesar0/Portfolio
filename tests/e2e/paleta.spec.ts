import { expect, test, type Page } from "@playwright/test";
import { abrirNoTema } from "./ajuda";

const EMAIL = "kcesar0910@gmail.com";

/** Ctrl+K no Linux/Windows, ⌘K no Mac: a paleta aceita os dois. */
async function atalho(page: Page) {
  await page.keyboard.press("ControlOrMeta+k");
}

test.describe("paleta ⌘K", () => {
  test.use({ permissions: ["clipboard-read", "clipboard-write"] });

  test.beforeEach(async ({ page }) => {
    await abrirNoTema(page, "sutil");
  });

  test("abre e fecha por teclado, com o foco preso", async ({ page }) => {
    const paleta = page.getByRole("dialog", { name: "Atalhos" });
    await expect(paleta).toBeHidden();
    await atalho(page);
    await expect(paleta).toBeVisible();
    await expect(paleta.getByRole("combobox")).toBeFocused();
    // Tab não sai do diálogo.
    for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
    expect(
      await paleta.evaluate((d) => d.contains(document.activeElement)),
    ).toBe(true);
    await page.keyboard.press("Escape");
    await expect(paleta).toBeHidden();
    await atalho(page);
    await expect(paleta).toBeVisible();
    await atalho(page);
    await expect(paleta).toBeHidden();
  });

  test("setas navegam, Enter vai para a seção", async ({ page }) => {
    await atalho(page);
    const busca = page.getByRole("combobox");
    const ativa = () =>
      page.evaluate(() => {
        const id = document
          .querySelector('[role="combobox"]')
          ?.getAttribute("aria-activedescendant");
        return id ? document.getElementById(id)?.textContent : null;
      });
    const primeira = await ativa();
    await page.keyboard.press("ArrowDown");
    expect(await ativa()).not.toBe(primeira);
    await page.keyboard.press("ArrowUp");
    expect(await ativa()).toBe(primeira);

    await busca.fill("projetos");
    await expect(page.getByRole("option")).toHaveCount(1);
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog", { name: "Atalhos" })).toBeHidden();
    await expect(page).toHaveURL(/#projetos$/);
    await expect(page.locator("#projetos")).toBeInViewport();
  });

  test("copia o e-mail", async ({ page }) => {
    await atalho(page);
    await page.getByRole("combobox").fill("e-mail");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog").getByRole("status")).toHaveText(
      "E-mail copiado",
    );
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      EMAIL,
    );
  });

  test("troca de universo", async ({ page }) => {
    await atalho(page);
    await page.getByRole("option", { name: "Universo Oficina" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
  });

  test("baixa o currículo em PDF", async ({ page }) => {
    await atalho(page);
    const baixado = page.waitForEvent("download");
    await page.getByRole("option", { name: /Baixar currículo/ }).click();
    expect((await baixado).suggestedFilename()).toBe(
      "curriculo-kaio-cabral.pdf",
    );
  });

  test("o botão do dock abre a paleta", async ({ page, isMobile }) => {
    test.skip(isMobile, "no celular o botão some");
    await page.getByRole("button", { name: /Abrir atalhos/ }).click();
    await expect(page.getByRole("dialog", { name: "Atalhos" })).toBeVisible();
  });
});

test.describe("copiar e-mail no contato do Sutil", () => {
  test.use({ permissions: ["clipboard-read", "clipboard-write"] });

  test("copia", async ({ page }) => {
    await abrirNoTema(page, "sutil");
    await page
      .locator("#contato")
      .getByRole("button", { name: /Copiar e-mail/ })
      .click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      EMAIL,
    );
  });
});
