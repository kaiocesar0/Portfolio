import { expect, test } from "@playwright/test";

test("a página inicial abre com o nome", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Kaio/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
});
