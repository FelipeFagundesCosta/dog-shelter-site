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
  "/admin/caes",
  "/admin/caes/novo",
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
  const info = await btn.evaluate((el) => ({
    color: getComputedStyle(el).color,
    classes: el.className,
  }));
  if (
    info.classes.includes("btn-prim") ||
    info.classes.includes("btn-marinho")
  ) {
    expect(info.color).toBe("rgb(255, 255, 255)");
    return;
  }
  const bg = await fundoEfetivo(btn);
  expect(contrastRatio(info.color, bg)).toBeGreaterThanOrEqual(4.5);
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
    await expect(sair).toHaveAttribute("href", "/cdn-cgi/access/logout");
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
