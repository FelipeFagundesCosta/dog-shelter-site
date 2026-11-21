import { test, expect } from "@playwright/test";

async function distancia(
  page: import("@playwright/test").Page,
  anterior: string,
  proximo: string,
): Promise<number> {
  return page.evaluate(
    ([selAnt, selProx]) => {
      const a = document.querySelector(selAnt);
      const p = document.querySelector(selProx);
      if (!a || !p) return -1;
      return p.getBoundingClientRect().top - a.getBoundingClientRect().bottom;
    },
    [anterior, proximo] as [string, string],
  );
}

const viewports = [
  { width: 1440, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
] as const;

for (const vp of viewports) {
  test(`folga doar-livros @ ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await page.goto("/doar-livros");
    const referencia = await distancia(
      page,
      ".pagina-doar-livros .passo-card:last-of-type",
      ".pagina-doar-livros .par-caixas",
    );
    const d2 = await distancia(
      page,
      ".pagina-doar-livros .par-caixas",
      ".pagina-doar-livros .cartao",
    );
    const d3 = await distancia(
      page,
      ".pagina-doar-livros .cartao",
      ".pagina-doar-livros .megafone-box",
    );
    expect(referencia).toBeGreaterThan(0);
    expect(d2).toBeGreaterThan(0);
    expect(d3).toBeGreaterThan(0);
    expect(Math.abs(d2 - referencia)).toBeLessThanOrEqual(2);
    expect(Math.abs(d3 - referencia)).toBeLessThanOrEqual(2);
  });
}
