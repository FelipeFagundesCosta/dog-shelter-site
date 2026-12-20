import { expect, test, type Locator, type Page } from "@playwright/test";

const LARANJA = "rgb(211, 80, 19)";
const LARANJA_ESCURO = "rgb(184, 70, 15)";
const LARANJA_TINTA = "rgb(161, 60, 13)";
const BRANCO = "rgb(255, 255, 255)";
const PESSEGO = "rgb(248, 206, 153)";

const LINKS = [
  "Animais ajudados",
  "Adoção",
  "Transparência",
  "Contato",
] as const;

async function semRolagemHorizontal(page: Page) {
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

function botao(page: Page) {
  return page.getByRole("link", { name: "Ir para a estante", exact: true });
}

async function iconeDepoisDoTexto(locator: Locator) {
  return locator.evaluate((el) => {
    const svg = el.querySelector("svg");
    const text = [...el.childNodes].find(
      (n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? "").trim(),
    );
    if (!svg || !text) return null;
    const range = document.createRange();
    range.selectNodeContents(text);
    const tr = range.getBoundingClientRect();
    const sr = svg.getBoundingClientRect();
    return {
      gap: sr.left - tr.right,
      w: sr.width,
      h: sr.height,
      svgDepois: sr.left >= tr.right - 1,
    };
  });
}

async function riscoMarinho(locator: Locator) {
  return locator.evaluate((el) => {
    const marinho = "rgb(15, 42, 72)";
    const self = getComputedStyle(el);
    const underline =
      self.textDecorationLine.includes("underline") &&
      parseFloat(self.textDecorationThickness) >= 1.5 &&
      parseFloat(self.textDecorationThickness) <= 2.5 &&
      self.textDecorationColor === marinho;
    const after = getComputedStyle(el, "::after");
    const faixa =
      after.content !== "none" &&
      after.content !== "normal" &&
      Math.abs(parseFloat(after.height) - 2) < 0.6 &&
      after.backgroundColor === marinho;
    return underline || faixa;
  });
}

function contraste(fg: string, bg: string) {
  const nums = (cor: string) =>
    cor
      .match(/\d+/g)!
      .slice(0, 3)
      .map((n) => Number(n));
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const L = (cor: string) => {
    const [r, g, b] = nums(cor);
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  };
  const a = L(fg);
  const b = L(bg);
  const claro = Math.max(a, b);
  const escuro = Math.min(a, b);
  return (claro + 0.05) / (escuro + 0.05);
}

test("some «A estante» e o livro fica depois do texto", async ({ page }) => {
  for (const width of [1440, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(
      page.getByRole("link", { name: "A estante", exact: true }),
    ).toHaveCount(0);
    await expect(page.locator(".nav-estante")).toHaveCount(0);
    const link = botao(page);
    await expect(link).toHaveCount(1);
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "/catalogo");
    const icone = await iconeDepoisDoTexto(link);
    expect(icone).not.toBeNull();
    expect(icone!.svgDepois).toBe(true);
    expect(icone!.w).toBeGreaterThanOrEqual(15);
    expect(icone!.w).toBeLessThanOrEqual(17);
    expect(icone!.h).toBeGreaterThanOrEqual(15);
    expect(icone!.h).toBeLessThanOrEqual(17);
  }
});

test("no topo o botão fica à direita e a barra mantém a altura", async ({
  page,
}) => {
  for (const [width, minH, maxH] of [
    [1440, 144, 148],
    [1024, 128, 132],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const header = page.locator(".site-cabecalho");
    const hb = await header.boundingBox();
    expect(hb!.height).toBeGreaterThanOrEqual(minH);
    expect(hb!.height).toBeLessThanOrEqual(maxH);

    const caes = page.getByRole("link", {
      name: "Animais ajudados",
      exact: true,
    });
    const contato = page.getByRole("link", { name: "Contato", exact: true });
    const link = botao(page);
    await expect(link).toBeVisible();
    const cb = await caes.boundingBox();
    const tb = await contato.boundingBox();
    const eb = await link.boundingBox();
    expect(eb!.x).toBeGreaterThan(tb!.x + tb!.width - 1);
    const meio = (cb!.x + tb!.x + tb!.width) / 2;
    expect(Math.abs(meio - width / 2)).toBeLessThanOrEqual(16);
    await expect(page.locator("#menu-principal")).toContainText(LINKS[0]);
  }
});

test("a caixa copiada de «Quero doar livros» não muda na estante", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/adocao");
  const link = botao(page);
  const livros = page.locator(".btn-faixa-livros");
  await expect(link).toBeVisible();
  const props = [
    "backgroundColor",
    "color",
    "height",
    "paddingTop",
    "paddingRight",
    "paddingBottom",
    "paddingLeft",
    "borderTopLeftRadius",
    "borderTopWidth",
    "borderTopStyle",
    "borderTopColor",
    "fontWeight",
    "fontSize",
  ] as const;
  const ler = (el: Element) => {
    const s = getComputedStyle(el);
    return {
      backgroundColor: s.backgroundColor,
      color: s.color,
      height: s.height,
      paddingTop: s.paddingTop,
      paddingRight: s.paddingRight,
      paddingBottom: s.paddingBottom,
      paddingLeft: s.paddingLeft,
      borderTopLeftRadius: s.borderTopLeftRadius,
      borderTopWidth: s.borderTopWidth,
      borderTopStyle: s.borderTopStyle,
      borderTopColor: s.borderTopColor,
      fontWeight: s.fontWeight,
      fontSize: s.fontSize,
    };
  };
  const estante = await link.evaluate(ler);
  const faixa = await livros.evaluate(ler);
  for (const prop of props) {
    expect(estante[prop], prop).toBe(faixa[prop]);
  }
  expect(estante.backgroundColor).toBe(LARANJA);
  expect(estante.color).toBe(BRANCO);
  expect(estante.backgroundColor).not.toBe(LARANJA_TINTA);

  const livro = await iconeDepoisDoTexto(link);
  const coracao = await iconeDepoisDoTexto(livros);
  expect(livro).not.toBeNull();
  expect(coracao).not.toBeNull();
  expect(Math.abs(livro!.gap - coracao!.gap)).toBeLessThanOrEqual(1);
  expect(Math.abs(livro!.w - coracao!.w)).toBeLessThanOrEqual(1);

  await livros.hover();
  await expect(livros).toHaveCSS("background-color", LARANJA_ESCURO);
  await link.hover();
  await expect(link).toHaveCSS("background-color", LARANJA_ESCURO);

  await page.goto("/catalogo");
  await expect(botao(page)).toHaveCSS("background-color", LARANJA);
  await expect(botao(page)).toHaveCSS("color", BRANCO);
});

test("página atual usa risco marinho de 2 px sem crescer a barra", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/adocao");
  const fora = await page.locator(".site-cabecalho").boundingBox();
  const adocao = page.getByRole("link", { name: "Adoção", exact: true });
  await expect(adocao).toHaveAttribute("aria-current", "page");
  expect(await riscoMarinho(adocao)).toBe(true);
  await expect(adocao).not.toHaveCSS("background-color", PESSEGO);
  await expect(botao(page)).not.toHaveAttribute("aria-current", "page");

  await page.goto("/catalogo");
  const link = botao(page);
  await expect(link).toHaveAttribute("aria-current", "page");
  await expect(link).toHaveCSS("background-color", LARANJA);
  expect(await riscoMarinho(link)).toBe(true);
  const dentro = await page.locator(".site-cabecalho").boundingBox();
  expect(dentro!.height).toBeGreaterThanOrEqual(144);
  expect(dentro!.height).toBeLessThanOrEqual(148);
  expect(Math.abs(dentro!.height - fora!.height)).toBeLessThanOrEqual(1);

  await page.goto("/catalogo/CQ-0001");
  await expect(botao(page)).toHaveAttribute("aria-current", "page");
  expect(await riscoMarinho(botao(page))).toBe(true);
});

test("rolado o botão fica à esquerda de Doar com a mesma altura", async ({
  page,
}) => {
  for (const [width, minH, maxH] of [
    [1440, 53, 59],
    [1024, 50, 54],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/adocao");
    await page.evaluate(() => window.scrollTo(0, 120));
    const header = page.locator(".site-cabecalho");
    const hb = await header.boundingBox();
    expect(hb!.y).toBeGreaterThanOrEqual(0);
    expect(hb!.y).toBeLessThanOrEqual(1);
    expect(hb!.height).toBeGreaterThanOrEqual(minH);
    expect(hb!.height).toBeLessThanOrEqual(maxH);

    const link = botao(page);
    const doar = page.locator("#botao-doar");
    await expect(link).toBeVisible();
    await expect(doar).toBeVisible();
    const eb = await link.boundingBox();
    const db = await doar.boundingBox();
    expect(eb!.x + eb!.width).toBeLessThanOrEqual(db!.x + 1);
    const gap = db!.x - (eb!.x + eb!.width);
    expect(gap).toBeGreaterThanOrEqual(4);
    expect(gap).toBeLessThanOrEqual(16);
    expect(Math.abs(eb!.height - db!.height)).toBeLessThanOrEqual(1);
    expect(eb!.height).toBeGreaterThanOrEqual(35);
    expect(eb!.height).toBeLessThanOrEqual(37);
    const corLink = await link.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    const corDoar = await doar.evaluate(
      (el) => getComputedStyle(el).backgroundColor,
    );
    expect(corLink).toBe(corDoar);
    expect(corLink).toBe(LARANJA);
  }
});

test("cabe em uma linha sem rolagem horizontal", async ({ page }) => {
  for (const width of [1024, 1100, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const rolado of [false, true]) {
      await page.goto("/");
      if (rolado) await page.evaluate(() => window.scrollTo(0, 120));
      const alvos = [
        ...LINKS.map((nome) =>
          page.getByRole("link", { name: nome, exact: true }),
        ),
        botao(page),
      ];
      for (const alvo of alvos) {
        const info = await alvo.evaluate((el) => ({
          nowrap: getComputedStyle(el).whiteSpace,
          h: el.getBoundingClientRect().height,
        }));
        expect(info.nowrap).toBe("nowrap");
        expect(info.h).toBeLessThanOrEqual(40);
      }
      await semRolagemHorizontal(page);
    }
  }
});

test("no celular o botão abre o menu e Esc fecha", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/adocao");
  const menuBtn = page.locator("#botao-menu");
  await menuBtn.click();
  await expect(menuBtn).toHaveAttribute("aria-expanded", "true");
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
  expect(nomes.slice(1, 5)).toEqual([...LINKS]);
  expect(nomes.at(-2)).toBe("Doe via PIX");
  expect(nomes.at(-1)).toMatch(/^Quero doar livros/);

  const link = botao(page);
  await expect(link).toHaveCSS("background-color", LARANJA);
  await expect(link).not.toHaveCSS("background-color", LARANJA_TINTA);
  const icone = await iconeDepoisDoTexto(link);
  expect(icone!.svgDepois).toBe(true);

  const adocao = page.getByRole("link", { name: "Adoção", exact: true });
  expect(await riscoMarinho(adocao)).toBe(true);

  await page.keyboard.press("Escape");
  await expect(menuBtn).toHaveAttribute("aria-expanded", "false");
  await expect(menuBtn).toBeFocused();
  await semRolagemHorizontal(page);
});

test("contraste do branco sobre o laranja permanece texto grande", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(botao(page)).toBeVisible();
  const cs = await botao(page).evaluate((el) => {
    const s = getComputedStyle(el);
    return {
      backgroundColor: s.backgroundColor,
      color: s.color,
      fontSize: s.fontSize,
      fontWeight: s.fontWeight,
    };
  });
  expect(cs.backgroundColor).toBe(LARANJA);
  expect(cs.color).toBe(BRANCO);
  expect(parseFloat(cs.fontSize)).toBeGreaterThanOrEqual(18.66);
  expect(Number(cs.fontWeight)).toBeGreaterThanOrEqual(700);
  const razao = contraste(cs.color, cs.backgroundColor);
  expect(razao).toBeGreaterThan(4.2);
  expect(razao).toBeLessThan(4.4);
});

test("sem JavaScript o botão segue na barra e Doar compacto não aparece", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(botao(page)).toBeVisible();
  await expect(page.locator("#botao-doar")).toBeHidden();
  await context.close();
});
