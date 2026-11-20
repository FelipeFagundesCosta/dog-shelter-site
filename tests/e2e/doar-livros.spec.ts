import { test, expect } from "@playwright/test";

test("doar livros com texto", async ({ page }) => {
  await page.goto("/doar-livros");
  const main = page.locator("main");
  await expect(main.getByText("Passo 1").first()).toBeVisible();
  await expect(main.getByRole("heading", { name: "Aceitos" })).toBeVisible();
  await expect(main.getByRole("heading", { name: "Recusados" })).toBeVisible();
  await expect(main.getByRole("heading", { name: "Entrega" })).toBeVisible();
});
