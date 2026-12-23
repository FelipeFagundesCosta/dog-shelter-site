import { test, expect } from "@playwright/test";

async function entrarPainel(page: import("@playwright/test").Page) {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
}

async function buscar(
  page: import("@playwright/test").Page,
  rota: string,
  termo: string,
) {
  await page.goto(rota);
  await page.locator('.busca-admin input[name="q"]').fill(termo);
  await page.locator('.busca-admin button[type="submit"]').click();
  await expect(page).toHaveURL(/\?q=/);
}

const titulos = (page: import("@playwright/test").Page) =>
  page.locator(".tabela tbody tr td:nth-child(2)");
const nomes = (page: import("@playwright/test").Page) =>
  page.locator(".tabela tbody tr td:nth-child(1)");

test.describe("024 busca no admin de livros", () => {
  test("sem busca lista todos os livros", async ({ page }) => {
    await entrarPainel(page);
    await page.goto("/admin/livros");
    await expect(page.locator('.busca-admin input[name="q"]')).toHaveValue("");
    expect(await titulos(page).count()).toBeGreaterThanOrEqual(5);
  });

  test("busca por título sem acento e sem diferenciar maiúsculas", async ({
    page,
  }) => {
    await entrarPainel(page);
    await buscar(page, "/admin/livros", "CORTICO");
    await expect(titulos(page)).toHaveText(["O Cortiço"]);
    await expect(page.locator(".busca-admin-contagem")).toContainText(
      "1 livro encontrado",
    );
    await expect(page.locator('.busca-admin input[name="q"]')).toHaveValue(
      "CORTICO",
    );
  });

  test("encontra livro reservado (não disponível no catálogo público)", async ({
    page,
  }) => {
    await entrarPainel(page);
    await buscar(page, "/admin/livros", "cortiço");
    const linha = page.locator(".tabela tbody tr", { hasText: "O Cortiço" });
    await expect(linha).toHaveCount(1);
    await expect(linha).toContainText(/reservado/i);
  });

  test("busca por autor e por gênero", async ({ page }) => {
    await entrarPainel(page);
    await buscar(page, "/admin/livros", "aluisio");
    await expect(titulos(page)).toHaveText(["O Cortiço"]);
    await buscar(page, "/admin/livros", "romance");
    const t = await titulos(page).allTextContents();
    expect(t).toContain("O Cortiço");
    expect(t).toContain("Vidas Secas (exemplo)");
    expect(t).not.toContain("Dom Casmurro");
  });

  test("busca pelo código", async ({ page }) => {
    await entrarPainel(page);
    await buscar(page, "/admin/livros", "cq-0003");
    await expect(titulos(page)).toHaveText(["Quixote"]);
  });

  test("sem resultados mostra aviso e Limpar busca volta à lista", async ({
    page,
  }) => {
    await entrarPainel(page);
    await buscar(page, "/admin/livros", "zzzzinexistente");
    await expect(page.locator(".busca-admin-vazio")).toContainText(
      "Nenhum livro encontrado",
    );
    await expect(page.locator(".tabela")).toHaveCount(0);
    await page.getByRole("link", { name: "Limpar busca" }).click();
    await expect(page).toHaveURL(/\/admin\/livros$/);
    expect(await titulos(page).count()).toBeGreaterThanOrEqual(5);
  });

  test("curinga % é tratado como texto literal", async ({ page }) => {
    await entrarPainel(page);
    await buscar(page, "/admin/livros", "%");
    await expect(page.locator(".busca-admin-vazio")).toBeVisible();
  });
});

test.describe("024 busca no admin de animais", () => {
  test("busca por nome sem diferenciar maiúsculas", async ({ page }) => {
    await entrarPainel(page);
    await buscar(page, "/admin/animais", "REX");
    await expect(nomes(page)).toHaveText(["Rex (exemplo)"]);
    await expect(page.locator(".busca-admin-contagem")).toContainText(
      "1 animal encontrado",
    );
  });

  test("busca parcial pelo nome", async ({ page }) => {
    await entrarPainel(page);
    await buscar(page, "/admin/animais", "nin");
    await expect(nomes(page)).toHaveText(["Nina (exemplo)"]);
  });

  test("sem resultados mostra aviso", async ({ page }) => {
    await entrarPainel(page);
    await buscar(page, "/admin/animais", "zzzzinexistente");
    await expect(page.locator(".busca-admin-vazio")).toContainText(
      "Nenhum animal encontrado",
    );
    await page.getByRole("link", { name: "Limpar busca" }).click();
    await expect(page).toHaveURL(/\/admin\/animais$/);
    expect(await nomes(page).count()).toBeGreaterThanOrEqual(4);
  });
});

for (const w of [1440, 390]) {
  test(`busca do admin sem rolagem horizontal @ ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: 900 });
    await entrarPainel(page);
    for (const rota of ["/admin/livros?q=romance", "/admin/animais?q=rex"]) {
      await page.goto(rota);
      const ok = await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth + 1,
      );
      expect(ok).toBe(true);
    }
  });
}
