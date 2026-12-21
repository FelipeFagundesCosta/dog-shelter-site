import { execSync } from "node:child_process";
import { test, expect } from "@playwright/test";

const persist = ".wrangler/e2e-state";

function sql(texto: string) {
  execSync(
    `npx wrangler d1 execute DB --local --persist-to ${persist} --command "${texto.replace(/"/g, '\\"')}"`,
    { stdio: "pipe" },
  );
}

test.describe("019 estante: vários gêneros", () => {
  test("marca dois gêneros e vê livros de qualquer um deles", async ({
    page,
  }) => {
    await page.goto("/catalogo");
    await page
      .locator('input[type="checkbox"][name="genero"][value="romance"]')
      .check();
    await page
      .locator('input[type="checkbox"][name="genero"][value="aventura"]')
      .check();
    await page.getByRole("button", { name: "Aplicar" }).click();
    await expect(page).toHaveURL(/genero=romance/);
    await expect(page).toHaveURL(/genero=aventura/);
    await expect(
      page.getByRole("heading", { name: "Vidas Secas (exemplo)" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Quixote", exact: true }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "O Cortiço" })).toHaveCount(
      0,
    );
  });

  test("URL com genero repetido marca as caixas e combina com preço", async ({
    page,
  }) => {
    await page.goto("/catalogo?genero=romance&genero=aventura&preco_min=30");
    await expect(
      page.locator('input[type="checkbox"][name="genero"][value="romance"]'),
    ).toBeChecked();
    await expect(
      page.locator('input[type="checkbox"][name="genero"][value="aventura"]'),
    ).toBeChecked();
    await expect(
      page.getByRole("heading", { name: "Quixote", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Dom Casmurro" }),
    ).toHaveCount(0);
  });

  test("busca por texto mantém os gêneros escolhidos", async ({ page }) => {
    await page.goto("/catalogo?genero=aventura");
    await page.locator('.busca-pilula input[name="q"]').fill("quixote");
    await page.locator('.busca-pilula input[name="q"]').press("Enter");
    await expect(page).toHaveURL(/genero=aventura/);
    await expect(
      page.getByRole("heading", { name: "Quixote", exact: true }),
    ).toBeVisible();
  });
});

test.describe("019 animais: dados de adoção", () => {
  test.afterAll(() => {
    sql("DELETE FROM animais WHERE id = 'e2e-019-a'");
  });

  test("cadastro grava, edição mostra e site exibe os selos", async ({
    page,
  }) => {
    await page.goto("/admin/animais/novo");
    await page.locator("#nome").fill("Mia 019 (exemplo)");
    await page.locator("#historia").fill("História 019 (exemplo)");
    await page.locator("#custeado").fill("Ração (exemplo)");
    await page.locator('input[name="publicado"]').check();
    await page.locator('input[name="disponivel_para_adocao"]').check();
    await page.locator("#idade").fill("8 meses");
    await page.locator("#porte").selectOption("p");
    await page.locator('input[name="vermifugado"]').check();
    await page.locator('input[name="vacinado"]').check();
    await page.getByRole("button", { name: "Salvar" }).click();
    await expect(page).toHaveURL(/\/admin\/animais$/);

    await page
      .getByRole("row", { name: /Mia 019/ })
      .getByRole("link", { name: "Editar animal" })
      .click();
    await expect(page.locator("#idade")).toHaveValue("8 meses");
    await expect(page.locator("#porte")).toHaveValue("p");
    await expect(page.locator('input[name="vermifugado"]')).toBeChecked();
    await expect(page.locator('input[name="vacinado"]')).toBeChecked();
    await expect(page.locator('input[name="castrado"]')).not.toBeChecked();

    await page.locator("#idade").fill("1 ano");
    await page.getByRole("button", { name: "Salvar" }).click();

    await page.goto("/adocao");
    const card = page.locator(".cao-card", { hasText: "Mia 019" });
    await expect(card.locator(".selos-adocao")).toContainText("Idade: 1 ano");
    await expect(card.locator(".selos-adocao")).toContainText("Porte P");
    await expect(card.locator(".selos-adocao")).toContainText("Vermífugo");
    await expect(card.locator(".selos-adocao")).toContainText("Vacinado");
    await expect(card.locator(".selos-adocao")).not.toContainText("Castrado");

    const href = await card.locator(".nome a").getAttribute("href");
    await page.goto(href!);
    await expect(page.locator(".selos-adocao")).toContainText("Idade: 1 ano");
  });

  test("idade longa é recusada com 400", async ({ page }) => {
    await page.goto("/admin/animais/novo");
    await page
      .locator("#idade")
      .evaluate((el) => el.removeAttribute("maxlength"));
    await page.locator("#nome").fill("Erro 019");
    await page.locator("#historia").fill("h");
    await page.locator("#custeado").fill("c");
    await page.locator("#idade").fill("x".repeat(41));
    const [resp] = await Promise.all([
      page.waitForResponse((r) => r.request().method() === "POST"),
      page.getByRole("button", { name: "Salvar" }).click(),
    ]);
    expect(resp.status()).toBe(400);
    await expect(
      page.getByText("Idade deve ter até 40 caracteres."),
    ).toBeVisible();
  });
});

test.describe("019 carrossel por categoria", () => {
  test.beforeAll(() => {
    sql(
      "INSERT INTO livros (id, codigo, numero, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco_centavos, status, publicado, capa_chave, criado_em, atualizado_em) VALUES " +
        "('e2e-019-l1','CQ-0901',901,'Suspense antigo (exemplo)','A','Suspense','suspense antigo (exemplo)','a','suspense','bom',1000,'disponivel',1,NULL,'2025-01-01T00:00:00Z','2025-01-01T00:00:00Z')," +
        "('e2e-019-l2','CQ-0902',902,'Suspense novo (exemplo)','A','Suspense','suspense novo (exemplo)','a','suspense','bom',1000,'disponivel',1,NULL,'2025-01-01T00:00:00Z','2025-01-01T00:00:00Z')," +
        "('e2e-019-l3','CQ-0903',903,'Biografia vendida (exemplo)','A','Biografia','biografia vendida (exemplo)','a','biografia','bom',1000,'vendido',0,NULL,'2025-01-01T00:00:00Z','2025-01-01T00:00:00Z')," +
        "('e2e-019-l4','CQ-0904',904,'Conto fora (exemplo)','A','Conto','conto fora (exemplo)','a','conto','bom',1000,'disponivel',1,NULL,'2025-01-01T00:00:00Z','2025-01-01T00:00:00Z')",
    );
  });
  test.afterAll(() => {
    sql("DELETE FROM livros WHERE id LIKE 'e2e-019-l%'");
  });

  test("um livro por categoria, na ordem, pulando indisponíveis", async ({
    page,
  }) => {
    await page.goto("/");
    const itens = page.locator(
      ".carrossel-estante .carrossel-item:not([data-clone='1']) .livro-card h2",
    );
    const titulos = (await itens.allTextContents()).map((t) => t.trim());
    // Romance (maior número disponível), Suspense novo, Aventura.
    expect(titulos[0]).toBe("Vidas Secas (exemplo)");
    expect(titulos).toContain("Suspense novo (exemplo)");
    expect(titulos).not.toContain("Suspense antigo (exemplo)");
    expect(titulos).not.toContain("Biografia vendida (exemplo)");
    expect(titulos).not.toContain("Conto fora (exemplo)");
    expect(titulos.indexOf("Suspense novo (exemplo)")).toBe(1);
    // Seed: Romance, Suspense, Fantasia, Aventura. Biografia só tem livro vendido.
    expect(titulos).toEqual([
      "Vidas Secas (exemplo)",
      "Suspense novo (exemplo)",
      "Dom Casmurro",
      "Quixote",
    ]);
  });
});
