import { test, expect } from "@playwright/test";

const PALETA = new Set([
  "#f9e9c8",
  "#fbf3e2",
  "#f2dcb5",
  "#0f2a48",
  "#16335c",
  "#284c7a",
  "#d35013",
  "#b8460f",
  "#a13c0d",
  "#f8ce99",
  "#eaa526",
  "#f7f7f2",
  "#ffffff",
  "#0b2046",
  "#5e7a5a",
  "#8c3b2e",
  "#2e2e2e",
]);

function paraHex(valor: string): string | null {
  const t = valor.trim().toLowerCase();
  if (t === "transparent" || t === "rgba(0, 0, 0, 0)") return "transparent";
  const m = t.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
  if (!m) return null;
  const h = (n: number) => n.toString(16).padStart(2, "0");
  return `#${h(Number(m[1]))}${h(Number(m[2]))}${h(Number(m[3]))}`;
}

const rotas = [
  "/",
  "/catalogo",
  "/contato",
  "/doar",
  "/doar-livros",
  "/caes",
  "/transparencia",
  "/privacidade",
  "/pagina-que-nao-existe",
  "/admin/login",
];

const larguras: Array<[number, number]> = [
  [390, 844],
  [768, 1024],
  [1440, 900],
];

for (const rota of rotas) {
  for (const [w, h] of larguras) {
    test(`fidelidade ${rota} ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto(rota);
      const overflow = await page.evaluate(() => {
        const el = document.documentElement;
        return el.scrollWidth <= el.clientWidth + 1;
      });
      expect(overflow).toBe(true);

      const samples = page
        .locator("body *")
        .filter({ hasNot: page.locator("[hidden]") });
      const total = Math.min(await samples.count(), 200);
      for (let i = 0; i < total; i++) {
        const el = samples.nth(i);
        const visivel = await el.isVisible().catch(() => false);
        if (!visivel) continue;
        const tag = await el.evaluate((n) => n.tagName);
        if (
          [
            "INPUT",
            "BUTTON",
            "SCRIPT",
            "STYLE",
            "SVG",
            "PATH",
            "LINE",
            "CIRCLE",
            "POLYGON",
            "IMG",
            "ELLIPSE",
            "HR",
          ].includes(tag)
        ) {
          continue;
        }
        const estilos = await el.evaluate((node) => {
          const cs = getComputedStyle(node);
          const borda = parseFloat(cs.borderTopWidth) > 0;
          return {
            color: cs.color,
            backgroundColor: cs.backgroundColor,
            borderColor: borda ? cs.borderTopColor : "",
            font: cs.fontFamily,
            texto: (node.textContent ?? "").trim().length > 0,
          };
        });
        for (const prop of [
          estilos.color,
          estilos.backgroundColor,
          estilos.borderColor,
        ]) {
          if (!prop) continue;
          const hex = paraHex(prop);
          if (hex && hex !== "transparent" && !PALETA.has(hex)) {
            expect(
              PALETA.has(hex),
              `cor fora da paleta: ${hex} em ${rota}`,
            ).toBe(true);
          }
        }
        if (estilos.texto) {
          const f = estilos.font.toLowerCase();
          expect(
            f.includes("lilita one") ||
              f.includes("alegreya") ||
              f.includes("nunito"),
          ).toBe(true);
        }
      }

      if (rota === "/" && w === 1440) {
        await expect(
          page.getByRole("link", { name: "A estante", exact: true }),
        ).toBeVisible();
        await expect(
          page.getByRole("link", { name: "Quero doar livros" }),
        ).toBeVisible();
        await expect(page.locator("#botao-menu")).toBeHidden();
      }

      if (rota === "/catalogo" && w === 1440) {
        const link = page.getByRole("link", { name: "A estante", exact: true });
        await expect(link).toHaveAttribute("aria-current", "page");
      }
    });
  }
}

test("menu mobile contato", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contato");
  const botao = page.locator("header button[aria-controls]");
  await expect(botao).toBeVisible();
  await expect(botao).toHaveAttribute("aria-expanded", "false");
  await expect(
    page.getByRole("link", { name: "A estante", exact: true }),
  ).toBeHidden();
  await botao.click();
  await expect(botao).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByRole("link", { name: "A estante", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
});

test("home 1440 hero e PIX", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const pix = page.getByRole("link", { name: "Doe via PIX" });
  const count = await pix.count();
  expect(count).toBeGreaterThanOrEqual(3);
  for (let i = 0; i < count; i++) {
    await expect(pix.nth(i)).toHaveAttribute("href", "/doar");
  }
  await expect(
    page.getByText(
      "Aqui você doa, a gente vende e algum animal comunitário se beneficia!",
    ),
  ).toBeVisible();
  const painel = page.locator(".hero-painel");
  const box = await painel.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThan(200);
});

test("livro em linha 390 catalogo e home", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const rota of ["/catalogo", "/"]) {
    await page.goto(rota);
    const card = page.locator(".grade-livros .livro-card").first();
    await expect(card).toBeVisible();
    const dir = await card.evaluate((el) => getComputedStyle(el).flexDirection);
    expect(dir).toBe("row");
  }
});

test("menu mobile home", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const botao = page.locator("header button[aria-controls]");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
  await botao.click();
  await expect(botao).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
});
