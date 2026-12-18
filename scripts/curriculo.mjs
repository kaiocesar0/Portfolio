// Gera public/curriculo-kaio-cabral.pdf a partir de scripts/curriculo.html.
// Uso: pnpm curriculo (precisa de internet, para as fontes).
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const raiz = new URL("../", import.meta.url);
const ler = (caminho) => readFile(new URL(caminho, raiz), "utf8");

const logo = await ler("public/marca/svg/kc-sutil.svg");
const html = (await ler("scripts/curriculo.html")).replace(
  "<!-- logo -->",
  logo.replace("<svg ", '<svg aria-hidden="true" '),
);

const navegador = await chromium.launch();
try {
  const pagina = await navegador.newPage();
  await pagina.setContent(html, { waitUntil: "networkidle" });
  await pagina.evaluate(() => document.fonts.ready);
  const faltam = await pagina.evaluate(() =>
    ["400 12px Figtree", "700 12px Unbounded"].filter(
      (f) => !document.fonts.check(f) || document.fonts.size === 0,
    ),
  );
  if (faltam.length) throw new Error(`Fontes não carregaram: ${faltam}`);

  const pdf = await pagina.pdf({
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
  const paginas = pdf.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g);
  if (paginas?.length !== 1)
    throw new Error(`O currículo tem ${paginas?.length} páginas; deve ter 1.`);
  await writeFile(new URL("public/curriculo-kaio-cabral.pdf", raiz), pdf);
  if (process.argv[2]) {
    await pagina.setViewportSize({ width: 794, height: 1123 });
    await pagina.emulateMedia({ media: "print" });
    await pagina.screenshot({ path: process.argv[2] });
  }
} finally {
  await navegador.close();
}
