import { expect, test } from "@playwright/test";

test("lista publica em /animais", async ({ page }) => {
  const resp = await page.goto("/animais");
  expect(resp?.status()).toBe(200);
  await expect(page).toHaveTitle("Animais — Cão Quixote");
  await expect(
    page.getByRole("heading", { name: "Animais ajudados", level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Rex/ })).toBeVisible();
});

test("ficha publica em /animais/slug", async ({ page }) => {
  const resp = await page.goto("/animais/rex-e2e00001");
  expect(resp?.status()).toBe(200);
  await expect(page.locator("main")).toContainText("Animal ajudado");
  await expect(
    page.getByRole("link", { name: "Voltar à lista" }),
  ).toHaveAttribute("href", "/animais");
  const canon = page.locator('link[rel="canonical"]');
  if ((await canon.count()) > 0) {
    await expect(canon).toHaveAttribute("href", /\/animais\/rex-e2e00001/);
  }
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    /\/animais\/rex-e2e00001/,
  );
});

test("rotas antigas de caes respondem 404 sem redirect", async ({ page }) => {
  for (const rota of ["/caes", "/caes/rex-e2e00001"]) {
    const resp = await page.goto(rota);
    expect(resp?.status()).toBe(404);
    expect(new URL(page.url()).pathname).toBe(rota);
  }
});

test("menu e home falam em animais", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const menu = page.getByRole("link", {
    name: "Animais ajudados",
    exact: true,
  });
  await expect(menu).toBeVisible();
  await expect(menu).toHaveAttribute("href", "/animais");
  await expect(
    page.getByRole("heading", { name: "Animais que estamos ajudando" }),
  ).toBeVisible();
  await expect(page.getByText("Todos os animais ajudados")).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /ajudamos animais de rua/,
  );
  await expect(
    page.getByRole("img", { name: "Ilustração de um cão lendo um livro" }),
  ).toBeVisible();
});

test("placeholder sem foto diz foto do animal", async ({ page }) => {
  await page.goto("/animais/rex-e2e00001");
  await expect(page.locator(".foto-placeholder")).toContainText(
    "foto do animal",
  );
});

test("sitemap lista animais e nao caes", async ({ request }) => {
  const resp = await request.get("/sitemap.xml");
  expect(resp.status()).toBe(200);
  const xml = await resp.text();
  expect(xml).toContain("/animais");
  expect(xml).toContain("/animais/rex-e2e00001");
  expect(xml).not.toContain("/caes");
});

test("painel usa /admin/animais e textos de animal", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
  await expect(page.getByText("animais cadastrados")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Animais", exact: true }),
  ).toHaveAttribute("href", "/admin/animais");

  const lista = await page.goto("/admin/animais");
  expect(lista?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { name: "Animais", level: 1 }),
  ).toBeVisible();

  const novo = await page.goto("/admin/animais/novo");
  expect(novo?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { name: "Novo animal", level: 1 }),
  ).toBeVisible();
});

test("rotas antigas do admin caes respondem 404", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
  for (const rota of ["/admin/caes", "/admin/caes/novo", "/admin/caes/c1"]) {
    const resp = await page.goto(rota);
    expect(resp?.status()).toBe(404);
    expect(new URL(page.url()).pathname).toBe(rota);
  }
});
