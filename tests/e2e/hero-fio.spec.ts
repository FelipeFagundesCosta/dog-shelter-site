import { test, expect } from "@playwright/test";

test("fio centralizado em 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator(".hero-destinos")).toContainText("Castração");
  const fio = page.locator(".hero-fio-vertical");
  await expect(fio).toBeVisible();
  const chamada = page.locator(".hero-chamada");
  const painel = page.locator(".hero-painel");
  const f = await fio.boundingBox();
  const c = await chamada.boundingBox();
  const p = await painel.boundingBox();
  expect(f).not.toBeNull();
  expect(c).not.toBeNull();
  expect(p).not.toBeNull();
  const dirFio = f!.x + f!.width / 2;
  const distChamada = dirFio - (c!.x + c!.width);
  const distPainel = p!.x - dirFio;
  expect(Math.abs(distChamada - distPainel)).toBeLessThanOrEqual(2);
});

for (const vp of [
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
] as const) {
  test(`fio oculto em ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await page.goto("/");
    await expect(page.locator(".hero-fio-vertical")).not.toBeVisible();
  });
}
