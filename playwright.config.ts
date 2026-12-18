import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

const chromium = [
  // Larguras da spec v2: 1440 px e 390 px.
  {
    name: "desktop",
    use: {
      ...devices["Desktop Chrome"],
      viewport: { width: 1440, height: 900 },
    },
  },
  {
    name: "celular",
    use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } },
  },
];

/**
 * Os testes essenciais (marcados com `@iphone`) no WebKit, o motor do Safari.
 * Ficam à parte porque ele precisa de bibliotecas que nem toda máquina tem.
 */
const iphone = [
  { name: "iphone", grep: /@iphone/, use: { ...devices["iPhone 14"] } },
];

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
  },
  projects: process.env.E2E_IPHONE ? iphone : chromium,
  webServer: {
    command: `pnpm build && pnpm start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
