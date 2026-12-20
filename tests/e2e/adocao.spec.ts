import { test, expect } from "@playwright/test";

async function entrarPainel(page: import("@playwright/test").Page) {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
}

test("home e lista pública", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("animais para adoção")).toBeVisible();
  const fraseAntiga = ["castra", "ções pagas"].join("");
  await expect(page.locator("body")).not.toContainText(fraseAntiga);
  await page.goto("/animais");
  await expect(page.getByText("Disponível para adoção").first()).toBeVisible();
  await expect(page.getByText("Oculto (exemplo)")).toHaveCount(0);
  await page.getByRole("link", { name: /Rex/ }).click();
  await expect(page.getByText("Disponível para adoção")).toBeVisible();
  await expect(page.locator("h1")).toContainText("Rex");
});

test("marca de adoção no painel", async ({ page }) => {
  await entrarPainel(page);
  await page.goto("/admin/animais/novo");
  const checkbox = page.locator('input[name="disponivel_para_adocao"]');
  await expect(checkbox).not.toBeChecked();

  await page.locator("#nome").fill("Cão Sem Marca (exemplo)");
  await page.locator("#historia").fill("História (exemplo)");
  await page.locator("#custeado").fill("Custos (exemplo)");
  await page.locator('input[name="publicado"]').check();
  await page.getByRole("button", { name: "Salvar" }).click();
  await page.waitForURL("/admin/animais");

  await page.goto("/animais");
  await expect(page.getByText("Cão Sem Marca (exemplo)")).toBeVisible();
  const card = page
    .locator(".cao-card")
    .filter({ hasText: "Cão Sem Marca (exemplo)" });
  await expect(card.getByText("Disponível para adoção")).toHaveCount(0);

  await page.goto("/admin/animais");
  const linha = page.locator("tr", { hasText: "Cão Sem Marca (exemplo)" });
  await expect(linha).toContainText("Não");
  await linha.getByRole("link", { name: "Editar" }).click();
  await page.locator('input[name="disponivel_para_adocao"]').check();
  await page.getByRole("button", { name: "Salvar" }).click();

  await page.goto("/admin/animais");
  await expect(
    page.locator("tr", { hasText: "Cão Sem Marca (exemplo)" }),
  ).toContainText("Sim");
  await page.goto("/animais");
  await expect(
    page
      .locator(".cao-card")
      .filter({ hasText: "Cão Sem Marca (exemplo)" })
      .getByText("Disponível para adoção"),
  ).toBeVisible();

  await page.goto("/admin/animais");
  await page
    .locator("tr", { hasText: "Cão Sem Marca (exemplo)" })
    .getByRole("link", { name: "Editar" })
    .click();
  await page.locator('input[name="disponivel_para_adocao"]').uncheck();
  await page.getByRole("button", { name: "Salvar" }).click();
  await page.goto("/animais");
  await expect(
    page
      .locator(".cao-card")
      .filter({ hasText: "Cão Sem Marca (exemplo)" })
      .getByText("Disponível para adoção"),
  ).toHaveCount(0);
});
