import { test, expect } from "@playwright/test";
import path from "node:path";

const EMAIL = "e2e-admin@test.local";
const SENHA = "senha-local-123";

test("login e csrf", async ({ page, request }) => {
  await page.goto("/admin/login");
  await page.getByLabel("E-mail").fill("nao@existe.local");
  await page.getByLabel("Senha").fill("errada12345");
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page.getByText("E-mail ou senha inválidos.")).toBeVisible();

  await page.getByLabel("E-mail").fill(EMAIL);
  await page.getByLabel("Senha").fill("errada12345");
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page.getByText("E-mail ou senha inválidos.")).toBeVisible();

  await page.getByLabel("E-mail").fill(EMAIL);
  await page.getByLabel("Senha").fill(SENHA);
  await Promise.all([
    page.waitForURL(/\/admin$/, { timeout: 90_000 }),
    page.getByRole("button", { name: "Entrar" }).click(),
  ]);

  const gravado = (await page.context().cookies()).find(
    (c) => c.name === "__Host-cq_session",
  );
  expect(gravado?.httpOnly).toBe(true);
  expect(gravado?.secure).toBe(true);
  expect(gravado?.sameSite).toBe("Lax");
  expect(gravado?.path).toBe("/");

  await page.context().clearCookies();
  await page.goto("/admin/livros");
  await expect(page).toHaveURL(/\/admin\/login/);

  await page.getByLabel("E-mail").fill(EMAIL);
  await page.getByLabel("Senha").fill(SENHA);
  await Promise.all([
    page.waitForURL(/\/admin$/, { timeout: 90_000 }),
    page.getByRole("button", { name: "Entrar" }).click(),
  ]);

  await page.goto("/admin/livros/novo");
  await page.locator('main input[name="csrf"]').inputValue();
  const post = await request.post("/admin/livros/novo", {
    multipart: {
      csrf: "errado",
      titulo: "X",
      autor: "Y",
      genero: "Z",
      preco: "10",
    },
    headers: {
      cookie: await page
        .context()
        .cookies()
        .then((c) => c.map((x) => `${x.name}=${x.value}`).join("; ")),
    },
  });
  expect(post.status()).toBe(403);
});

test("crud livro", async ({ page }) => {
  await page.goto("/admin/login");
  await page.getByLabel("E-mail").fill(EMAIL);
  await page.getByLabel("Senha").fill(SENHA);
  await Promise.all([
    page.waitForURL(/\/admin$/, { timeout: 90_000 }),
    page.getByRole("button", { name: "Entrar" }).click(),
  ]);

  await page.goto("/admin/livros/novo");
  await page.getByLabel("Título").fill("Livro E2E");
  await page.getByLabel("Autor").fill("Autor E2E");
  await page.getByLabel("Gênero").fill("Teste");
  await page.getByLabel("Preço (R$)").fill("15");
  const capa = path.join(import.meta.dirname, "../fixtures/capa.png");
  await page.setInputFiles("#capa", capa);
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page).toHaveURL(/\/admin\/livros/);

  await page.goto("/catalogo");
  await expect(page.getByText("Livro E2E")).toBeVisible();
});
