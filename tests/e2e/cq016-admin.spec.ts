import { chromium, test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function entrarPainel(page: import("@playwright/test").Page) {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
}

test("salvar configurações sem editar em 127.0.0.1", async ({ page }) => {
  await entrarPainel(page);
  await page.goto("/admin/configuracoes");
  await expect(
    page.getByRole("heading", { level: 1, name: "Configurações" }),
  ).toBeVisible();
  const post = page.waitForResponse(
    (r) =>
      r.request().method() === "POST" &&
      r.url().includes("/admin/configuracoes"),
  );
  await page.getByRole("button", { name: "Salvar" }).click();
  const resp = await post;
  expect(resp.status()).toBe(303);
  await expect(page).toHaveURL(/\/admin\/configuracoes$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Configurações" }),
  ).toBeVisible();
  const body = await page.content();
  expect(body).not.toContain("Forbidden");
});

test("salvar configurações via host lan http", async () => {
  const browser = await chromium.launch({
    args: ["--host-resolver-rules=MAP lan.cq.test 127.0.0.1"],
  });
  const context = await browser.newContext({
    baseURL: "http://lan.cq.test:4321",
  });
  const page = await context.newPage();
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
  const gravado = (await context.cookies()).find((c) => c.name === "cq_csrf");
  expect(gravado?.secure).toBe(false);

  await page.goto("/admin/configuracoes");
  const post = page.waitForResponse(
    (r) =>
      r.request().method() === "POST" &&
      r.url().includes("/admin/configuracoes"),
  );
  await page.getByRole("button", { name: "Salvar" }).click();
  expect((await post).status()).toBe(303);
  await expect(
    page.getByRole("heading", { level: 1, name: "Configurações" }),
  ).toBeVisible();
  await browser.close();
});

test("csrf inválido mostra página 403 em português", async ({ page }) => {
  await entrarPainel(page);
  await page.goto("/admin/configuracoes");
  await page.locator('input[name="csrf"]').evaluate((el) => {
    (el as HTMLInputElement).value = "token-invalido";
  });
  const resp = page.waitForResponse(
    (r) =>
      r.request().method() === "POST" &&
      r.url().includes("/admin/configuracoes"),
  );
  await page.getByRole("button", { name: "Salvar" }).click();
  const post = await resp;
  expect(post.status()).toBe(403);
  expect(post.headers()["content-type"] ?? "").toContain("text/html");
  await expect(
    page.getByRole("heading", { level: 1, name: "Não deu para confirmar" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Voltar e tentar de novo" }),
  ).toHaveAttribute("href", "/admin/configuracoes");
  const texto = await page.locator("body").innerText();
  expect(texto.trim()).not.toBe("Forbidden");

  const results = await new AxeBuilder({ page }).analyze();
  const graves = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical",
  );
  expect(graves).toEqual([]);
});

const secoesViewports = [
  { width: 1440, height: 900 },
  { width: 1024, height: 800 },
  { width: 390, height: 844 },
] as const;

async function assertBordaSecao(h2: import("@playwright/test").Locator) {
  const borda = await h2.evaluate((el) => {
    const s = getComputedStyle(el);
    return {
      width: s.borderTopWidth,
      style: s.borderTopStyle,
      color: s.borderTopColor,
      paddingTop: s.paddingTop,
    };
  });
  expect(borda.width).toBe("1px");
  expect(borda.style).toBe("solid");
  expect(borda.color).toBe("rgb(15, 42, 72)");
  expect(borda.paddingTop).toBe("16px");
}

for (const vp of secoesViewports) {
  test(`seção Nova pessoa @ ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await entrarPainel(page);
    await page.goto("/admin/equipe");
    const titulo = page.getByRole("heading", { name: "Nova pessoa" });
    await assertBordaSecao(titulo);
    if (vp.width >= 390) {
      const tabela = page.locator("table.tabela");
      const tb = await tabela.boundingBox();
      const hb = await titulo.boundingBox();
      expect(tb).not.toBeNull();
      expect(hb).not.toBeNull();
      expect(hb!.y - (tb!.y + tb!.height)).toBeGreaterThanOrEqual(32);
    }
  });

  test(`seção Novo lançamento e mês @ ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await entrarPainel(page);
    await page.goto("/admin/transparencia");
    const novo = page.getByRole("heading", { name: "Novo lançamento" });
    await assertBordaSecao(novo);
    const h1 = page.getByRole("heading", { level: 1, name: "Transparência" });
    const h1b = await h1.boundingBox();
    const nb = await novo.boundingBox();
    expect(h1b).not.toBeNull();
    expect(nb).not.toBeNull();
    expect(nb!.y - (h1b!.y + h1b!.height)).toBeGreaterThanOrEqual(32);

    const primeiroMes = page.locator("section > h2").first();
    await assertBordaSecao(primeiroMes);
    const form = page.locator("form.form-lancamento");
    const fb = await form.boundingBox();
    const mb = await primeiroMes.boundingBox();
    expect(fb).not.toBeNull();
    expect(mb).not.toBeNull();
    expect(mb!.y - (fb!.y + fb!.height)).toBeGreaterThanOrEqual(32);
  });
}
