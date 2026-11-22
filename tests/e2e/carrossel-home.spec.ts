import { execSync } from "node:child_process";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const root = new URL("../..", import.meta.url).pathname.replace(/\/$/, "");

test.beforeAll(() => {
  test.skip(process.env.CI !== "1", "só com CI=1");
  execSync(
    `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "DELETE FROM caes WHERE nome LIKE '%Sem Marca%'"`,
    { cwd: root, stdio: "pipe" },
  );
});

const cartazTrilho = ".carrossel-destaque .carrossel-trilho";
const h3Rex = { role: "heading" as const, name: "Rex (exemplo)", level: 3 };
const h3Nina = { role: "heading" as const, name: "Nina (exemplo)", level: 3 };

test("home sem seção Disponíveis para adoção e cartaz com Rex", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Disponíveis para adoção", level: 2 }),
  ).toHaveCount(0);
  await expect(page.getByText("Fêmea")).toHaveCount(0);
  await expect(page.getByText("Porte médio")).toHaveCount(0);
  await expect(page.getByText("Castrada")).toHaveCount(0);
  await expect(page.getByText("Vacinada")).toHaveCount(0);
  const destaque = page.locator(".carrossel-destaque");
  await expect(destaque.getByText("Procura um lar").first()).toBeVisible();
  await expect(
    destaque.getByText("Destaque para adoção").first(),
  ).toBeVisible();
  await expect(destaque.getByRole(h3Rex.role, h3Rex)).toBeVisible();
  await expect(page.getByText("Oculto (exemplo)")).toHaveCount(0);
  const ficha = page.getByRole("link", {
    name: "Quero conhecer Rex (exemplo)",
  });
  await expect(ficha).toHaveAttribute("href", "/caes/rex-e2e00001");
  await expect(
    destaque.getByRole("link", { name: "Ver os 2 para adoção" }).first(),
  ).toHaveAttribute("href", "/adocao");
});

test("cartaz avança com relógio", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const destaque = page.locator(".carrossel-destaque");
  await expect(destaque.getByRole(h3Rex.role, h3Rex)).toBeVisible();
  const scrollAntes = await page
    .locator(cartazTrilho)
    .evaluate((el) => el.scrollLeft);
  expect(scrollAntes).toBe(0);
  const trilho = page.locator(cartazTrilho);
  await avancarRelogioComDeslize(page, trilho, scrollAntes);
  await expect(destaque.getByRole(h3Nina.role, h3Nina)).toBeVisible();
});

test("hover no cartaz segura o relógio", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await page.locator(".carrossel-destaque").hover();
  await page.clock.fastForward(5000);
  await expect(
    page.locator(".carrossel-destaque").getByRole(h3Rex.role, h3Rex),
  ).toBeVisible();
});

test("reduced motion não troca o cartaz", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  await page.clock.fastForward(5000);
  const destaque = page.locator(".carrossel-destaque");
  await expect(destaque.getByRole(h3Rex.role, h3Rex)).toBeVisible();
  const scroll = await destaque
    .locator(".carrossel-trilho")
    .evaluate((el) => el.scrollLeft);
  expect(scroll).toBe(0);
});

test("axe home sem violações graves", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  const graves = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical",
  );
  expect(graves).toEqual([]);
});

test("fileira de cães em ordem e etiquetas", async ({ page }) => {
  await page.goto("/");
  const regiao = page.locator("section.carrossel-caes");
  await expect(regiao).toHaveAttribute("aria-roledescription", "carousel");
  const cards = regiao.locator(".cao-card");
  await expect(cards.nth(0)).toContainText("Rex (exemplo)");
  await expect(cards.nth(1)).toContainText("Nina (exemplo)");
  await expect(cards.nth(2)).toContainText("Thor (exemplo)");
  await expect(cards.nth(3)).toContainText("Luna (exemplo)");
  const rex = cards.filter({ hasText: "Rex (exemplo)" });
  const nina = cards.filter({ hasText: "Nina (exemplo)" });
  const thor = cards.filter({ hasText: "Thor (exemplo)" });
  await expect(rex.getByText("Disponível para adoção")).toBeVisible();
  await expect(nina.getByText("Disponível para adoção")).toBeVisible();
  await expect(thor.getByText("Disponível para adoção")).toHaveCount(0);
  await expect(regiao.getByRole("button", { name: "Anterior" })).toBeVisible();
  await expect(regiao.getByRole("button", { name: "Próximo" })).toBeVisible();
});

test("pausar segura a fileira de cães", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const trilho = page.locator(".carrossel-caes .carrossel-trilho");
  const antes = await trilho.evaluate((el) => el.scrollLeft);
  await page
    .locator(".carrossel-caes")
    .getByRole("button", { name: "Pausar movimentação" })
    .click();
  await page.clock.fastForward(5000);
  const meio = await trilho.evaluate((el) => el.scrollLeft);
  expect(meio).toBe(antes);
  await page
    .locator(".carrossel-caes")
    .getByRole("button", { name: "Continuar movimentação" })
    .click();
  await avancarRelogioComDeslize(page, trilho, antes);
});

test("Tab sai da fileira de cães em no máximo 20 passos", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  let saiu = false;
  for (let i = 0; i < 20; i++) {
    const dentro = await page.evaluate(() => {
      const regiao = document.querySelector("section.carrossel-caes");
      const ativo = document.activeElement;
      return !!(regiao && ativo && regiao.contains(ativo));
    });
    if (!dentro) {
      saiu = true;
      break;
    }
    await page.keyboard.press("Tab");
  }
  expect(saiu).toBe(true);
});

test("só c1 publicado esconde Próximo na fileira", async ({ page }) => {
  test.skip(process.env.CI !== "1", "só com CI=1");
  try {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE caes SET publicado = 0 WHERE id != 'c1'"`,
      { cwd: root, stdio: "pipe" },
    );
    await page.goto("/");
    await expect(page.locator(".carrossel-caes .cao-card")).toHaveCount(1);
    await expect(
      page.locator(".carrossel-caes [data-carrossel-proximo]"),
    ).toHaveAttribute("hidden", "");
  } finally {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE caes SET publicado = 1 WHERE id IN ('c1', 'c3', 'c4', 'c5')"`,
      { cwd: root, stdio: "pipe" },
    );
  }
});

test("estante com link e avanço", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const ver = page.getByRole("link", { name: "Ver estante completa" });
  await expect(ver).toHaveAttribute("href", "/catalogo");
  const trilho = page.locator(".carrossel-estante .carrossel-trilho");
  const antes = await trilho.evaluate((el) => el.scrollLeft);
  await avancarRelogioComDeslize(page, trilho, antes);
});

async function avancarRelogioComDeslize(
  page: import("@playwright/test").Page,
  trilho: import("@playwright/test").Locator,
  scrollAntes: number,
): Promise<void> {
  await page.clock.fastForward(5000);
  try {
    await expect
      .poll(() => trilho.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(scrollAntes);
  } catch {
    await page.clock.resume();
    await expect
      .poll(() => trilho.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(scrollAntes);
    if (typeof page.clock.pauseAt === "function") {
      await page.clock.pauseAt(new Date());
    }
  }
}

test("pausa fora da região mantém Continuar visível", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const regiao = page.locator("section.carrossel-caes");
  const trilho = regiao.locator(".carrossel-trilho");
  const btn = regiao.getByRole("button", { name: "Pausar movimentação" });
  await btn.click();
  await page.mouse.move(8, 8);
  const continuar = regiao.getByRole("button", {
    name: "Continuar movimentação",
  });
  await expect(continuar).toBeVisible();
  await expect(continuar).not.toHaveAttribute("hidden");
  const scrollPausa = await trilho.evaluate((el) => el.scrollLeft);
  await page.clock.fastForward(5000);
  const scrollDepois = await trilho.evaluate((el) => el.scrollLeft);
  expect(scrollDepois).toBe(scrollPausa);
  await continuar.click();
  await avancarRelogioComDeslize(page, trilho, scrollPausa);
});

test("pausa por teclado mantém Continuar ao Tab fora", async ({ page }) => {
  await page.goto("/");
  const regiao = page.locator("section.carrossel-caes");
  const btn = regiao.getByRole("button", { name: "Pausar movimentação" });
  await btn.focus();
  await page.keyboard.press("Enter");
  const continuar = regiao.getByRole("button", {
    name: "Continuar movimentação",
  });
  await expect(continuar).toBeVisible();
  let saiu = false;
  for (let i = 0; i < 30; i++) {
    const dentro = await page.evaluate(() => {
      const sec = document.querySelector("section.carrossel-caes");
      const ativo = document.activeElement;
      return !!(sec && ativo && sec.contains(ativo));
    });
    if (!dentro) {
      saiu = true;
      break;
    }
    await page.keyboard.press("Tab");
  }
  expect(saiu).toBe(true);
  await expect(continuar).toBeVisible();
  await expect(continuar).not.toHaveAttribute("hidden");
});

test("avanço automático desliza no cartaz e na fileira", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const coletarAmostras = async (
    seletor: string,
  ): Promise<{ amostras: number[]; offsetSegundo: number }> => {
    const amostras: number[] = [];
    const inicio = Date.now();
    while (Date.now() - inicio < 5500) {
      amostras.push(
        await page
          .locator(`${seletor} .carrossel-trilho`)
          .evaluate((el) => el.scrollLeft),
      );
      await page.waitForTimeout(100);
    }
    const offsetSegundo = await page
      .locator(`${seletor} [data-carrossel-item]`)
      .nth(1)
      .evaluate((el) => (el as HTMLElement).offsetLeft);
    return { amostras, offsetSegundo };
  };
  const destaque = await coletarAmostras(".carrossel-destaque");
  const intermediarioDestaque = destaque.amostras.filter(
    (v) => v > 0 && v < destaque.offsetSegundo,
  );
  expect(intermediarioDestaque.length).toBeGreaterThan(0);
  await expect(
    page.locator(".carrossel-destaque").getByRole(h3Nina.role, h3Nina),
  ).toBeVisible();
  const caes = await coletarAmostras(".carrossel-caes");
  const intermediarioCaes = caes.amostras.filter(
    (v) => v > 0 && v < caes.offsetSegundo,
  );
  expect(intermediarioCaes.length).toBeGreaterThan(0);
});

test("fallback sem JavaScript na fileira de cães", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  const trilho = page.locator(".carrossel-caes .carrossel-trilho");
  const overflow = await trilho.evaluate(
    (el) => getComputedStyle(el).overflowX,
  );
  expect(["auto", "scroll"]).toContain(overflow);
  const snap = await trilho.evaluate(
    (el) => getComputedStyle(el).scrollSnapType,
  );
  expect(snap).toContain("x");
  await expect(
    page.locator(".carrossel-caes [data-carrossel-proximo]"),
  ).toHaveAttribute("hidden", "");
  await expect(
    page.getByRole("link", { name: "Quero conhecer Rex (exemplo)" }),
  ).toBeVisible();
  await context.close();
});
