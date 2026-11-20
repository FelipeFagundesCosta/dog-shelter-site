import { test, expect } from "@playwright/test";

test("soma e categorias", async ({ page }) => {
  await page.goto("/transparencia");
  await expect(page.getByText("Alimentação")).toBeVisible();
  await expect(page.getByText("Castração")).toBeVisible();
  await expect(page.getByText("lançados manualmente")).toBeVisible();
  await expect(page.getByText(/800/)).toBeVisible();
  await expect(page.getByText(/junho de 2025/i)).toBeVisible();
});
