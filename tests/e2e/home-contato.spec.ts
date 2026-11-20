import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const rotasAxe = [
  "/",
  "/contato",
  "/doar-livros",
  "/doar",
  "/catalogo",
  "/caes",
  "/transparencia",
  "/privacidade",
  "/admin/login",
];

test("home estrutura", async ({ page }) => {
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
    "/caes",
    "/transparencia",
    "/contato",
  ]) {
    await expect(page.locator(`a[href="${path}"]`).first()).toBeVisible();
  }
});

test("contato sem invenção", async ({ page }) => {
  await page.goto("/contato");
  const ainda = page.getByText("Ainda não informado");
  await expect(ainda).toHaveCount(4);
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
