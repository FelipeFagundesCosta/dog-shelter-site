import { execSync } from "node:child_process";
import { test, expect } from "@playwright/test";

const tituloLongo =
  "Um título comprido de propósito para alinhar a fileira (exemplo)";

// 019: o carrossel mostra só o último livro disponível de cada categoria.
// Durante estes testes, o livro de título longo (CQ-0004) vira o último Romance.
function sql(comando: string) {
  execSync(
    `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "${comando}"`,
    { stdio: "pipe" },
  );
}

test.beforeAll(() => {
  sql("UPDATE livros SET numero = 950 WHERE id = 'e2e-l4'");
});

test.afterAll(() => {
  sql("UPDATE livros SET numero = 4 WHERE id = 'e2e-l4'");
});

test("fios alinhados e título longo visível em 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(
    page.locator(
      ".carrossel-estante .carrossel-item:not([data-clone='1']) .titulo-livro a",
      { hasText: tituloLongo },
    ),
  ).toBeVisible();
  const fios = page.locator(
    ".carrossel-estante .carrossel-item:not([data-clone='1']) .fio-card",
  );
  const n = await fios.count();
  expect(n).toBeGreaterThanOrEqual(2);
  const tops: number[] = [];
  for (let i = 0; i < n; i++) {
    const box = await fios.nth(i).boundingBox();
    if (box) tops.push(box.y);
  }
  const min = Math.min(...tops);
  const max = Math.max(...tops);
  expect(max - min).toBeLessThanOrEqual(1);
});

test("dois primeiros cartões alinhados em 768", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/");
  const fios = page
    .locator(
      ".carrossel-estante .carrossel-item:not([data-clone='1']) .fio-card",
    )
    .first();
  const segundo = page
    .locator(
      ".carrossel-estante .carrossel-item:not([data-clone='1']) .fio-card",
    )
    .nth(1);
  const a = await fios.boundingBox();
  const b = await segundo.boundingBox();
  expect(a).not.toBeNull();
  expect(b).not.toBeNull();
  expect(Math.abs(a!.y - b!.y)).toBeLessThanOrEqual(1);
});

test("cartão em linha e título visível em 390", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const card = page
    .locator(
      ".carrossel-estante .carrossel-item:not([data-clone='1']) .livro-card",
    )
    .first();
  const flexDir = await card.evaluate(
    (el) => getComputedStyle(el).flexDirection,
  );
  expect(flexDir).toBe("row");
  await expect(
    page.locator(
      ".carrossel-estante .carrossel-item:not([data-clone='1']) .titulo-livro a",
      { hasText: tituloLongo },
    ),
  ).toBeVisible();
});
