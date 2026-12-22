import { test, expect, type Page } from "@playwright/test";

async function conferirCartao(page: Page, seletor: string) {
  const card = page.locator(seletor).first();
  await expect(card).toBeVisible();
  const nome = card.locator(".nome a");
  const href = await nome.getAttribute("href");
  expect(href).toMatch(/^\/animais\//);
  const foto = card.locator("a.foto-link");
  await expect(foto).toHaveAttribute("href", href!);
  await expect(foto).toHaveAttribute("tabindex", "-1");
  await expect(foto).toHaveAttribute("aria-hidden", "true");
  // só um link acessível com o nome do animal (o link da foto fica escondido)
  await expect(card.getByRole("link")).toHaveCount(1);
  const cursor = await foto.evaluate((el) => getComputedStyle(el).cursor);
  expect(cursor).toBe("pointer");
  return { card, foto, href: href! };
}

for (const [pagina, seletor] of [
  ["/animais", ".cao-card"],
  ["/adocao", ".cao-card"],
  ["/", ".carrossel-caes .carrossel-item:not([data-clone]) .cao-card"],
] as const) {
  test(`clicar na foto do cartão em ${pagina} abre a página do animal`, async ({
    page,
  }) => {
    await page.goto(pagina);
    const { foto, href } = await conferirCartao(page, seletor);
    await foto.scrollIntoViewIfNeeded();
    await foto.click();
    await expect(page).toHaveURL(new RegExp(href.replace(/\//g, "\\/") + "$"));
    await expect(page.locator("h1")).toBeVisible();
  });
}

test("link da foto não entra na ordem de tabulação", async ({ page }) => {
  await page.goto("/animais");
  const card = page.locator(".cao-card").first();
  await card.locator(".nome a").focus();
  await page.keyboard.press("Shift+Tab");
  const ativo = await page.evaluate(() =>
    document.activeElement?.classList.contains("foto-link"),
  );
  expect(ativo).toBe(false);
  await page.keyboard.press("Tab");
  await expect(card.locator(".nome a")).toBeFocused();
  await page.keyboard.press("Tab");
  const depois = await page.evaluate(() =>
    document.activeElement?.classList.contains("foto-link"),
  );
  expect(depois).toBe(false);
});
