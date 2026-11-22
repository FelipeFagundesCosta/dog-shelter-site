import { test, expect } from "@playwright/test";

const viewports = [
  { width: 1440, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
] as const;

const navHrefs = [
  "/admin/livros",
  "/admin/caes",
  "/admin/transparencia",
  "/admin/equipe",
  "/admin/configuracoes",
  "/admin/historico",
] as const;

async function entrarPainel(page: import("@playwright/test").Page) {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
}

for (const vp of viewports) {
  test(`miolo do painel @ ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await entrarPainel(page);
    await expect(page.locator("h1")).toHaveText("Painel");
    await expect(page.getByText("Resumo do que está cadastrado.")).toBeVisible();
    await expect(page.locator('[data-resumo="livros"]')).toHaveText("4");
    await expect(page.locator('[data-resumo="caes"]')).toHaveText("4");
    await expect(page.locator('[data-resumo="lancamentos"]')).toHaveText("3");
    expect(await page.locator("main a").count()).toBe(0);
    expect(await page.locator("ul.atalhos").count()).toBe(0);
    const ok = await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
    );
    expect(ok).toBe(true);
    if (vp.width === 1440) {
      const hrefs = await page.locator(".admin-nav-desktop a").evaluateAll((els) =>
        els.map((a) => (a as HTMLAnchorElement).href.replace(/^.*\/\/[^/]+/, "")),
      );
      expect(hrefs).toEqual([...navHrefs]);
    }
  });
}