import { test, expect } from "@playwright/test";

const pessego = "rgb(248, 206, 153)";

const viewports = [
  { width: 1440, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
] as const;

const rotasAdmin = [
  "/admin",
  "/admin/livros",
  "/admin/livros/novo",
  "/admin/animais",
  "/admin/animais/novo",
  "/admin/transparencia",
  "/admin/equipe",
  "/admin/configuracoes",
  "/admin/historico",
] as const;

function parseRgb(color: string): [number, number, number] | null {
  const m = color.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function luminance(rgb: [number, number, number]): number {
  const srgb = rgb.map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * srgb[0]! + 0.7152 * srgb[1]! + 0.0722 * srgb[2]!;
}

function contrastRatio(fg: string, bg: string): number {
  const f = parseRgb(fg);
  const b = parseRgb(bg);
  if (!f || !b) return 0;
  const l1 = luminance(f);
  const l2 = luminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function pesoNumerico(peso: string): number {
  if (peso === "bold") return 700;
  if (peso === "normal") return 400;
  const n = Number(peso);
  return Number.isFinite(n) ? n : 400;
}

async function fundoEfetivo(
  el: import("@playwright/test").Locator,
): Promise<string> {
  return el.evaluate((node) => {
    let cur: Element | null = node;
    while (cur) {
      const bg = getComputedStyle(cur).backgroundColor;
      if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
        return bg;
      }
      cur = cur.parentElement;
    }
    return "rgb(255, 255, 255)";
  });
}

async function assertContraste(btn: import("@playwright/test").Locator) {
  const info = await btn.evaluate((el) => {
    const cs = getComputedStyle(el);
    return {
      color: cs.color,
      fontSize: Number.parseFloat(cs.fontSize),
      fontWeight: cs.fontWeight,
      classes: el.className,
    };
  });
  const classes = String(info.classes);
  const bg = await fundoEfetivo(btn);
  const grande = info.fontSize >= 19 && pesoNumerico(info.fontWeight) >= 700;
  const minimo = grande ? 3 : 4.5;
  expect(contrastRatio(info.color, bg)).toBeGreaterThanOrEqual(minimo);
  if (classes.includes("btn-prim") || classes.includes("btn-marinho")) {
    expect(info.color).toBe("rgb(255, 255, 255)");
  }
  if (classes.includes("btn-prim")) {
    expect(info.fontSize).toBeGreaterThanOrEqual(19);
    expect(pesoNumerico(info.fontWeight)).toBeGreaterThanOrEqual(700);
  }
}

async function fundoDoBotao(btn: import("@playwright/test").Locator) {
  return btn.evaluate((el) => getComputedStyle(el).backgroundColor);
}

async function corDoBotao(btn: import("@playwright/test").Locator) {
  return btn.evaluate((el) => getComputedStyle(el).color);
}

async function entrarPainel(page: import("@playwright/test").Page) {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
}

for (const vp of viewports) {
  test(`Sair legível @ ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await entrarPainel(page);
    const sair = page.getByRole("link", { name: "Sair" });
    await expect(sair).toHaveAttribute("href", "/admin/sair");
    expect(await sair.evaluate((el) => getComputedStyle(el).color)).toBe(
      pessego,
    );
    await sair.focus();
    const outline = await sair.evaluate(
      (el) => getComputedStyle(el).outlineStyle,
    );
    expect(outline).not.toBe("none");
    await assertContraste(sair);
    await sair.hover();
    await assertContraste(sair);
    await sair.focus();
    await assertContraste(sair);
  });
}

for (const vp of viewports) {
  for (const rota of rotasAdmin) {
    test(`botões admin ${rota} @ ${vp.width}px`, async ({ page }) => {
      await page.setViewportSize(vp);
      await page.goto(rota);
      await expect(page.locator(".admin-corpo")).toBeVisible({
        timeout: 90_000,
      });
      const botoes = page
        .locator("a.btn, button.btn")
        .filter({ hasText: /.+/ });
      const n = await botoes.count();
      for (let i = 0; i < n; i++) {
        const btn = botoes.nth(i);
        if (!(await btn.isVisible())) continue;
        await assertContraste(btn);
        await btn.hover();
        await assertContraste(btn);
        await btn.focus();
        await assertContraste(btn);
      }
    });
  }
}

test("clicar em Sair volta para a home pública", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await entrarPainel(page);
  await page.getByRole("link", { name: "Sair" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".site-cabecalho")).toBeVisible();
  const body = await page.locator("body").innerText();
  expect(body).not.toContain("Invalid Host header");
});

for (const vp of viewports) {
  test(`primário conserva o laranja da Opção A @ ${vp.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(vp);
    await page.goto("/admin/transparencia");
    await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
    const incluir = page.getByRole("button", { name: "Incluir" });
    expect(await corDoBotao(incluir)).toBe("rgb(255, 255, 255)");
    expect(await fundoDoBotao(incluir)).toBe("rgb(211, 80, 19)");
    await incluir.hover();
    expect(await fundoDoBotao(incluir)).toBe("rgb(184, 70, 15)");
    expect(await corDoBotao(incluir)).toBe("rgb(255, 255, 255)");
    await page.mouse.move(0, 0);
    await incluir.focus();
    expect(await fundoDoBotao(incluir)).toBe("rgb(211, 80, 19)");

    await page.goto("/admin/configuracoes");
    await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
    const salvar = page.getByRole("button", { name: "Salvar" });
    expect(await corDoBotao(salvar)).toBe("rgb(255, 255, 255)");
    expect(await fundoDoBotao(salvar)).toBe("rgb(211, 80, 19)");
    await salvar.hover();
    expect(await fundoDoBotao(salvar)).toBe("rgb(184, 70, 15)");
    await page.mouse.move(0, 0);
    await salvar.focus();
    expect(await fundoDoBotao(salvar)).toBe("rgb(211, 80, 19)");
  });
}
