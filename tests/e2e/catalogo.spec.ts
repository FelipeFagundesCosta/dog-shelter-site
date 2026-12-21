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
  // O Cortiço está reservado: não aparece no catálogo público.
  await expect(page.getByRole("heading", { name: "O Cortiço" })).toHaveCount(0);
});

test("reservar Instagram", async ({ page }) => {
  await page.goto("/catalogo/CQ-0001");
  const link = page.getByRole("link", {
    name: "Reservar pelo Instagram (sai do site)",
  });
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  expect(href).toMatch(/instagram\.com/);
  expect(href).not.toContain("text=");
  await expect(link).toContainText("sai do site");
});

test("reservado não aparece no público", async ({ page }) => {
  const r = await page.goto("/catalogo/CQ-0002");
  expect(r?.status()).toBe(404);
});

test("catálogo sem filtro de status nem conservação", async ({ page }) => {
  await page.goto("/catalogo?disponibilidade=vendido&conservacao=bom");
  await expect(page.locator('input[name="disponibilidade"]')).toHaveCount(0);
  await expect(page.locator('input[name="conservacao"]')).toHaveCount(0);
  await expect(page.locator("#conservacao")).toHaveCount(0);
  await expect(page.locator(".livro-card .meta-linha")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Dom Casmurro" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "O Cortiço" })).toHaveCount(0);
});

test("gêneros publicados", async ({ page }) => {
  await page.goto("/catalogo");
  const romance = page.locator('input[name="genero"][value="romance"]');
  const aventura = page.locator('input[name="genero"][value="aventura"]');
  await expect(romance).toBeVisible();
  await expect(aventura).toBeVisible();
  // 019: gênero virou caixa de seleção múltipla, sem a opção "Todos".
  await expect(romance).toHaveAttribute("type", "checkbox");
  await expect(page.locator('input[name="genero"][value="todos"]')).toHaveCount(
    0,
  );
});

test("404 código", async ({ page }) => {
  const r = await page.goto("/catalogo/CQ-9999");
  expect(r?.status()).toBe(404);
});
