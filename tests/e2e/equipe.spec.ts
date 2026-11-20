import { test, expect } from "@playwright/test";

const EMAIL = "e2e-admin@test.local";
const SENHA = "senha-local-123";

test("equipe e histórico", async ({ page }) => {
  await page.goto("/admin/login");
  await page.getByLabel("E-mail").fill(EMAIL);
  await page.getByLabel("Senha").fill(SENHA);
  await Promise.all([
    page.waitForURL(/\/admin$/, { timeout: 90_000 }),
    page.getByRole("button", { name: "Entrar" }).click(),
  ]);

  await page.goto("/admin/equipe");
  await page.getByLabel("Nome").fill("Segunda Pessoa");
  await page.getByLabel("E-mail").fill("segunda@test.local");
  await page.getByLabel("Senha inicial").fill("senha-temp-999");
  await page.getByRole("button", { name: "Criar" }).click();

  await page.goto("/admin/login");
  await page.getByLabel("E-mail").fill("segunda@test.local");
  await page.getByLabel("Senha").fill("senha-temp-999");
  await Promise.all([
    page.waitForURL(/\/admin\/senha/, { timeout: 90_000 }),
    page.getByRole("button", { name: "Entrar" }).click(),
  ]);

  await page.goto("/admin/login");
  await page.getByLabel("E-mail").fill(EMAIL);
  await page.getByLabel("Senha").fill(SENHA);
  await Promise.all([
    page.waitForURL(/\/admin$/, { timeout: 90_000 }),
    page.getByRole("button", { name: "Entrar" }).click(),
  ]);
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
    page.getByRole("cell", { name: /login \(sessao\)/ }).first(),
  ).toBeVisible();
  await expect(page.getByRole("cell", { name: EMAIL }).first()).toBeVisible();
});
