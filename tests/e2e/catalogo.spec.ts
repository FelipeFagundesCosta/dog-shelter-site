import { test, expect } from "@playwright/test";

test("busca sem acento", async ({ page }) => {
  await page.goto("/catalogo?q=quixote");
  await expect(page.getByRole("heading", { name: "Quixote" })).toBeVisible();
});

test("filtro preço", async ({ page }) => {
  await page.goto("/catalogo?preco_min=10&preco_max=30&disponibilidade=todos");
  await expect(
    page.getByRole("heading", { name: "Dom Casmurro" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "O Cortiço" })).toBeVisible();
});

test("reservar wa.me", async ({ page }) => {
  await page.goto("/catalogo/CQ-0001");
  const link = page.getByRole("link", { name: /Reservar pelo WhatsApp/ });
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  expect(href?.startsWith("https://wa.me/")).toBe(true);
  const text = decodeURIComponent(href!.split("text=")[1]!);
  expect(text).toContain("Dom Casmurro");
  expect(text).toContain("Machado");
  expect(text).toContain("CQ-0001");
});

test("reservado sem botão", async ({ page }) => {
  await page.goto("/catalogo/CQ-0002");
  await expect(page.getByRole("link", { name: /Reservar/ })).toHaveCount(0);
});

test("gêneros publicados", async ({ page }) => {
  await page.goto("/catalogo");
  const genero = page.locator("select#genero");
  await expect(genero).toBeVisible();
  await expect(genero.locator('option[value="todos"]')).toHaveCount(1);
  await expect(genero.locator('option[value="romance"]')).toHaveCount(1);
  await expect(genero.locator('option[value="aventura"]')).toHaveCount(1);
});

test("404 código", async ({ page }) => {
  const r = await page.goto("/catalogo/CQ-9999");
  expect(r?.status()).toBe(404);
});
