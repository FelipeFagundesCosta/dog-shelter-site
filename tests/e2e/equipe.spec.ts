import { test, expect } from "@playwright/test";

const EMAIL = "e2e-admin@test.local";

test("equipe e histórico", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });

  await page.goto("/admin/equipe");
  await expect(page.getByLabel("Senha inicial")).toHaveCount(0);
  await page.getByLabel("Nome").fill("Segunda Pessoa");
  await page.getByLabel("E-mail").fill("segunda@test.local");
  await page.getByRole("button", { name: "Criar" }).click();

  await page.goto("/admin/equipe");
  const segunda = page.locator("tr", { hasText: "segunda@test.local" });
  await segunda.getByRole("button", { name: "Desativar" }).click();

  await page.goto("/admin/equipe");
  const eu = page.locator("tr", { hasText: EMAIL });
  await eu.getByRole("button", { name: "Desativar" }).click();
  await expect(
    page.getByText("Não é possível desativar o último acesso ativo."),
  ).toBeVisible();

  await page.goto("/admin/historico");
  await expect(
    page.getByRole("cell", { name: /login \(sessao\)/ }),
  ).toHaveCount(0);
  await expect(page.getByRole("cell", { name: EMAIL }).first()).toBeVisible();
});
