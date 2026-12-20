import { execSync } from "node:child_process";
import { expect, test } from "@playwright/test";

const persist = ".wrangler/e2e-state";

function sqlSettings(instagram: string | null) {
  const valor =
    instagram == null ? "NULL" : `'${instagram.replace(/'/g, "''")}'`;
  execSync(
    `npx wrangler d1 execute DB --local --persist-to ${persist} --command "UPDATE site_settings SET instagram_url = ${valor} WHERE id = 1"`,
    { stdio: "pipe" },
  );
}

test.describe.configure({ mode: "serial" });

test.describe("CQ-020 Instagram e contato", () => {
  test.afterAll(() => {
    sqlSettings("@caoquixote.exemplo");
  });

  test("ficha reserva pelo Instagram e pede o codigo na DM", async ({
    page,
  }) => {
    sqlSettings("@caoquixote.exemplo");
    await page.goto("/catalogo/CQ-0001");
    const botao = page.getByRole("link", {
      name: "Reservar pelo Instagram (sai do site)",
    });
    await expect(botao).toBeVisible();
    await expect(botao).toHaveAttribute("href", /instagram\.com/);
    await expect(page.locator("main")).toContainText(
      "Cite o código do livro na mensagem (DM).",
    );
    await expect(page.locator('main a[href*="wa.me"]')).toHaveCount(0);
    await expect(
      page.getByText(
        "Chame no Instagram para reservar e cite o código do livro",
      ),
    ).toBeVisible();
  });

  test("livro reservado continua sem botao de reserva", async ({ page }) => {
    sqlSettings("@caoquixote.exemplo");
    await page.goto("/catalogo/CQ-0002");
    await expect(page.getByRole("link", { name: /Reservar/ })).toHaveCount(0);
  });

  test("cartao da estante cita Instagram no nome acessivel", async ({
    page,
  }) => {
    sqlSettings("@caoquixote.exemplo");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/catalogo");
    const reservar = page.getByRole("link", {
      name: /Reservar .*Instagram.*sai do site/,
    });
    await expect(reservar.first()).toBeVisible();
    await expect(reservar.first()).toHaveAttribute("href", /instagram\.com/);
  });

  test("megafone da home e de doar livros aponta para o Instagram", async ({
    page,
  }) => {
    sqlSettings("@caoquixote.exemplo");
    await page.goto("/");
    const megaHome = page.getByRole("link", {
      name: "Chamar no Instagram (sai do site)",
    });
    await expect(megaHome).toBeVisible();
    await expect(megaHome).toHaveAttribute("href", /instagram\.com/);
    await expect(page.locator('main a[href*="wa.me"]')).toHaveCount(0);

    await page.goto("/doar-livros");
    const megaDoar = page.getByRole("link", {
      name: "Chamar no Instagram (sai do site)",
    });
    await expect(megaDoar).toBeVisible();
    await expect(megaDoar).toHaveAttribute("href", /instagram\.com/);
    await expect(page.locator('main a[href*="wa.me"]')).toHaveCount(0);
  });

  test("sem Instagram os CTAs de reserva somem", async ({ page }) => {
    sqlSettings(null);
    await page.goto("/catalogo/CQ-0001");
    await expect(
      page.getByRole("link", { name: /Reservar pelo Instagram/ }),
    ).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Reservar/ })).toHaveCount(0);
  });

  test("wa.me fica so em contato e no rodape", async ({ page }) => {
    sqlSettings("@caoquixote.exemplo");
    await page.goto("/contato");
    await expect(page.locator('main a[href*="wa.me"]')).toHaveCount(1);
    await expect(page.locator("main")).not.toContainText("Endereço");
    await expect(page.locator("main")).not.toContainText("Horário");

    await page.goto("/");
    await expect(page.locator('footer a[href*="wa.me"]')).toHaveCount(1);
    await expect(page.locator("footer")).not.toContainText("Endereço");
    await expect(page.locator("footer")).not.toContainText("Horário");
  });

  test("admin ainda edita endereco e horario", async ({ page }) => {
    await page.goto("/admin/configuracoes");
    await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
    await expect(page.locator("#endereco")).toBeVisible();
    await expect(page.locator("#horario")).toBeVisible();
  });

  test("Como comprar mantem o ponto de coleta", async ({ page }) => {
    await page.goto("/catalogo/CQ-0001");
    await expect(page.getByText(/ponto de coleta/i)).toBeVisible();
  });
});
