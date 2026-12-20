import { expect, test } from "@playwright/test";

async function entrarPainel(page: import("@playwright/test").Page) {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
}

test("autor da ficha maior que 20px e menor que o titulo", async ({ page }) => {
  for (const largura of [
    { width: 1440, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(largura);
    await page.goto("/catalogo/CQ-0001");
    const autor = page.locator(".autor-ficha");
    const titulo = page.locator(".ficha-livro h1");
    await expect(autor).toBeVisible();
    const tamAutor = await autor.evaluate((el) =>
      Number.parseFloat(getComputedStyle(el).fontSize),
    );
    const tamTitulo = await titulo.evaluate((el) =>
      Number.parseFloat(getComputedStyle(el).fontSize),
    );
    expect(tamAutor).toBeGreaterThan(20);
    expect(tamAutor).toBeLessThan(tamTitulo);
  }
});

test("admin lista Transporte e Hospedagem", async ({ page }) => {
  await entrarPainel(page);
  await page.goto("/admin/transparencia");
  await expect(
    page.locator('#categoria option[value="transporte"]'),
  ).toHaveText("Transporte");
  await expect(
    page.locator('#categoria option[value="hospedagem"]'),
  ).toHaveText("Hospedagem");
});

test("lanca Transporte e Hospedagem e ve nas barras publicas", async ({
  page,
}) => {
  await entrarPainel(page);
  await page.goto("/admin/transparencia");

  await page.locator("#ano").fill("2025");
  await page.locator("#mes").fill("3");
  await page.locator("#categoria").selectOption("transporte");
  await page.locator("#descricao").fill("Frete CQ-020 (exemplo)");
  await page.locator("#valor").fill("15");
  await page.getByRole("button", { name: "Incluir" }).click();
  await page.waitForURL("**/admin/transparencia");

  await page.locator("#ano").fill("2025");
  await page.locator("#mes").fill("3");
  await page.locator("#categoria").selectOption("hospedagem");
  await page.locator("#descricao").fill("Lar temporario CQ-020 (exemplo)");
  await page.locator("#valor").fill("25");
  await page.getByRole("button", { name: "Incluir" }).click();
  await page.waitForURL("**/admin/transparencia");

  await page.goto("/transparencia");
  await expect(
    page.locator("main").getByText("Transporte", { exact: true }).first(),
  ).toBeVisible();
  await expect(
    page.locator("main").getByText("Hospedagem", { exact: true }).first(),
  ).toBeVisible();
});

test("categoria invalida no painel responde 400", async ({ page, request }) => {
  await entrarPainel(page);
  await page.goto("/admin/transparencia");
  const csrf = await page
    .locator("form.form-lancamento input[name='csrf']")
    .inputValue();
  const cookies = (await page.context().cookies())
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");
  const post = await request.post("/admin/transparencia", {
    form: {
      csrf,
      ano: "2025",
      mes: "3",
      categoria: "invalida",
      descricao: "Nao deve gravar CQ-020",
      valor: "10",
    },
    headers: { cookie: cookies },
  });
  expect(post.status()).toBe(400);
  await page.goto("/admin/transparencia");
  await expect(page.getByText("Nao deve gravar CQ-020")).toHaveCount(0);
});
