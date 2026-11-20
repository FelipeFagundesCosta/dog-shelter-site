import { test, expect } from "@playwright/test";

test("doar livros com texto", async ({ page }) => {
  await page.goto("/doar-livros");
  await expect(page.getByRole("heading", { name: "Passos" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Aceitos" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Recusados" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Entrega" })).toBeVisible();
});
