import { test, expect } from "@playwright/test";

test("soma e categorias", async ({ page }) => {
  await page.goto("/transparencia");
  const main = page.locator("main");
  await expect(main.getByText("Alimentação", { exact: true })).toBeVisible();
  await expect(
    main.getByText("Gastos médicos", { exact: true }).first(),
  ).toBeVisible();
  await expect(main).not.toContainText("Castração");
  await expect(page.getByText("lançados manualmente")).toBeVisible();
  await expect(page.getByText(/800/)).toBeVisible();
  await expect(page.getByText(/junho de 2025/i)).toBeVisible();

  await page.goto("/");
  await expect(page.getByText("Gastos médicos", { exact: true })).toBeVisible();

  await page.goto("/doar");
  await expect(page.getByText("Gastos médicos", { exact: true })).toBeVisible();
});
