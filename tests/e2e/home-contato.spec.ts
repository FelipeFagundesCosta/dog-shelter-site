import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const rotasAxe = [
  "/",
  "/contato",
  "/doar-livros",
  "/doar",
  "/catalogo",
  "/animais",
  "/adocao",
  "/transparencia",
  "/privacidade",
];

test("home estrutura", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(
    page.getByRole("link", { name: "Pular para o conteúdo" }),
  ).toBeVisible();
  for (const path of [
    "/catalogo",
    "/doar-livros",
    "/doar",
    "/animais",
    "/adocao",
    "/transparencia",
    "/contato",
  ]) {
    await expect(
      page.locator(`a[href="${path}"]:visible`).first(),
    ).toBeVisible();
  }
  const causa = page.locator(".causa");
  await expect(causa).toContainText("alimentação");
  await expect(causa).toContainText("castração");
  await expect(causa).toContainText("medicação");
  await expect(causa).toContainText("cuidados");
  await expect(page.getByText("livros vendidos")).toBeVisible();
  await expect(
    page.locator(".stat-card").getByText("animais ajudados", { exact: true }),
  ).toBeVisible();
  await expect(page.locator("body")).not.toContainText("animais atendidos");
  await expect(page.getByText("animais para adoção")).toBeVisible();
  await expect(page.locator("body")).not.toContainText("412");
  await expect(page.locator("body")).not.toContainText("3.480");
});

test("contato sem invenção", async ({ page }) => {
  await page.goto("/contato");
  const ainda = page.locator("main").getByText("Ainda não informado");
  await expect(ainda).toHaveCount(1);
});

test("contato exemplo com aviso", async ({ page }) => {
  await page.goto("/contato");
  const wa = page.locator('main a[href^="https://wa.me/"]');
  await expect(wa).toContainText("sai do site");
});

for (const rota of rotasAxe) {
  test(`axe ${rota}`, async ({ page }) => {
    await page.goto(rota);
    const results = await new AxeBuilder({ page }).analyze();
    const graves = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(graves).toEqual([]);
  });
}

test("axe recusa de acesso", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-cq-ignorar-bypass": "1" });
  await page.goto("/admin");
  const results = await new AxeBuilder({ page }).analyze();
  const graves = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical",
  );
  expect(graves).toEqual([]);
  await page.setExtraHTTPHeaders({});
});

test("privacidade cita Google e Access", async ({ page }) => {
  await page.goto("/privacidade");
  await expect(page.locator("body")).toContainText("conta Google");
  await expect(page.locator("body")).toContainText("Cloudflare Access");
});
