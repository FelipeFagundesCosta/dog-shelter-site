import { execSync } from "node:child_process";
import path from "node:path";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const root = path.resolve(import.meta.dirname, "../..");

const viewports = [
  { width: 1440, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
] as const;

const navHrefs = [
  "/admin/livros",
  "/admin/animais",
  "/admin/transparencia",
  "/admin/equipe",
  "/admin/configuracoes",
  "/admin/historico",
] as const;

async function entrarPainel(page: import("@playwright/test").Page) {
  await page.goto("/admin");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
}

async function semRolagemHorizontal(page: import("@playwright/test").Page) {
  const ok = await page.evaluate(
    () =>
      document.documentElement.scrollWidth <=
      document.documentElement.clientWidth + 1,
  );
  expect(ok).toBe(true);
}

const rotasFormulario = [
  "/admin/livros/e2e-l1",
  "/admin/livros/novo",
  "/admin/animais/c1",
  "/admin/animais/novo",
] as const;

for (const vp of viewports) {
  test(`miolo do painel @ ${vp.width}px`, async ({ page }) => {
    execSync(
      [
        `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "DELETE FROM livros WHERE titulo = 'Livro E2E'"`,
        `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "DELETE FROM transparencia_itens WHERE descricao = 'Consulta extra (exemplo)'"`,
      ].join(" && "),
      { cwd: root, stdio: "pipe", shell: "/bin/bash" },
    );
    await page.setViewportSize(vp);
    await entrarPainel(page);
    await expect(page.locator("h1")).toHaveText("Painel");
    await expect(
      page.getByText("Resumo do que está cadastrado."),
    ).toBeVisible();
    await expect(page.locator('[data-resumo="livros"]')).toHaveText("5");
    await expect(page.locator('[data-resumo="caes"]')).toHaveText("5");
    await expect(page.locator('[data-resumo="lancamentos"]')).toHaveText("3");
    expect(await page.locator("main a").count()).toBe(0);
    expect(await page.locator("ul.atalhos").count()).toBe(0);
    const ok = await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth + 1,
    );
    expect(ok).toBe(true);
    if (vp.width === 1440) {
      const hrefs = await page
        .locator(".admin-nav-desktop a")
        .evaluateAll((els) =>
          els.map((a) =>
            (a as HTMLAnchorElement).href.replace(/^.*\/\/[^/]+/, ""),
          ),
        );
      expect(hrefs).toEqual([...navHrefs]);
    }
  });
}

for (const vp of viewports) {
  for (const rota of rotasFormulario) {
    test(`caixa e arquivo ${rota} @ ${vp.width}px`, async ({ page }) => {
      await page.setViewportSize(vp);
      await page.goto(rota);
      await expect(page.locator(".admin-corpo")).toBeVisible({
        timeout: 90_000,
      });

      const pub = page.locator('input[name="publicado"]');
      const pubBox = await pub.boundingBox();
      expect(pubBox).not.toBeNull();
      expect(pubBox!.width).toBeGreaterThanOrEqual(16);
      expect(pubBox!.width).toBeLessThanOrEqual(24);
      expect(pubBox!.height).toBeGreaterThanOrEqual(16);
      expect(pubBox!.height).toBeLessThanOrEqual(24);
      const pubLabel = page.locator('label:has(> input[name="publicado"])');
      const pubLabelBox = await pubLabel.boundingBox();
      expect(pubLabelBox).not.toBeNull();
      expect(pubLabelBox!.height).toBeLessThanOrEqual(40);

      if (rota.includes("/animais/")) {
        const adoc = page.locator('input[name="disponivel_para_adocao"]');
        const adBox = await adoc.boundingBox();
        expect(adBox).not.toBeNull();
        expect(adBox!.width).toBeGreaterThanOrEqual(16);
        expect(adBox!.width).toBeLessThanOrEqual(24);
        expect(adBox!.height).toBeGreaterThanOrEqual(16);
        expect(adBox!.height).toBeLessThanOrEqual(24);
        const adLabel = page.locator(
          'label:has(> input[name="disponivel_para_adocao"])',
        );
        const adLabelBox = await adLabel.boundingBox();
        expect(adLabelBox).not.toBeNull();
        expect(adLabelBox!.height).toBeLessThanOrEqual(40);
      }

      const arquivoId = rota.includes("/livros") ? "capa" : "foto";
      const rotuloArquivo = page.locator(
        `label[for="${arquivoId}"]:not(.arquivo-acao)`,
      );
      const pilula = page.locator("label.arquivo-acao");
      const rotuloBox = await rotuloArquivo.boundingBox();
      const pilulaBox = await pilula.boundingBox();
      expect(rotuloBox).not.toBeNull();
      expect(pilulaBox).not.toBeNull();
      expect(
        pilulaBox!.y - (rotuloBox!.y + rotuloBox!.height),
      ).toBeGreaterThanOrEqual(8);

      expect(await page.locator("img.arquivo-previa").count()).toBe(0);
      await semRolagemHorizontal(page);
    });
  }
}

test("arquivo novo livro", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/admin/livros/novo");
  await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
  const bodyAntes = await page.locator("body").innerText();
  expect(bodyAntes).not.toContain("Choose File");
  expect(bodyAntes).not.toContain("No file chosen");
  expect(bodyAntes).not.toContain("Nenhum arquivo escolhido");

  const capaPath = path.join(import.meta.dirname, "../fixtures/capa.png");
  await page.setInputFiles("#capa", capaPath);
  const filesLen = await page
    .locator("#capa")
    .evaluate((el) => (el as HTMLInputElement).files?.length ?? 0);
  expect(filesLen).toBe(1);
  await expect(page.locator(".arquivo-nome")).not.toBeEmpty();
});

for (const vp of viewports) {
  test(`folga editar livro @ ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await page.goto("/admin/livros/e2e-l1");
    await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
    const pilula = page.locator("label.arquivo-acao");
    const salvar = page.getByRole("button", { name: "Salvar" });
    const excluir = page.getByRole("link", { name: "Excluir livro" });
    const p = await pilula.boundingBox();
    const s = await salvar.boundingBox();
    const e = await excluir.boundingBox();
    expect(p).not.toBeNull();
    expect(s).not.toBeNull();
    expect(e).not.toBeNull();
    expect(s!.y - (p!.y + p!.height)).toBeGreaterThanOrEqual(16);
    expect(e!.y - (s!.y + s!.height)).toBeGreaterThanOrEqual(16);
  });
}

for (const vp of viewports) {
  test(`transparencia folga @ ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await page.goto("/admin/transparencia");
    await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });

    const valor = page.locator("#valor");
    const incluir = page.getByRole("button", { name: "Incluir" });
    const v = await valor.boundingBox();
    const i = await incluir.boundingBox();
    expect(v).not.toBeNull();
    expect(i).not.toBeNull();
    expect(i!.y - (v!.y + v!.height)).toBeGreaterThanOrEqual(16);

    const secao = page
      .locator("section")
      .filter({ hasText: "Ração (exemplo)" })
      .filter({ hasText: "Gastos médicos (exemplo)" });
    await expect(secao).toBeVisible();
    const valores = secao.locator(".lancamento-valor");
    expect(await valores.count()).toBeGreaterThanOrEqual(2);
    const v0 = await valores.nth(0).boundingBox();
    const v1 = await valores.nth(1).boundingBox();
    expect(v0).not.toBeNull();
    expect(v1).not.toBeNull();
    expect(Math.abs(v0!.x - v1!.x)).toBeLessThanOrEqual(4);

    const excluir = secao.getByRole("button", { name: "Excluir" });
    expect(await excluir.count()).toBeGreaterThanOrEqual(2);
    for (let n = 0; n < 2; n++) {
      const btn = excluir.nth(n);
      const fontSize = await btn.evaluate(
        (el) => getComputedStyle(el).fontSize,
      );
      expect(fontSize).toBe("14px");
      const padTop = await btn.evaluate(
        (el) => getComputedStyle(el).paddingTop,
      );
      const padBot = await btn.evaluate(
        (el) => getComputedStyle(el).paddingBottom,
      );
      expect(padTop).toBe("6px");
      expect(padBot).toBe("6px");
      const cls = await btn.getAttribute("class");
      expect(cls).toContain("btn-perigo");
      expect(cls).toContain("btn-compacto");
    }
    const e0 = await excluir.nth(0).boundingBox();
    const e1 = await excluir.nth(1).boundingBox();
    expect(e0).not.toBeNull();
    expect(e1).not.toBeNull();
    expect(e1!.y - (e0!.y + e0!.height)).toBeGreaterThanOrEqual(12);

    const primeiroForm = secao.locator("form.form-linha").first();
    const action = await primeiroForm.getAttribute("action");
    expect(action).toMatch(/\/excluir$/);

    await semRolagemHorizontal(page);
  });
}

for (const vp of viewports) {
  test(`configuracoes secoes @ ${vp.width}px`, async ({ page }) => {
    await page.setViewportSize(vp);
    await page.goto("/admin/configuracoes");
    await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });

    const horario = page.locator("#horario");
    const pixHeading = page.getByRole("heading", { name: "PIX" });
    const h = await horario.boundingBox();
    const pix = await pixHeading.boundingBox();
    expect(h).not.toBeNull();
    expect(pix).not.toBeNull();
    expect(pix!.y - (h!.y + h!.height)).toBeGreaterThanOrEqual(32);

    const pixCidade = page.locator("#pix_cidade");
    const doacaoHeading = page.getByRole("heading", {
      name: "Doação de livros",
    });
    const pc = await pixCidade.boundingBox();
    const dh = await doacaoHeading.boundingBox();
    expect(pc).not.toBeNull();
    expect(dh).not.toBeNull();
    expect(dh!.y - (pc!.y + pc!.height)).toBeGreaterThanOrEqual(32);

    const pixBorder = await pixHeading.evaluate((el) => {
      const s = getComputedStyle(el);
      return {
        width: s.borderTopWidth,
        style: s.borderTopStyle,
        color: s.borderTopColor,
      };
    });
    expect(pixBorder.width).toBe("1px");
    expect(pixBorder.style).toBe("solid");
    expect(pixBorder.color).toBe("rgb(15, 42, 72)");

    const contatoHeading = page.getByRole("heading", { name: "Contato" });
    const contBorder = await contatoHeading.evaluate(
      (el) => getComputedStyle(el).borderTopWidth,
    );
    expect(contBorder).toBe("0px");

    await expect(page.locator("#whatsapp_e164")).toBeVisible();
    await semRolagemHorizontal(page);
  });
}

const rotasAxe = [
  "/admin",
  "/admin/livros/e2e-l1",
  "/admin/animais/c1",
  "/admin/transparencia",
  "/admin/configuracoes",
] as const;

for (const rota of rotasAxe) {
  test(`axe ${rota}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(rota);
    await expect(page.locator(".admin-corpo")).toBeVisible({ timeout: 90_000 });
    const results = await new AxeBuilder({ page }).analyze();
    const graves = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(graves).toEqual([]);
  });
}

test("Sair no painel", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await entrarPainel(page);
  const sair = page.getByRole("link", { name: "Sair" });
  expect(await sair.evaluate((el) => getComputedStyle(el).color)).toBe(
    "rgb(248, 206, 153)",
  );
  await expect(sair).toHaveAttribute("href", "/admin/sair");
});
