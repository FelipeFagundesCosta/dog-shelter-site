import { test, expect } from "@playwright/test";

const cabecalhoDesktop = [
  { width: 1440, height: 900 },
  { width: 1024, height: 800 },
] as const;

const larguras = [390, 768, 1024, 1440] as const;

async function semRolagemHorizontal(page: import("@playwright/test").Page) {
  const ok = await page.evaluate(
    () =>
      document.documentElement.scrollWidth <=
      document.documentElement.clientWidth + 1,
  );
  expect(ok).toBe(true);
}

for (const vp of cabecalhoDesktop) {
  test(`cabeçalho grudado e Pix no menu @ ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 800));

    const header = page.locator(".site-cabecalho");
    await expect(header).toBeVisible();
    await expect(header).toBeInViewport();
    const box = await header.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.y).toBeLessThanOrEqual(1);
    expect(box!.height).toBeGreaterThan(40);
    expect(box!.y + box!.height).toBeGreaterThan(1);

    const faixa = page.locator(".faixa-topo-extra");
    const pixNaFaixa = faixa.getByRole("link", { name: "Doe via PIX" });
    expect(await pixNaFaixa.count()).toBe(0);

    const menu = page.locator("#menu-principal");
    const pix = menu.getByRole("link", { name: "Doe via PIX", exact: true });
    await expect(pix).toBeVisible();
    await expect(pix).toHaveAttribute("href", "/doar");
    await expect(pix).toHaveClass(/btn-prim/);

    const livros = menu.getByRole("link", { name: "Quero doar livros" });
    const px = await pix.boundingBox();
    const lx = await livros.boundingBox();
    expect(px).not.toBeNull();
    expect(lx).not.toBeNull();
    const pixBg = await pix.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    const pixCor = await pix.evaluate((el) => getComputedStyle(el).color);
    const livBg = await livros.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    const livCor = await livros.evaluate((el) => getComputedStyle(el).color);
    expect(pixBg).toBe("rgb(211, 80, 19)");
    expect(pixCor).toBe("rgb(255, 255, 255)");
    expect(livBg).toBe(pixBg);
    expect(livCor).toBe(pixCor);
    expect(px!.x + px!.width).toBeLessThanOrEqual(lx!.x + 0.5);
    expect(lx!.x - (px!.x + px!.width)).toBeLessThanOrEqual(32);

    await semRolagemHorizontal(page);
  });
}

for (const w of larguras) {
  test(`home sem rolagem horizontal @ ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto("/");
    await semRolagemHorizontal(page);
  });
}

test("um Pix no menu mobile aberto", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const botao = page.locator("#botao-menu");
  await botao.click();
  await expect(botao).toHaveAttribute("aria-expanded", "true");
  const menu = page.locator("#menu-principal");
  const links = menu.getByRole("link", { name: "Doe via PIX" });
  await expect(links).toHaveCount(1);
  await expect(links).toBeVisible();
  const desktopPix = menu.locator("a.nav-pix");
  await expect(desktopPix).not.toBeVisible();
  await expect(links).toHaveAttribute("href", "/doar");
});

test("skip link respeita o cabeçalho grudado em 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const pular = page.locator(".pular");
  await pular.focus();
  await page.keyboard.press("Enter");
  const topo = await page
    .locator("#conteudo")
    .evaluate((el) => el.getBoundingClientRect().top);
  const baseHeader = await page
    .locator(".site-cabecalho")
    .evaluate((el) => el.getBoundingClientRect().bottom);
  expect(topo).toBeGreaterThanOrEqual(baseHeader - 1);
});

const cardsDoar = [
  ".pagina-doar-livros .passo-card",
  ".pagina-doar-livros .caixa-aceita",
  ".pagina-doar-livros .caixa-recusa",
  ".pagina-doar-livros .cartao",
  ".pagina-doar-livros .megafone-box",
] as const;

for (const w of [1440, 1024, 390] as const) {
  test(`bordas de como doar @ ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto("/doar-livros");
    const bordaCard = await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue("--borda-card")
        .trim(),
    );
    expect(bordaCard).toBe("2px");

    const tops: string[] = [];
    for (const sel of cardsDoar) {
      const loc = page.locator(sel).first();
      expect(await loc.count()).toBeGreaterThanOrEqual(1);
      const wTop = await loc.evaluate(
        (el) => getComputedStyle(el).borderTopWidth,
      );
      tops.push(wTop);
      expect(wTop).toBe("2px");
    }
    expect(new Set(tops).size).toBe(1);
    await semRolagemHorizontal(page);
  });
}

test("megafone da home mantém 3px em 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const mega = page.locator(".megafone-box").first();
  const w = await mega.evaluate((el) => getComputedStyle(el).borderTopWidth);
  expect(w).toBe("3px");
});

async function folgaKicker(page: import("@playwright/test").Page) {
  const header = page.locator(".site-cabecalho");
  const kicker = page.locator(".kicker").first();
  const hb = await header.boundingBox();
  const kb = await kicker.boundingBox();
  expect(hb).not.toBeNull();
  expect(kb).not.toBeNull();
  return kb!.y - (hb!.y + hb!.height);
}

for (const w of [1440, 1024, 390] as const) {
  test(`folga do kicker transparência = doar-livros @ ${w}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto("/transparencia");
    const transp = await folgaKicker(page);
    await page.goto("/doar-livros");
    const doar = await folgaKicker(page);
    expect(Math.abs(transp - doar)).toBeLessThanOrEqual(1);
  });
}
