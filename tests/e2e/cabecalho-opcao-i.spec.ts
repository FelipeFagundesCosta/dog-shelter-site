import { test, expect } from "@playwright/test";

async function semRolagemHorizontal(page: import("@playwright/test").Page) {
  const ok = await page.evaluate(() => {
    const html = getComputedStyle(document.documentElement).overflowX;
    const body = getComputedStyle(document.body).overflowX;
    return (
      document.documentElement.scrollWidth <=
        document.documentElement.clientWidth + 1 &&
      html === "visible" &&
      body === "visible"
    );
  });
  expect(ok).toBe(true);
}

test("topo 1440 — altura, faixa, botões e navegação", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const header = page.locator(".site-cabecalho");
  const box = await header.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.height).toBeGreaterThanOrEqual(144);
  expect(box!.height).toBeLessThanOrEqual(148);

  await expect(page.locator(".texto-longo")).toBeVisible();

  const pix = page.locator(".btn-faixa-pix");
  await expect(pix).toBeVisible();
  await expect(pix).toHaveAttribute("href", "/doar");
  await expect(pix).toHaveCSS("border-top-color", "rgb(248, 206, 153)");
  await expect(pix).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(pix).toHaveCSS("color", "rgb(248, 206, 153)");
  const pixBox = await pix.boundingBox();
  expect(pixBox!.height).toBeGreaterThanOrEqual(35);
  expect(pixBox!.height).toBeLessThanOrEqual(37);

  const livros = page.locator(".btn-faixa-livros");
  await expect(livros).toHaveAttribute("href", "/doar-livros");
  await expect(livros).toHaveCSS("background-color", "rgb(211, 80, 19)");
  await expect(livros).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(livros).toHaveCSS("font-size", "19px");
  const livBox = await livros.boundingBox();
  expect(livBox!.height).toBeGreaterThanOrEqual(35);
  expect(livBox!.height).toBeLessThanOrEqual(37);

  const headerLinks = await page.locator("header a").allTextContents();
  expect(headerLinks.join(" ")).not.toMatch(/Como doar/);
  await expect(
    page.locator("main").getByRole("link", { name: "Como doar" }),
  ).toBeVisible();

  const menu = page.locator("#menu-principal");
  const labels = ["Animais ajudados", "Adoção", "Transparência", "Contato"];
  for (const label of labels) {
    await expect(
      menu.getByRole("link", { name: label, exact: true }),
    ).toBeVisible();
  }

  const estante = page.getByRole("link", {
    name: "Ir para a estante",
    exact: true,
  });
  await expect(estante).toBeVisible();
  await expect(estante).toHaveAttribute("href", "/catalogo");
  await expect(estante).toHaveCSS("background-color", "rgb(211, 80, 19)");
  await expect(estante).toHaveCSS("color", "rgb(255, 255, 255)");

  await expect(page.locator("#botao-doar")).toBeHidden();
  await expect(page.locator("header a.faixa-insta")).toHaveCount(1);

  await semRolagemHorizontal(page);
});

test("topo 1024 — altura do cabeçalho", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 800 });
  await page.goto("/");
  const box = await page.locator(".site-cabecalho").boundingBox();
  expect(box).not.toBeNull();
  expect(box!.height).toBeGreaterThanOrEqual(128);
  expect(box!.height).toBeLessThanOrEqual(132);
});

test("aria-current em /catalogo e /animais", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });

  await page.goto("/catalogo");
  const estanteCat = page.getByRole("link", {
    name: "Ir para a estante",
    exact: true,
  });
  await expect(estanteCat).toHaveAttribute("aria-current", "page");
  await expect(estanteCat).toHaveCSS("background-color", "rgb(211, 80, 19)");

  await page.goto("/animais");
  const caes = page.getByRole("link", {
    name: "Animais ajudados",
    exact: true,
  });
  await expect(caes).toHaveAttribute("aria-current", "page");
  await expect(caes).not.toHaveCSS("background-color", "rgb(248, 206, 153)");
  const marinhoRisco = await caes.evaluate((el) => {
    const marinho = "rgb(15, 42, 72)";
    const s = getComputedStyle(el);
    return (
      s.textDecorationLine.includes("underline") &&
      s.textDecorationColor === marinho &&
      parseFloat(s.textDecorationThickness) >= 1.5
    );
  });
  expect(marinhoRisco).toBe(true);
  const estanteCaes = page.getByRole("link", {
    name: "Ir para a estante",
    exact: true,
  });
  await expect(estanteCaes).not.toHaveAttribute("aria-current", "page");
});

async function riscoMarinhoBotao(link: import("@playwright/test").Locator) {
  return link.evaluate((el) => {
    const marinho = "rgb(15, 42, 72)";
    const after = getComputedStyle(el, "::after");
    return (
      after.content !== "none" &&
      after.content !== "normal" &&
      Math.abs(parseFloat(after.height) - 2) < 0.6 &&
      after.backgroundColor === marinho
    );
  });
}

test("hover mantém o risco marinho da página atual no botão", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });

  await page.goto("/catalogo");
  const estante = page.getByRole("link", {
    name: "Ir para a estante",
    exact: true,
  });
  await expect(estante).toHaveCSS("background-color", "rgb(211, 80, 19)");
  expect(await riscoMarinhoBotao(estante)).toBe(true);
  await estante.hover();
  await expect(estante).toHaveCSS("background-color", "rgb(184, 70, 15)");
  expect(await riscoMarinhoBotao(estante)).toBe(true);

  await page.goto("/adocao");
  const adocao = page.getByRole("link", { name: "Adoção", exact: true });
  expect(
    await adocao.evaluate((el) => {
      const marinho = "rgb(15, 42, 72)";
      const s = getComputedStyle(el);
      return (
        s.textDecorationLine.includes("underline") &&
        s.textDecorationColor === marinho &&
        parseFloat(s.textDecorationThickness) >= 1.5
      );
    }),
  ).toBe(true);
  await adocao.hover();
  expect(
    await adocao.evaluate((el) => {
      const marinho = "rgb(15, 42, 72)";
      const s = getComputedStyle(el);
      return (
        s.textDecorationLine.includes("underline") &&
        s.textDecorationColor === marinho &&
        parseFloat(s.textDecorationThickness) >= 1.5
      );
    }),
  ).toBe(true);
});

test("compacto e histerese em 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  await page.evaluate(() => window.scrollTo(0, 120));
  const header = page.locator(".site-cabecalho");
  let box = await header.boundingBox();
  expect(box!.y).toBeGreaterThanOrEqual(0);
  expect(box!.y).toBeLessThanOrEqual(1);
  expect(box!.height).toBeGreaterThanOrEqual(53);
  expect(box!.height).toBeLessThanOrEqual(59);
  await expect(page.locator(".faixa-topo")).toBeHidden();
  await expect(page.locator("#botao-doar")).toBeVisible();

  await page.evaluate(() => window.scrollTo(0, 40));
  box = await header.boundingBox();
  expect(box!.height).toBeGreaterThanOrEqual(53);
  expect(box!.height).toBeLessThanOrEqual(59);

  await page.evaluate(() => window.scrollTo(0, 10));
  await expect
    .poll(async () => (await header.boundingBox())?.height ?? 0)
    .toBeGreaterThanOrEqual(144);
  box = await header.boundingBox();
  expect(box!.height).toBeLessThanOrEqual(148);
});

test("dropdown Doar em 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 120));

  const botao = page.locator("#botao-doar");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
  await expect(botao).toHaveAttribute("aria-controls", "painel-doar");
  await expect(botao).toHaveAttribute("aria-haspopup", "true");

  await botao.click();
  await expect(botao).toHaveAttribute("aria-expanded", "true");
  const painel = page.locator("#painel-doar");
  await expect(painel).toBeVisible();
  await expect(painel.getByText("Qualquer valor ajuda")).toBeVisible();
  await expect(painel.getByText("Livros parados viram cuidado")).toBeVisible();
  await expect(
    painel.getByRole("link", { name: /Doar via PIX/ }),
  ).toHaveAttribute("href", "/doar");
  await expect(
    painel.getByRole("link", { name: /Doar livros/ }),
  ).toHaveAttribute("href", "/doar-livros");

  await page.keyboard.press("Escape");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
  await expect(botao).toBeFocused();

  await botao.click();
  await page.locator("main").click({ position: { x: 200, y: 400 } });
  await expect(botao).toHaveAttribute("aria-expanded", "false");

  await botao.focus();
  await botao.press("Enter");
  await expect(botao).toHaveAttribute("aria-expanded", "true");

  await painel.getByRole("link", { name: /Doar livros/ }).focus();
  await page.keyboard.press("Tab");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
});

test("CLS ao compactar", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const antes = await page.evaluate(() => {
    const h1 = document.querySelector("main h1");
    if (!h1) throw new Error("h1 ausente");
    const r = h1.getBoundingClientRect();
    return r.top + window.scrollY;
  });

  await page.evaluate(() => window.scrollTo(0, 120));

  const depois = await page.evaluate(() => {
    const h1 = document.querySelector("main h1");
    if (!h1) throw new Error("h1 ausente");
    const r = h1.getBoundingClientRect();
    return r.top + window.scrollY;
  });

  expect(Math.abs(depois - antes)).toBeLessThanOrEqual(1);
});

test("reduced motion desliga transição", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 120));

  for (const sel of [".site-cabecalho", ".faixa-topo", ".marca img"]) {
    const dur = await page
      .locator(sel)
      .first()
      .evaluate((el) => {
        const t = getComputedStyle(el).transitionDuration;
        return t;
      });
    expect(dur.split(",").every((d) => d.trim() === "0s")).toBe(true);
  }
});

test("sem JavaScript mostra faixa e botões", async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "Doe via PIX" }).first(),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Quero doar livros" }).first(),
  ).toBeVisible();
  await expect(page.locator("#botao-doar")).toBeHidden();
  await context.close();
});

test("mobile 390 — menu, rolagem e header", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const header = page.locator(".site-cabecalho");
  let h = await header.boundingBox();
  expect(h!.height).toBeLessThanOrEqual(140);

  const botao = page.locator("#botao-menu");
  await botao.click();
  await expect(botao).toHaveAttribute("aria-expanded", "true");
  const menu = page.locator("#menu-principal");
  await expect(menu.getByRole("link", { name: "Como doar" })).toHaveCount(0);
  await expect(
    menu.getByRole("link", { name: "Ir para a estante", exact: true }),
  ).toBeVisible();
  for (const label of [
    "Animais ajudados",
    "Adoção",
    "Transparência",
    "Contato",
  ]) {
    await expect(
      menu.getByRole("link", { name: label, exact: true }),
    ).toBeVisible();
  }
  const nomes = await page.locator("#menu-principal a").evaluateAll((els) =>
    els
      .filter((el) => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return (
          r.width > 0 &&
          r.height > 0 &&
          cs.display !== "none" &&
          cs.visibility !== "hidden"
        );
      })
      .map((el) => (el.textContent ?? "").replace(/\s+/g, " ").trim()),
  );
  expect(nomes[0]).toMatch(/^Ir para a estante/);
  await expect(
    menu.getByRole("link", { name: "Doe via PIX", exact: true }),
  ).toBeVisible();
  await expect(
    menu.getByRole("link", { name: "Quero doar livros" }),
  ).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
  await expect(botao).toBeFocused();

  await page.evaluate(() => window.scrollTo(0, 500));
  h = await header.boundingBox();
  expect(h!.y).toBeLessThan(0);

  await semRolagemHorizontal(page);
});

test("sem rolagem horizontal em 1024 e 1440", async ({ page }) => {
  for (const vp of [
    { width: 1024, height: 800 },
    { width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(vp);
    await page.goto("/");
    await semRolagemHorizontal(page);
  }
});

test("GET /doar-livros 200", async ({ page }) => {
  const res = await page.goto("/doar-livros");
  expect(res?.status()).toBe(200);
});
