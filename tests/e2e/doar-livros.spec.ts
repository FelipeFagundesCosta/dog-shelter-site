import { test, expect } from "@playwright/test";

test("doar livros com texto", async ({ page }) => {
  await page.goto("/doar-livros");
  const main = page.locator("main");
  await expect(main.getByText("Passo 1").first()).toBeVisible();
  await expect(
    main.getByRole("heading", { name: "A gente aceita" }),
  ).toBeVisible();
  await expect(
    main.getByRole("heading", { name: "Não dá pra aceitar" }),
  ).toBeVisible();
  await expect(main.getByRole("heading", { name: "Entrega" })).toBeVisible();
  await expect(main.getByText("Aceitos").first()).toBeVisible();
  await expect(main.getByText("Recusados").first()).toBeVisible();
});
