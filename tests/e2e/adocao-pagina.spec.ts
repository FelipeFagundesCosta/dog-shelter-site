import { execSync } from "node:child_process";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const root = new URL("../..", import.meta.url).pathname.replace(/\/$/, "");

async function vaoMarcaEstante(page: import("@playwright/test").Page) {
  const marca = page.locator(".marca");
  const estante = page.getByRole("link", { name: "A estante", exact: true });
  const m = await marca.boundingBox();
  const e = await estante.boundingBox();
  expect(m).not.toBeNull();
  expect(e).not.toBeNull();
  return e!.x - (m!.x + m!.width);
}

test("menu Adoção em 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const adocao = page.getByRole("link", { name: "Adoção", exact: true });
  await expect(adocao).toBeVisible();
  await expect(adocao).toHaveAttribute("href", "/adocao");
  const vao = await vaoMarcaEstante(page);
  expect(vao).toBeGreaterThanOrEqual(48);
  expect(vao).toBeLessThanOrEqual(72);
  const scrollOk = await page.evaluate(() => {
    const el = document.documentElement;
    return el.scrollWidth <= el.clientWidth + 1;
  });
  expect(scrollOk).toBe(true);
});

for (const [w, h] of [
  [390, 844],
  [768, 1024],
] as const) {
  test(`hambúrguer Adoção em ${w}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/");
    const botao = page.locator('[aria-controls="menu-principal"]');
    await expect(
      page.getByRole("link", { name: "Adoção", exact: true }),
    ).toBeHidden();
    const header = page.locator("header");
    const hb = await header.boundingBox();
    expect(hb).not.toBeNull();
    expect(hb!.height).toBeLessThanOrEqual(140);
    await botao.click();
    const adocao = page.getByRole("link", { name: "Adoção", exact: true });
    await expect(adocao).toBeVisible();
    await adocao.click();
    await expect(page).toHaveURL("/adocao");
    await expect(botao).toHaveAttribute("aria-expanded", "false");
  });
}

test("página /adocao lista adoção", async ({ page }) => {
  await page.goto("/adocao");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText("Disponíveis para adoção");
  await expect(page.getByText("Rex (exemplo)")).toBeVisible();
  await expect(page.getByText("Nina (exemplo)")).toBeVisible();
  await expect(page.getByText("Thor (exemplo)")).toHaveCount(0);
  await expect(page.getByText("Oculto (exemplo)")).toHaveCount(0);

  const rexCard = page
    .locator(".cao-card")
    .filter({ hasText: "Rex (exemplo)" });
  await expect(rexCard.getByText("Disponível para adoção")).toBeVisible();
  await expect(rexCard.getByRole("link", { name: /Rex/ })).toHaveAttribute(
    "href",
    "/caes/rex-e2e00001",
  );

  const ninaCard = page
    .locator(".cao-card")
    .filter({ hasText: "Nina (exemplo)" });
  await expect(ninaCard.getByText("Disponível para adoção")).toBeVisible();
  await expect(ninaCard.getByRole("link", { name: /Nina/ })).toHaveAttribute(
    "href",
    "/caes/nina-e2e00003",
  );

  await expect(
    page.getByText("Gostou de algum? Fala com o sebo."),
  ).toBeVisible();
  const falar = page.getByRole("link", { name: "Falar com o sebo" });
  await expect(falar).toHaveAttribute("href", "/contato");
  await expect(page.locator("main form")).toHaveCount(0);

  const adocaoNav = page.getByRole("link", { name: "Adoção", exact: true });
  await expect(adocaoNav).toHaveAttribute("aria-current", "page");
});

test("ficha Rex marca Cães ajudados", async ({ page }) => {
  await page.goto("/caes/rex-e2e00001");
  await expect(
    page.getByRole("link", { name: "Cães ajudados", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect(
    page.getByRole("link", { name: "Adoção", exact: true }),
  ).not.toHaveAttribute("aria-current", "page");
});

test("home seção disponíveis para adoção", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Disponíveis para adoção", level: 2 }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Ver todos", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Cães que estamos ajudando", level: 2 }),
  ).toBeVisible();
  await expect(
    page.locator(
      ".carrossel-destaque .carrossel-item:not([data-clone='1']) .destaque-adocao h3",
      { hasText: "Rex (exemplo)" },
    ),
  ).toBeVisible();
  await expect(
    page.locator(".secao-painel .cao-card", { hasText: "Nina (exemplo)" }),
  ).not.toHaveCount(0);
  await expect(
    page.locator(".secao-painel .cao-card", { hasText: "Thor (exemplo)" }),
  ).not.toHaveCount(0);
});

test("sitemap contém /adocao", async ({ page }) => {
  const res = await page.goto("/sitemap.xml");
  expect(res?.ok()).toBe(true);
  const body = await res!.text();
  expect(body).toContain("/adocao");
});

test("axe /adocao", async ({ page }) => {
  await page.goto("/adocao");
  const results = await new AxeBuilder({ page }).analyze();
  const graves = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical",
  );
  expect(graves).toEqual([]);
});

test("aviso vazio com CI", async ({ page }) => {
  test.skip(process.env.CI !== "1", "só com CI=1");

  try {
    execSync(
      'npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE caes SET disponivel_para_adocao = 0"',
      { cwd: root, stdio: "pipe" },
    );

    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Disponíveis para adoção", level: 2 }),
    ).toHaveCount(0);
    await expect(page.getByText("Procura um lar")).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: /Quero conhecer/ }),
    ).toHaveCount(0);
    await expect(
      page.locator(".secao-painel .cao-card", { hasText: "Rex (exemplo)" }),
    ).not.toHaveCount(0);

    await page.goto("/adocao");
    await expect(
      page.getByText(
        "Nenhum animal está disponível para adoção agora. Quando aparecer um, ele fica aqui.",
      ),
    ).toBeVisible();
    await expect(page.locator(".grade-caes .cao-card")).toHaveCount(0);
    await expect(page.getByText("Rex (exemplo)")).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: "Falar com o sebo" }),
    ).toHaveAttribute("href", "/contato");
  } finally {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE caes SET disponivel_para_adocao = 1 WHERE id IN ('c1', 'c2', 'c3')"`,
      { cwd: root, stdio: "pipe" },
    );
  }
});
