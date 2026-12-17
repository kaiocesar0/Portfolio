import { expect, test } from "@playwright/test";

const TEMAS = ["sutil", "lote", "oficina", "multiverso"] as const;

test.describe("prévia e SEO", () => {
  test("sem cookie, a prévia é a do Sutil", async ({ request }) => {
    const html = await (await request.get("/")).text();
    expect(html).toContain('property="og:image"');
    expect(html).toMatch(/og:image" content="[^"]*\/opengraph-image\/sutil"/);
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
    expect(html).toContain('"@type":"Person"');
    expect(html).not.toMatch(/"telephone"/);
  });

  for (const tema of TEMAS) {
    test(`/?universo=${tema} abre no tema e usa a prévia dele`, async ({
      request,
    }) => {
      const res = await request.get(`/?universo=${tema}`);
      const html = await res.text();
      expect(html).toContain(`data-theme="${tema}"`);
      expect(html).toMatch(
        new RegExp(`og:image" content="[^"]*/opengraph-image/${tema}"`),
      );
      const img = await request.get(`/opengraph-image/${tema}`);
      expect(img.status()).toBe(200);
      expect(img.headers()["content-type"]).toBe("image/png");
    });
  }

  test("depois do link, a troca pelo botão não é desfeita", async ({
    page,
  }) => {
    await page.goto("/?universo=lote");
    await expect(page).toHaveURL(/\/$/);
    await page.getByRole("button", { name: /Trocar universo/ }).click();
    await page
      .getByRole("navigation", { name: "Universos" })
      .getByRole("link", { name: /Oficina/ })
      .click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "oficina");
  });

  test("robots.txt e sitemap.xml", async ({ request }) => {
    expect(await (await request.get("/robots.txt")).text()).toContain(
      "Sitemap:",
    );
    expect(await (await request.get("/sitemap.xml")).text()).toContain(
      "<urlset",
    );
  });
});
