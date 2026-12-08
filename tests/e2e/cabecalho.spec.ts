import { test, expect } from "@playwright/test";

test("menu centralizado e CTA na faixa em 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const menu = page.locator("#menu-principal");
  const menuBox = await menu.boundingBox();
  expect(menuBox).not.toBeNull();
  const centroMenu = menuBox!.x + menuBox!.width / 2;
  const centroVp = 1440 / 2;
  expect(Math.abs(centroMenu - centroVp)).toBeLessThanOrEqual(24);

  const contato = page.getByRole("link", { name: "Contato", exact: true });
  const cta = page.locator(".btn-faixa-livros");
  const c = await contato.boundingBox();
  const t = await cta.boundingBox();
  expect(c).not.toBeNull();
  expect(t).not.toBeNull();
  expect(t!.y).toBeLessThan(c!.y);
});

test("menu mobile em 390", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const botao = page.locator('[aria-controls="menu-principal"]');
  await expect(botao).toBeVisible();
  await expect(botao).toHaveAttribute("aria-expanded", "false");
  await botao.click();
  await expect(botao).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
  const header = page.locator("header");
  const h = await header.boundingBox();
  expect(h).not.toBeNull();
  expect(h!.height).toBeLessThanOrEqual(140);
});
