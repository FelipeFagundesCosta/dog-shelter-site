import { test, expect } from "@playwright/test";

const MARINHO = "rgb(15, 42, 72)";
const BRANCO = "rgb(255, 255, 255)";
const PESSEGO = "rgb(248, 206, 153)";
const LARANJA_TINTA = "rgb(161, 60, 13)";

test("topo 1440 — Cão Quixote marinho e Sebo solidário laranja", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator("header .marca .marca-nome")).toHaveCSS(
    "color",
    MARINHO,
  );
  await expect(page.locator("header .marca .marca-sub")).toHaveCSS(
    "color",
    LARANJA_TINTA,
  );
});

test("topo 1440 — bloco da marca sem tarja pêssego", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("header .marca .marca-texto")).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
});

test("topo 1024 — Cão Quixote marinho", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator("header .marca .marca-nome")).toHaveCSS(
    "color",
    MARINHO,
  );
});

test("compacto 1440 — Cão Quixote marinho com o nome visível", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 120));
  const nome = page.locator("header .marca .marca-nome");
  await expect(nome).toBeVisible();
  await expect(nome).toHaveCSS("color", MARINHO);
});

test("faixa 1440 — Quero doar livros branco também no hover", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  const livros = page.locator(".btn-faixa-livros");
  await expect(livros).toHaveCSS("color", BRANCO);
  await livros.hover();
  await expect(livros).toHaveCSS("color", BRANCO);
});

test("faixa 1440 — Doe via PIX permanece pêssego", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  const pix = page.locator(".btn-faixa-pix");
  await expect(pix).toHaveCSS("color", PESSEGO);
  await expect(pix).toHaveCSS("border-top-color", PESSEGO);
  await expect(pix).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});

test("faixa 1024 — livros branco e PIX pêssego", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator(".btn-faixa-livros")).toHaveCSS("color", BRANCO);
  const pix = page.locator(".btn-faixa-pix");
  await expect(pix).toHaveCSS("color", PESSEGO);
  await expect(pix).toHaveCSS("border-top-color", PESSEGO);
});

test("dropdown 1440 — Doar livros sem coração e botão Doar com os dois ícones", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 120));

  const botao = page.locator("#botao-doar");
  await expect(botao).toBeVisible();
  await expect(botao.locator("svg.icone")).toHaveCount(2);

  await botao.click();
  const painel = page.locator("#painel-doar");
  await expect(painel).toBeVisible();
  await expect(painel.locator('a[href="/doar"]')).toHaveAttribute(
    "href",
    "/doar",
  );
  await expect(painel.locator('a[href="/doar-livros"]')).toHaveAttribute(
    "href",
    "/doar-livros",
  );
  await expect(painel.locator('a[href="/doar-livros"] svg.icone')).toHaveCount(
    0,
  );
});
