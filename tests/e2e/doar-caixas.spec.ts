import { test, expect } from "@playwright/test";

async function medirPar(
  page: import("@playwright/test").Page,
  width: number,
  height: number,
  rota: string,
) {
  await page.setViewportSize({ width, height });
  await page.goto(rota);
  const filhos = page.locator(".par-caixas > *");
  await expect(filhos).toHaveCount(2);
  const a = await filhos.nth(0).boundingBox();
  const b = await filhos.nth(1).boundingBox();
  expect(a).not.toBeNull();
  expect(b).not.toBeNull();
  return { a: a!, b: b! };
}

for (const rota of ["/", "/doar-livros"] as const) {
  test(`caixas alinhadas em ${rota} 1440`, async ({ page }) => {
    const { a, b } = await medirPar(page, 1440, 900, rota);
    expect(Math.abs(a.width - b.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(a.height - b.height)).toBeLessThanOrEqual(1);
    expect(Math.abs(a.y - b.y)).toBeLessThanOrEqual(1);
  });

  test(`caixas alinhadas em ${rota} 768`, async ({ page }) => {
    const { a, b } = await medirPar(page, 768, 1024, rota);
    expect(Math.abs(a.width - b.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(a.height - b.height)).toBeLessThanOrEqual(1);
    expect(Math.abs(a.y - b.y)).toBeLessThanOrEqual(1);
  });

  test(`caixas empilhadas em ${rota} 390`, async ({ page }) => {
    const { a, b } = await medirPar(page, 390, 844, rota);
    expect(Math.abs(a.x - b.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(a.width - b.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(a.y - b.y)).toBeGreaterThan(1);
  });
}
