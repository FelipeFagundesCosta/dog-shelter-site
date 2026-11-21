import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const VETOR =
  "00020126390014br.gov.bcb.pix0117teste@example.com5204000053039865802BR5911CAO QUIXOTE6009SAO PAULO63040813";

test("pix vetor e svg", async ({ page }) => {
  const errosCsp: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      const t = msg.text();
      if (t.includes("Content Security Policy")) errosCsp.push(t);
    }
  });

  await page.goto("/doar");
  await expect(page.locator("#payload-pix")).toBeVisible();
  await expect(page.locator("#payload-pix")).toHaveValue(VETOR);
  expect(VETOR).not.toMatch(/54\d{2}/);

  const img = page.getByRole("img", { name: "QR Code PIX da doação" });
  await expect(img).toBeVisible();
  const src = await img.getAttribute("src");
  expect(src?.startsWith("/doar/qr")).toBe(true);
  expect(src?.startsWith("data:")).toBe(false);
  const naturalWidth = await img.evaluate(
    (el) => (el as HTMLImageElement).naturalWidth,
  );
  expect(naturalWidth).toBeGreaterThan(0);

  const scriptsSemSrc = page.locator("script:not([src])");
  const count = await scriptsSemSrc.count();
  for (let i = 0; i < count; i++) {
    const texto = await scriptsSemSrc.nth(i).textContent();
    expect(texto ?? "").not.toContain("clipboard");
  }

  const modulos = page.locator('script[type="module"][src]');
  const nMod = await modulos.count();
  let achouAstro = false;
  for (let i = 0; i < nMod; i++) {
    const s = await modulos.nth(i).getAttribute("src");
    if (s?.includes("/_astro/")) achouAstro = true;
  }
  expect(achouAstro).toBe(true);

  const resp = await page.request.get("/doar");
  const csp = resp.headers()["content-security-policy"] ?? "";
  expect(csp).not.toContain("unsafe-inline");
  expect(csp).not.toContain("data:");

  expect(errosCsp).toEqual([]);
});

test("fontes same-origin", async ({ page }) => {
  const errosCsp: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      const t = msg.text();
      if (t.includes("Content Security Policy")) errosCsp.push(t);
    }
  });

  await page.goto("/");
  const fontes = await page.evaluate(async () => {
    await document.fonts.ready;
    return (
      document.fonts.check('16px "Lilita One"') &&
      document.fonts.check("16px Alegreya") &&
      document.fonts.check("16px Nunito")
    );
  });
  expect(fontes).toBe(true);
  expect(errosCsp).toEqual([]);
});

test("css sem data font após build", () => {
  const dist = path.resolve(import.meta.dirname, "../../dist/_astro");
  const arquivos = fs.existsSync(dist) ? fs.readdirSync(dist) : [];
  const css = arquivos.filter((f) => f.endsWith(".css"));
  expect(css.length).toBeGreaterThan(0);
  for (const f of css) {
    const conteudo = fs.readFileSync(path.join(dist, f), "utf8");
    expect(conteudo).not.toContain("data:font");
  }
});
