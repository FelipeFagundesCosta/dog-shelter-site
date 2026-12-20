import { test, expect } from "@playwright/test";

test("lista e ficha cão", async ({ page }) => {
  await page.goto("/animais");
  await expect(page.getByRole("link", { name: /Rex/ })).toBeVisible();
  await page.getByRole("link", { name: /Rex/ }).click();
  await expect(page.locator("h1")).toContainText("Rex");
});
