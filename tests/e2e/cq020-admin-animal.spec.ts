import { expect, test } from "@playwright/test";

async function entrarPainel(page: import("@playwright/test").Page) {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
}

test("formulario de novo animal restringe foto e avisa 5 MB", async ({
  page,
}) => {
  await entrarPainel(page);
  await page.goto("/admin/animais/novo");
  await expect(page.locator("#foto")).toHaveAttribute(
    "accept",
    "image/jpeg,image/png,image/webp",
  );
  await expect(page.locator("main")).toContainText("5 MB");
});

test("novo animal com foto invalida mostra erro 400", async ({ page }) => {
  await entrarPainel(page);
  await page.goto("/admin/animais/novo");
  await page.locator("#nome").fill("Animal foto ruim (exemplo)");
  await page.locator("#historia").fill("História (exemplo)");
  await page.locator("#custeado").fill("Custos (exemplo)");
  await page.locator("#foto").setInputFiles({
    name: "foto.gif",
    mimeType: "image/gif",
    buffer: Buffer.from("GIF89a-invalido"),
  });
  const [resp] = await Promise.all([
    page.waitForResponse(
      (r) =>
        r.url().includes("/admin/animais/novo") &&
        r.request().method() === "POST",
    ),
    page.getByRole("button", { name: "Salvar" }).click(),
  ]);
  expect(resp.status()).toBe(400);
  await expect(page.locator(".erros")).toBeVisible();
  await expect(page.locator(".erros")).toContainText(/foto/i);
  await expect(page.locator("#nome")).toHaveValue("Animal foto ruim (exemplo)");
});

test("novo animal com nome acima do limite responde 400", async ({ page }) => {
  await entrarPainel(page);
  await page.goto("/admin/animais/novo");
  const nomeLongo = "N".repeat(81);
  await page.locator("#nome").fill(nomeLongo);
  await page.locator("#historia").fill("História (exemplo)");
  await page.locator("#custeado").fill("Custos (exemplo)");
  const [resp] = await Promise.all([
    page.waitForResponse(
      (r) =>
        r.url().includes("/admin/animais/novo") &&
        r.request().method() === "POST",
    ),
    page.getByRole("button", { name: "Salvar" }).click(),
  ]);
  expect(resp.status()).toBe(400);
  expect(resp.status()).not.toBe(500);
  await expect(page.locator(".erros")).toBeVisible();
  await expect(page.locator("#nome")).toHaveValue(nomeLongo);
});

test("edicao com foto invalida mostra erro e nao grava", async ({ page }) => {
  await entrarPainel(page);
  await page.goto("/admin/animais/c1");
  await expect(page.locator("#foto")).toHaveAttribute(
    "accept",
    "image/jpeg,image/png,image/webp",
  );
  await expect(page.locator("main")).toContainText("5 MB");
  await page.locator("#foto").setInputFiles({
    name: "foto.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("isto nao e imagem"),
  });
  const [resp] = await Promise.all([
    page.waitForResponse(
      (r) =>
        r.url().includes("/admin/animais/c1") &&
        r.request().method() === "POST",
    ),
    page.getByRole("button", { name: "Salvar" }).click(),
  ]);
  expect(resp.status()).toBe(400);
  await expect(page.locator(".erros")).toBeVisible();
  await expect(page.locator(".erros")).toContainText(/foto/i);
});
