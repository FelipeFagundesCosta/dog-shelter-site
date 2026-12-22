import { expect, test } from "@playwright/test";

const ADMIN_CONFIG = "/admin/configuracoes";

async function csrfDaPagina(page: import("@playwright/test").Page) {
  await page.goto(ADMIN_CONFIG);
  return page.locator('input[name="csrf"]').inputValue();
}

test("animal disponível: opção B com cartão e linha do tempo de adoção", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const resp = await page.goto("/animais/rex-e2e00001");
  expect(resp?.status()).toBe(200);
  await expect(page.locator(".cartao-info h1")).toHaveText("Rex (exemplo)");
  await expect(page.locator(".cartao-info .tag-adocao")).toHaveText(
    "Disponível para adoção",
  );
  await expect(
    page.getByRole("link", { name: "Voltar à lista" }),
  ).toBeVisible();
  const foto = await page.locator(".coluna-foto").boundingBox();
  const info = await page.locator(".cartao-info").boundingBox();
  expect(foto && info && info.x > foto.x + foto.width - 1).toBeTruthy();
  await expect(page.locator(".cartao-info")).toHaveCSS("position", "static");
  const secao = page.locator(".linha-tempo");
  await expect(secao).toBeVisible();
  await expect(secao.locator(".lt-titulo")).toHaveText(
    "Como adotar o Rex (exemplo)?",
  );
  await expect(secao.locator("li")).toHaveCount(3);
  await expect(secao.locator("li h3")).toHaveText([
    "Chame a gente no WhatsApp ou no Instagram",
    "Responda algumas perguntas rápidas para sabermos se você está apto",
    "Se estiver tudo certo, levamos seu novo amiguinho até você",
  ]);
  const botao = secao.getByRole("link", {
    name: "Quero adotar o Rex (exemplo)",
  });
  const href = await botao.getAttribute("href");
  expect(href).toContain("https://wa.me/5511999887766?text=");
  expect(decodeURIComponent(href!.split("text=")[1])).toBe(
    "Olá! Quero adotar o Rex (exemplo) e gostaria de saber mais sobre o processo de adoção.",
  );
  const card = await page.locator(".cartao-info").boundingBox();
  const linha = await secao.boundingBox();
  expect(card && linha && linha.y >= card.y + card.height - 1).toBeTruthy();
});

test("animal só ajudado: sem seção de adoção, mas com foto ao lado", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const resp = await page.goto("/animais/thor-e2e00004");
  expect(resp?.status()).toBe(200);
  await expect(page.locator(".cartao-info h1")).toHaveText("Thor (exemplo)");
  await expect(page.locator(".linha-tempo")).toHaveCount(0);
  const foto = await page.locator(".coluna-foto").boundingBox();
  const info = await page.locator(".cartao-info").boundingBox();
  expect(foto && info && info.x > foto.x + foto.width - 1).toBeTruthy();
});

for (const width of [390, 768]) {
  test(`página do animal empilhada e sem rolagem horizontal @ ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/animais/rex-e2e00001");
    const foto = await page.locator(".coluna-foto").boundingBox();
    const info = await page.locator(".cartao-info").boundingBox();
    expect(foto && info && info.y >= foto.y + foto.height - 1).toBeTruthy();
    await expect(page.locator(".cartao-info")).toHaveCSS("position", "static");
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("página do animal empilhada e sem rolagem horizontal @ 1024px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("/animais/rex-e2e00001");
  const foto = await page.locator(".coluna-foto").boundingBox();
  const info = await page.locator(".cartao-info").boundingBox();
  expect(foto && info && info.y >= foto.y + foto.height - 1).toBeTruthy();
  await expect(page.locator(".cartao-info")).toHaveCSS("position", "static");
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

for (const width of [1280, 1440]) {
  test(`ao rolar, o cartão de informações não cobre a linha do tempo @ ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 720 });
    await page.goto("/animais/rex-e2e00001");
    const altura = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    for (let y = 0; y <= altura; y += 120) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(50);
      const card = await page.locator(".cartao-info").boundingBox();
      const linha = await page.locator(".linha-tempo").boundingBox();
      if (!card || !linha) throw new Error("cartão ou linha do tempo ausente");
      const cruza =
        card.x < linha.x + linha.width &&
        linha.x < card.x + card.width &&
        card.y < linha.y + linha.height &&
        linha.y < card.y + card.height;
      expect(cruza, `sobreposição com scroll ${y}`).toBe(false);
    }
  });
}

for (const width of [1024, 1100, 1280, 1440]) {
  test(`cartões da linha do tempo dentro da coluna e da tela @ ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/animais/rex-e2e00001");
    const m = await page.evaluate(() => {
      const col = document
        .querySelector(".coluna-info")!
        .getBoundingClientRect();
      const cards = [
        ...document.querySelectorAll(".lt-card, .lt-num, .btn-contato"),
      ].map((e) => {
        const r = e.getBoundingClientRect();
        return { left: r.left, right: r.right };
      });
      const textos = [...document.querySelectorAll(".lt-card h3")].map(
        (e) => e.scrollWidth - e.clientWidth,
      );
      return {
        colLeft: col.left,
        colRight: col.right,
        vw: document.documentElement.clientWidth,
        overflow:
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
        cards,
        textos,
      };
    });
    expect(m.cards.length).toBeGreaterThanOrEqual(7);
    for (const c of m.cards) {
      expect(c.left).toBeGreaterThanOrEqual(m.colLeft - 1);
      expect(c.right).toBeLessThanOrEqual(m.colRight + 1);
      expect(c.right).toBeLessThanOrEqual(m.vw);
      expect(c.left).toBeGreaterThanOrEqual(0);
    }
    for (const t of m.textos) expect(t).toBeLessThanOrEqual(1);
    expect(m.overflow).toBeLessThanOrEqual(0);
  });
}

test.describe.serial("configuração da seção de adoção", () => {
  test("admin mostra a seção Adoção de animais e salva alterações", async ({
    page,
  }) => {
    await page.goto(ADMIN_CONFIG);
    await expect(
      page.getByRole("heading", { name: "Adoção de animais" }),
    ).toBeVisible();
    await expect(page.locator("#adocao_ativo")).toBeChecked();
    await expect(page.locator("#adocao_titulo")).toHaveValue(
      "Como adotar o {nome}?",
    );
    await page.locator("#adocao_titulo").fill("Quer adotar o {nome}?");
    await page
      .locator("#adocao_passo4_titulo")
      .fill("Leve seu novo amigo <b>para casa</b>");
    await page
      .locator("#adocao_passo4_descricao")
      .fill("Combinamos o dia da entrega.");
    await page.locator("#adocao_botao").fill("Adotar o {nome}");
    await page
      .locator("#adocao_mensagem")
      .fill("Oi! Tenho interesse no {nome} & cia");
    await page.getByRole("button", { name: "Salvar" }).click();
    await page.waitForURL(/configuracoes$/);
    await expect(page.locator("#adocao_titulo")).toHaveValue(
      "Quer adotar o {nome}?",
    );

    await page.goto("/animais/nina-e2e00003");
    await expect(page.locator(".lt-titulo")).toHaveText(
      "Quer adotar o Nina (exemplo)?",
    );
    await expect(page.locator(".linha-tempo li")).toHaveCount(4);
    await expect(
      page.locator(".linha-tempo li").nth(3).locator("h3"),
    ).toHaveText("Leve seu novo amigo <b>para casa</b>");
    await expect(page.locator(".linha-tempo li b")).toHaveCount(0);
    await expect(page.locator(".linha-tempo .passo-desc")).toHaveText(
      "Combinamos o dia da entrega.",
    );
    const href = await page.locator(".btn-contato").getAttribute("href");
    expect(await page.locator(".btn-contato").innerText()).toContain(
      "Adotar o Nina (exemplo)",
    );
    expect(decodeURIComponent(href!.split("text=")[1])).toBe(
      "Oi! Tenho interesse no Nina (exemplo) & cia",
    );
  });

  test("validação recusa título longo e mantém o salvo", async ({ page }) => {
    const csrf = await csrfDaPagina(page);
    const resp = await page.request.post(ADMIN_CONFIG, {
      form: {
        csrf,
        adocao_ativo: "on",
        adocao_titulo: "x".repeat(121),
        adocao_passo1_titulo: "Um",
      },
      maxRedirects: 0,
    });
    expect(resp.status()).toBe(400);
    await page.goto("/animais/nina-e2e00003");
    await expect(page.locator(".lt-titulo")).toHaveText(
      "Quer adotar o Nina (exemplo)?",
    );
  });

  test("POST sem CSRF é recusado", async ({ page }) => {
    await page.goto(ADMIN_CONFIG);
    const resp = await page.request.post(ADMIN_CONFIG, {
      form: {
        csrf: "invalido",
        adocao_ativo: "on",
        adocao_passo1_titulo: "Invadido",
      },
      maxRedirects: 0,
    });
    expect([400, 403]).toContain(resp.status());
    await page.goto("/animais/nina-e2e00003");
    await expect(page.locator(".linha-tempo")).not.toContainText("Invadido");
  });

  test("desligar a seção esconde a linha do tempo", async ({ page }) => {
    await page.goto(ADMIN_CONFIG);
    await page.locator("#adocao_ativo").uncheck();
    await page.getByRole("button", { name: "Salvar" }).click();
    await page.waitForURL(/configuracoes$/);
    await expect(page.locator("#adocao_ativo")).not.toBeChecked();
    await page.goto("/animais/rex-e2e00001");
    await expect(page.locator(".cartao-info h1")).toHaveText("Rex (exemplo)");
    await expect(page.locator(".linha-tempo")).toHaveCount(0);
  });
});
