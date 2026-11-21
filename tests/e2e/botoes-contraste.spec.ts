import { test, expect } from "@playwright/test";

const branco = "rgb(255, 255, 255)";
const marinho = "rgb(15, 42, 72)";

const viewports = [
  { width: 1440, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
] as const;

for (const vp of viewports) {
  test(`botões legíveis em / @ ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await page.goto("/");
    const prim = page.locator("main a.btn-prim").first();
    await expect(prim).toBeVisible();
    expect(await prim.evaluate((el) => getComputedStyle(el).color)).toBe(
      branco,
    );
    await prim.hover();
    expect(await prim.evaluate((el) => getComputedStyle(el).color)).toBe(
      branco,
    );
    await prim.focus();
    expect(await prim.evaluate((el) => getComputedStyle(el).color)).toBe(
      branco,
    );

    const marinhoBtn = page.locator("main a.btn-marinho").first();
    await expect(marinhoBtn).toBeVisible();
    expect(await marinhoBtn.evaluate((el) => getComputedStyle(el).color)).toBe(
      branco,
    );
    await marinhoBtn.hover();
    expect(await marinhoBtn.evaluate((el) => getComputedStyle(el).color)).toBe(
      branco,
    );
    await marinhoBtn.focus();
    expect(await marinhoBtn.evaluate((el) => getComputedStyle(el).color)).toBe(
      branco,
    );

    const fantasma = page.locator("main a.btn-fantasma", {
      hasText: "Como doar",
    });
    await expect(fantasma).toBeVisible();
    expect(await fantasma.evaluate((el) => getComputedStyle(el).color)).toBe(
      marinho,
    );
  });

  test(`botões legíveis em /catalogo @ ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await page.goto("/catalogo");
    const prim = page.locator("main a.btn-prim, main button.btn-prim").first();
    if ((await prim.count()) > 0) {
      await expect(prim).toBeVisible();
      expect(await prim.evaluate((el) => getComputedStyle(el).color)).toBe(
        branco,
      );
      await prim.hover();
      expect(await prim.evaluate((el) => getComputedStyle(el).color)).toBe(
        branco,
      );
      await prim.focus();
      expect(await prim.evaluate((el) => getComputedStyle(el).color)).toBe(
        branco,
      );
    }
    const marinhoBtn = page.locator("main a.btn-marinho").first();
    await expect(marinhoBtn).toBeVisible();
    expect(await marinhoBtn.evaluate((el) => getComputedStyle(el).color)).toBe(
      branco,
    );
    await marinhoBtn.hover();
    expect(await marinhoBtn.evaluate((el) => getComputedStyle(el).color)).toBe(
      branco,
    );
    await marinhoBtn.focus();
    expect(await marinhoBtn.evaluate((el) => getComputedStyle(el).color)).toBe(
      branco,
    );
  });
}
