import { test, expect } from "@playwright/test";

const tituloLongo =
  "Um título comprido de propósito para alinhar a fileira (exemplo)";

test("fios alinhados e título longo visível em 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(
    page.locator("main .titulo-livro a", { hasText: tituloLongo }),
  ).toBeVisible();
  const fios = page.locator(".grade-livros.home-quatro .fio-card");
  const n = await fios.count();
  expect(n).toBeGreaterThanOrEqual(2);
  const tops: number[] = [];
  for (let i = 0; i < n; i++) {
    const box = await fios.nth(i).boundingBox();
    if (box) tops.push(box.y);
  }
  const min = Math.min(...tops);
  const max = Math.max(...tops);
  expect(max - min).toBeLessThanOrEqual(1);
});

test("dois primeiros cartões alinhados em 768", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/");
  const fios = page.locator(".grade-livros.home-quatro .fio-card").first();
  const segundo = page.locator(".grade-livros.home-quatro .fio-card").nth(1);
  const a = await fios.boundingBox();
  const b = await segundo.boundingBox();
  expect(a).not.toBeNull();
  expect(b).not.toBeNull();
  expect(Math.abs(a!.y - b!.y)).toBeLessThanOrEqual(1);
});

test("cartão em linha e título visível em 390", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const card = page.locator(".grade-livros .livro-card").first();
  const flexDir = await card.evaluate(
    (el) => getComputedStyle(el).flexDirection,
  );
  expect(flexDir).toBe("row");
  await expect(
    page.locator("main .titulo-livro a", { hasText: tituloLongo }),
  ).toBeVisible();
});
