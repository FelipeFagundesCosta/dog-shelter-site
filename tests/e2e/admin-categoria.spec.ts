import { test, expect } from "@playwright/test";

async function entrarPainel(page: import("@playwright/test").Page) {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
}

test("seletor Gastos médicos grava no mesmo código", async ({ page }) => {
  await entrarPainel(page);
  await page.goto("/admin/transparencia");

  const option = page.locator('#categoria option[value="castracao"]');
  await expect(option).toHaveText("Gastos médicos");
  await expect(page.locator("#categoria option")).toHaveCount(5);
  await expect(
    page.locator("#categoria option", { hasText: "Castração" }),
  ).toHaveCount(0);
  await expect(page.getByText("Gastos médicos (exemplo)")).toBeVisible();

  await page.locator("#ano").fill("2025");
  await page.locator("#mes").fill("4");
  await page.locator("#categoria").selectOption("castracao");
  await page.locator("#descricao").fill("Consulta extra (exemplo)");
  await page.locator("#valor").fill("10");
  await page.getByRole("button", { name: "Incluir" }).click();
  await page.waitForURL("**/admin/transparencia");

  await page.goto("/transparencia");
  const main = page.locator("main");
  await expect(main.getByText("Consulta extra (exemplo)")).toBeVisible();
  await expect(
    main.getByText("Gastos médicos", { exact: true }).first(),
  ).toBeVisible();
  await expect(main).not.toContainText("Castração");
  await expect(page.getByText(/junho de 2025/i)).toBeVisible();
  await expect(page.getByText(/800/)).toBeVisible();
});
