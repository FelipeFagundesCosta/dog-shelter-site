import { test, expect } from "@playwright/test";
import path from "node:path";

async function entrarPainel(page: import("@playwright/test").Page) {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
}

test("csrf no painel", async ({ page, request }) => {
  await entrarPainel(page);

  const usaHttps = page.url().startsWith("https:");
  const nomeCookie = usaHttps ? "__Host-cq_csrf" : "cq_csrf";
  const gravado = (await page.context().cookies()).find(
    (c) => c.name === nomeCookie,
  );
  expect(gravado?.httpOnly).toBe(true);
  expect(gravado?.secure).toBe(usaHttps);
  expect(gravado?.sameSite).toBe("Lax");
  expect(gravado?.path).toBe("/");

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

test("recusa genérica sem bypass", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-cq-ignorar-bypass": "1" });
  const resp = await page.goto("/admin");
  expect(resp?.status()).toBe(403);
  await expect(
    page.getByText("Não foi possível confirmar o seu acesso."),
  ).toBeVisible();
  await page.setExtraHTTPHeaders({});
});

test("crud livro", async ({ page }) => {
  await entrarPainel(page);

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
