import { test, expect } from "@playwright/test";

test("busca sem acento", async ({ page }) => {
  await page.goto("/catalogo?q=quixote");
  await expect(
    page.locator("main").getByRole("heading", { name: "Quixote", exact: true }),
  ).toBeVisible();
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
  const link = page.getByRole("link", { name: /Reservar no WhatsApp/ });
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  expect(href?.startsWith("https://wa.me/")).toBe(true);
  const text = decodeURIComponent(href!.split("text=")[1]!);
  expect(text).toContain("Dom Casmurro");
  expect(text).toContain("Machado");
  expect(text).toContain("CQ-0001");
  await expect(link).toContainText("sai do site");
});

test("reservado sem botão", async ({ page }) => {
  await page.goto("/catalogo/CQ-0002");
  await expect(page.getByRole("link", { name: /Reservar/ })).toHaveCount(0);
});

test("gêneros publicados", async ({ page }) => {
  await page.goto("/catalogo");
  const romance = page.locator('input[name="genero"][value="romance"]');
  const aventura = page.locator('input[name="genero"][value="aventura"]');
  const todos = page.locator('input[name="genero"][value="todos"]');
  await expect(romance).toBeVisible();
  await expect(aventura).toBeVisible();
  await expect(todos).toBeVisible();
});

test("404 código", async ({ page }) => {
  const r = await page.goto("/catalogo/CQ-9999");
  expect(r?.status()).toBe(404);
});
