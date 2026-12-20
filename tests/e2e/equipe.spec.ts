import { test, expect } from "@playwright/test";

const EMAIL = "e2e-admin@test.local";

test("equipe e histórico", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });

  await page.goto("/admin/equipe");
  await expect(page.getByLabel("Senha inicial")).toHaveCount(0);
  await page.getByLabel("Nome").fill("Segunda Pessoa");
  await page.getByLabel("E-mail").fill("segunda@test.local");
  await page.getByRole("button", { name: "Criar" }).click();

  await page.goto("/admin/equipe");
  const segunda = page.locator("tr", { hasText: "segunda@test.local" });
  await segunda.getByRole("button", { name: "Desativar" }).click();

  await page.goto("/admin/equipe");
  const eu = page.locator("tr", { hasText: EMAIL });
  await eu.getByRole("button", { name: "Desativar" }).click();
  await expect(
    page.getByText("Não é possível desativar o último acesso ativo."),
  ).toBeVisible();

  await page.goto("/admin/historico");
  await expect(
    page.getByRole("cell", { name: /login \(sessao\)/ }),
  ).toHaveCount(0);
  await expect(page.getByRole("cell", { name: EMAIL }).first()).toBeVisible();
});

const E2E_ID = "00000000-0000-4000-8000-0000000000e2";

test("não remove o último acesso ativo", async ({ page }) => {
  await page.goto("/admin/equipe");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });

  const rows = page.locator("tbody tr");
  const n = await rows.count();
  for (let i = 0; i < n; i++) {
    const row = rows.nth(i);
    const emailCell = await row.locator("td").nth(1).textContent();
    if (emailCell?.trim() === EMAIL) continue;
    const desativar = row.getByRole("button", { name: "Desativar" });
    if ((await desativar.count()) === 0) continue;
    await desativar.click();
    await page.waitForURL(/\/admin\/equipe/, { timeout: 30_000 });
  }

  await page.goto(`/admin/equipe/${E2E_ID}/excluir`);
  const [response] = await Promise.all([
    page.waitForResponse(
      (r) => r.url().includes("/excluir") && r.request().method() === "POST",
    ),
    page.getByRole("button", { name: "Confirmar remoção" }).click(),
  ]);
  expect(response.status()).toBe(400);
  await expect(
    page.getByText("Não é possível remover o último acesso ativo."),
  ).toBeVisible();
  await page.goto("/admin/equipe");
  await expect(page.locator("tr", { hasText: EMAIL })).toBeVisible();

  await page.goto("/admin");
  await expect(page.locator(".admin-topo-email")).toHaveText(EMAIL);
});

test("topo admin, tabelas 390 e ícone de nome curto", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });

  const email = page.locator(".admin-topo-email");
  await expect(email).toHaveCSS("color", "rgb(248, 206, 153)");
  const familia = await email.evaluate((el) => getComputedStyle(el).fontFamily);
  expect(familia.toLowerCase()).toContain("nunito");
  const temStyle = await email.evaluate((el) => el.hasAttribute("style"));
  expect(temStyle).toBe(false);

  const sair = page.getByRole("link", { name: "Sair" });
  await sair.focus();
  await expect(sair).toHaveCSS("outline-color", "rgb(248, 206, 153)");
  await expect(sair).toHaveCSS("outline-width", "3px");
  await expect(sair).toHaveCSS("outline-offset", "2px");

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/admin/equipe");
  const adminLogo = page.locator(".admin-topo-marinho .marca img");
  await expect(adminLogo).toHaveCSS("width", "44px");
  await expect(adminLogo).toHaveCSS("height", "44px");

  await page.goto("/");
  const publicLogo = page.locator("header .marca img").first();
  await expect(publicLogo).toHaveCSS("width", "56px");

  const rotasAdmin = [
    "/admin/equipe",
    "/admin/livros",
    "/admin/historico",
    "/admin/animais",
  ] as const;
  await page.setViewportSize({ width: 390, height: 844 });
  for (const rota of rotasAdmin) {
    await page.goto(rota);
    const mainRight = await page
      .locator("main")
      .evaluate((el) => el.getBoundingClientRect().right);
    expect(mainRight).toBeLessThanOrEqual(390.5);
    const docOk = await page.evaluate(() => {
      const el = document.documentElement;
      return el.scrollWidth <= el.clientWidth + 1;
    });
    expect(docOk).toBe(true);
    await expect(page.locator(".tabela-rolar").first()).toBeVisible();
    const alcance = await page.evaluate(() => {
      const wrap = document.querySelector(
        ".tabela-rolar",
      ) as HTMLElement | null;
      if (!wrap) return false;
      const lastCell = wrap.querySelector(
        "tr:last-child td:last-child",
      ) as HTMLElement | null;
      if (!lastCell) return true;
      wrap.scrollLeft = wrap.scrollWidth;
      const wr = wrap.getBoundingClientRect();
      const cr = lastCell.getBoundingClientRect();
      return cr.right <= wr.right + 1;
    });
    expect(alcance).toBe(true);
  }

  await page.goto("/admin/equipe");
  await page.getByLabel("Nome").fill("A");
  await page.getByLabel("E-mail").fill("nome-curto@test.local");
  await page.getByRole("button", { name: "Criar" }).click();
  await expect(
    page.getByText("Informe o nome com 2 a 80 caracteres."),
  ).toBeVisible();
  const icone = await page.locator(".msg-erro").evaluate((el) => {
    const before = getComputedStyle(el, "::before");
    return { width: before.width, content: before.content };
  });
  expect(icone.width).toBe("18px");
  expect(icone.content).not.toBe("none");
});
