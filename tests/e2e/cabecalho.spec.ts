import { test, expect } from "@playwright/test";

test("vão entre marca e A estante em 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const marca = page.locator(".marca");
  const estante = page.getByRole("link", { name: "A estante", exact: true });
  const m = await marca.boundingBox();
  const e = await estante.boundingBox();
  expect(m).not.toBeNull();
  expect(e).not.toBeNull();
  const vao = e!.x - (m!.x + m!.width);
  expect(vao).toBeGreaterThanOrEqual(48);
  expect(vao).toBeLessThanOrEqual(72);
  const contato = page.getByRole("link", { name: "Contato", exact: true });
  const cta = page.getByRole("link", { name: "Quero doar livros" });
  const c = await contato.boundingBox();
  const t = await cta.boundingBox();
  expect(c).not.toBeNull();
  expect(t).not.toBeNull();
  expect(t!.x).toBeGreaterThan(c!.x);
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
