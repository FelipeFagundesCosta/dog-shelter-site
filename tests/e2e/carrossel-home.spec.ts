import { execSync } from "node:child_process";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const root = new URL("../..", import.meta.url).pathname.replace(/\/$/, "");

test.beforeAll(() => {
  test.skip(process.env.CI !== "1", "só com CI=1");
  execSync(
    `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "DELETE FROM caes WHERE nome LIKE '%Sem Marca%'"`,
    { cwd: root, stdio: "pipe" },
  );
});

const cartazTrilho = ".carrossel-destaque .carrossel-trilho";
const h3Rex = { role: "heading" as const, name: "Rex (exemplo)", level: 3 };
const h3Nina = { role: "heading" as const, name: "Nina (exemplo)", level: 3 };

const viewports = [
  { width: 1440, height: 900, porPagina: 3 },
  { width: 1024, height: 900, porPagina: 2 },
  { width: 768, height: 1024, porPagina: 2 },
  { width: 390, height: 844, porPagina: 1 },
] as const;

async function avancarRelogioComDeslize(
  page: import("@playwright/test").Page,
  trilho: import("@playwright/test").Locator,
  scrollAntes: number,
): Promise<void> {
  await page.clock.fastForward(5000);
  try {
    await expect
      .poll(() => trilho.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(scrollAntes);
  } catch {
    await page.clock.resume();
    await expect
      .poll(() => trilho.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(scrollAntes);
    if (typeof page.clock.pauseAt === "function") {
      await page.clock.pauseAt(new Date());
    }
  }
}

test("layout alinhado sem barra nem controles antigos", async ({ page }) => {
  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/");

    await expect(page.getByRole("button", { name: "Anterior" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Próximo" })).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Pausar movimentação" }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Continuar movimentação" }),
    ).toHaveCount(0);
    await expect(page.locator("[data-carrossel-anterior]")).toHaveCount(0);
    await expect(page.locator("[data-carrossel-proximo]")).toHaveCount(0);
    await expect(page.locator("[data-carrossel-pausa]")).toHaveCount(0);

    const medidas = await page.evaluate((porPag) => {
      function cartoesInteirosNoTrilho(
        seletorTrilho: string,
        seletorCard: string,
      ) {
        const trilho = document.querySelector(seletorTrilho);
        if (!trilho) {
          return { visiveis: 0, union: null as DOMRect | null };
        }
        const tr = trilho.getBoundingClientRect();
        const cards = [...document.querySelectorAll(seletorCard)].filter(
          (el) => {
            const r = el.getBoundingClientRect();
            return (
              r.left >= tr.left - 1 && r.right <= tr.right + 1 && r.width > 0
            );
          },
        );
        if (cards.length === 0) {
          return { visiveis: 0, union: null };
        }
        let left = Number.POSITIVE_INFINITY;
        let right = Number.NEGATIVE_INFINITY;
        for (const c of cards.slice(0, porPag)) {
          const r = c.getBoundingClientRect();
          left = Math.min(left, r.left);
          right = Math.max(right, r.right);
        }
        return {
          visiveis: Math.min(cards.length, porPag),
          union: {
            left,
            right,
            width: right - left,
            top: 0,
            bottom: 0,
            height: 0,
            x: left,
            y: 0,
            toJSON: () => ({}),
          } as DOMRect,
        };
      }

      const caes = cartoesInteirosNoTrilho(
        ".carrossel-caes .carrossel-trilho",
        ".carrossel-caes .cao-card",
      );
      const estante = cartoesInteirosNoTrilho(
        ".carrossel-estante .carrossel-trilho",
        ".carrossel-estante .livro-card",
      );
      const cartaz = document
        .querySelector(".carrossel-destaque .destaque-adocao")
        ?.getBoundingClientRect();
      const trilhos = [...document.querySelectorAll(".carrossel-trilho")].map(
        (el) => {
          const h = el as HTMLElement;
          const barra = h.offsetHeight - h.clientHeight;
          const sb = getComputedStyle(h).scrollbarWidth;
          return { barra, sb };
        },
      );
      return { caes, estante, cartaz, trilhos };
    }, vp.porPagina);

    expect(medidas.caes.visiveis).toBe(vp.porPagina);
    expect(medidas.estante.visiveis).toBe(vp.porPagina);
    for (const t of medidas.trilhos) {
      expect(t.barra).toBeLessThanOrEqual(1);
      expect(t.sb).toBe("none");
    }
    if (medidas.cartaz && medidas.caes.union) {
      const u = medidas.caes.union;
      const c = medidas.cartaz;
      expect(Math.abs(c.left - u.left)).toBeLessThanOrEqual(1);
      expect(Math.abs(c.right - u.right)).toBeLessThanOrEqual(1);
      expect(Math.abs(c.width - u.width)).toBeLessThanOrEqual(1);
    }
  }
});

test("home sem seção Disponíveis para adoção e cartaz com Rex", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Disponíveis para adoção", level: 2 }),
  ).toHaveCount(0);
  await expect(page.getByText("Fêmea")).toHaveCount(0);
  await expect(page.getByText("Porte médio")).toHaveCount(0);
  await expect(page.getByText("Castrada")).toHaveCount(0);
  await expect(page.getByText("Vacinada")).toHaveCount(0);
  const destaque = page.locator(".carrossel-destaque");
  await expect(destaque.getByText("Procura um lar").first()).toBeVisible();
  await expect(
    destaque.getByText("Destaque para adoção").first(),
  ).toBeVisible();
  await expect(destaque.getByRole(h3Rex.role, h3Rex)).toBeVisible();
  await expect(page.getByText("Oculto (exemplo)")).toHaveCount(0);
  const ficha = page.getByRole("link", {
    name: "Quero conhecer Rex (exemplo)",
  });
  await expect(ficha).toHaveAttribute("href", "/caes/rex-e2e00001");
  await expect(
    destaque.getByRole("link", { name: "Ver os 2 para adoção" }).first(),
  ).toHaveAttribute("href", "/adocao");
});

test("cartaz avança com relógio", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const destaque = page.locator(".carrossel-destaque");
  await expect(destaque.getByRole(h3Rex.role, h3Rex)).toBeVisible();
  const scrollAntes = await page
    .locator(cartazTrilho)
    .evaluate((el) => el.scrollLeft);
  expect(scrollAntes).toBe(0);
  const trilho = page.locator(cartazTrilho);
  await page.clock.fastForward(6000);
  try {
    await expect
      .poll(() => trilho.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(scrollAntes);
  } catch {
    await page.clock.resume();
    await expect
      .poll(() => trilho.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(scrollAntes);
    if (typeof page.clock.pauseAt === "function") {
      await page.clock.pauseAt(new Date());
    }
  }
  await expect(destaque.getByRole(h3Nina.role, h3Nina)).toBeVisible();
});

test("hover no cartaz segura o relógio", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await page.locator(".carrossel-destaque").hover();
  await page.clock.fastForward(6000);
  await expect(
    page.locator(".carrossel-destaque").getByRole(h3Rex.role, h3Rex),
  ).toBeVisible();
});

test("reduced motion não troca o cartaz", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  await page.clock.fastForward(6000);
  const destaque = page.locator(".carrossel-destaque");
  await expect(destaque.getByRole(h3Rex.role, h3Rex)).toBeVisible();
  const scroll = await destaque
    .locator(".carrossel-trilho")
    .evaluate((el) => el.scrollLeft);
  expect(scroll).toBe(0);
});

test("axe home sem violações graves", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  const graves = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical",
  );
  expect(graves).toEqual([]);
});

test("fileira de cães em ordem e etiquetas", async ({ page }) => {
  await page.goto("/");
  const regiao = page.locator("section.carrossel-caes");
  await expect(regiao).toHaveAttribute("aria-roledescription", "carousel");
  const cards = regiao.locator(".cao-card");
  await expect(cards.nth(0)).toContainText("Rex (exemplo)");
  await expect(cards.nth(1)).toContainText("Nina (exemplo)");
  await expect(cards.nth(2)).toContainText("Thor (exemplo)");
  await expect(cards.nth(3)).toContainText("Luna (exemplo)");
  const rex = cards.filter({ hasText: "Rex (exemplo)" });
  const nina = cards.filter({ hasText: "Nina (exemplo)" });
  const thor = cards.filter({ hasText: "Thor (exemplo)" });
  await expect(rex.getByText("Disponível para adoção")).toBeVisible();
  await expect(nina.getByText("Disponível para adoção")).toBeVisible();
  await expect(thor.getByText("Disponível para adoção")).toHaveCount(0);
});

test("pausar segura a fileira de cães", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const trilho = page.locator(".carrossel-caes .carrossel-trilho");
  const antes = await trilho.evaluate((el) => el.scrollLeft);
  await page.locator(".carrossel-caes").hover();
  await page.clock.fastForward(5000);
  const meio = await trilho.evaluate((el) => el.scrollLeft);
  expect(meio).toBe(antes);
  await page.mouse.move(8, 8);
  await avancarRelogioComDeslize(page, trilho, antes);
});

test("Tab sai da fileira de cães em no máximo 20 passos", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  let saiu = false;
  for (let i = 0; i < 20; i++) {
    const dentro = await page.evaluate(() => {
      const regiao = document.querySelector("section.carrossel-caes");
      const ativo = document.activeElement;
      return !!(regiao && ativo && regiao.contains(ativo));
    });
    if (!dentro) {
      saiu = true;
      break;
    }
    await page.keyboard.press("Tab");
  }
  expect(saiu).toBe(true);
});

test("só c1 publicado esconde pontos na fileira", async ({ page }) => {
  test.skip(process.env.CI !== "1", "só com CI=1");
  try {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE caes SET publicado = 0 WHERE id != 'c1'"`,
      { cwd: root, stdio: "pipe" },
    );
    await page.goto("/");
    await expect(page.locator(".carrossel-caes .cao-card")).toHaveCount(1);
    await expect(
      page.locator(".carrossel-caes [data-carrossel-proximo]"),
    ).toHaveCount(0);
    await expect(
      page.locator('.carrossel-caes button[aria-label^="Página"]'),
    ).toHaveCount(0);
  } finally {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE caes SET publicado = 1 WHERE id IN ('c1', 'c3', 'c4', 'c5')"`,
      { cwd: root, stdio: "pipe" },
    );
  }
});

test("estante com link e avanço", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const ver = page.getByRole("link", { name: "Ver estante completa" });
  await expect(ver).toHaveAttribute("href", "/catalogo");
  const trilho = page.locator(".carrossel-estante .carrossel-trilho");
  const antes = await trilho.evaluate((el) => el.scrollLeft);
  const nomeAntes = await page
    .locator(".carrossel-destaque")
    .getByRole(h3Rex.role, h3Rex)
    .isVisible();
  expect(nomeAntes).toBe(true);
  await avancarRelogioComDeslize(page, trilho, antes);
  await expect(
    page.locator(".carrossel-destaque").getByRole(h3Rex.role, h3Rex),
  ).toBeVisible();
});

test("pausa por foco segura a fileira", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const regiao = page.locator("section.carrossel-caes");
  const trilho = regiao.locator(".carrossel-trilho");
  await trilho.focus();
  const scrollPausa = await trilho.evaluate((el) => el.scrollLeft);
  await page.clock.fastForward(5000);
  const scrollDepois = await trilho.evaluate((el) => el.scrollLeft);
  expect(scrollDepois).toBe(scrollPausa);
  await page.locator("body").click({ position: { x: 8, y: 8 } });
  await avancarRelogioComDeslize(page, trilho, scrollPausa);
});

test("avanço automático desliza no cartaz e na fileira", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const amostrasFileira: number[] = [];
  const inicioFileira = Date.now();
  while (Date.now() - inicioFileira < 5500) {
    amostrasFileira.push(
      await page
        .locator(".carrossel-caes .carrossel-trilho")
        .evaluate((el) => el.scrollLeft),
    );
    await page.waitForTimeout(100);
  }
  const alvoFileira = await page
    .locator(".carrossel-caes .carrossel-folha")
    .nth(1)
    .evaluate((el) => (el as HTMLElement).offsetLeft);
  expect(
    amostrasFileira.filter((v) => v > 0 && v < alvoFileira).length,
  ).toBeGreaterThan(0);

  const amostrasCartaz: number[] = [];
  const inicioCartaz = Date.now();
  while (Date.now() - inicioCartaz < 6500) {
    amostrasCartaz.push(
      await page.locator(cartazTrilho).evaluate((el) => el.scrollLeft),
    );
    await page.waitForTimeout(100);
  }
  const alvoCartaz = await page
    .locator(cartazTrilho)
    .evaluate((el) => el.clientWidth);
  expect(
    amostrasCartaz.filter((v) => v > 0 && v < alvoCartaz).length,
  ).toBeGreaterThan(0);
  await expect(
    page.locator(".carrossel-destaque").getByRole(h3Nina.role, h3Nina),
  ).toBeVisible();
});

test("fallback sem JavaScript na fileira de cães", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trilho = page.locator(".carrossel-caes .carrossel-trilho");
  const overflow = await trilho.evaluate(
    (el) => getComputedStyle(el).overflowX,
  );
  expect(["auto", "scroll"]).toContain(overflow);
  const snap = await trilho.evaluate(
    (el) => getComputedStyle(el).scrollSnapType,
  );
  expect(snap).toContain("x");
  const sb = await trilho.evaluate((el) => getComputedStyle(el).scrollbarWidth);
  expect(sb).toBe("none");
  await expect(
    page.locator(".carrossel-caes [data-carrossel-proximo]"),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Quero conhecer Rex (exemplo)" }),
  ).toBeVisible();
  const cortado = await page.evaluate(() => {
    const tr = document.querySelector(
      ".carrossel-caes .carrossel-trilho",
    ) as HTMLElement | null;
    if (!tr) {
      return false;
    }
    const box = tr.getBoundingClientRect();
    const visiveis = [...document.querySelectorAll(".carrossel-caes .cao-card")]
      .map((c) => c.getBoundingClientRect())
      .filter((r) => r.right > box.left + 1 && r.left < box.right - 1);
    return visiveis.some(
      (r) => r.right > box.right + 1 || r.left < box.left - 1,
    );
  });
  expect(cortado).toBe(false);
  await context.close();
});

test("estante página 2 em 1440 encosta nas bordas", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const regiao = page.locator(".carrossel-estante");
  await expect(
    regiao.getByRole("button", { name: "Página 1 de 2" }),
  ).toBeVisible();
  await expect(
    regiao.getByRole("button", { name: "Página 2 de 2" }),
  ).toBeVisible();
  const alvoFolha = await page
    .locator(".carrossel-estante .carrossel-trilho")
    .evaluate((el) => el.clientWidth);
  await regiao.getByRole("button", { name: "Página 2 de 2" }).click();
  await expect
    .poll(async () => {
      const scroll = await page
        .locator(".carrossel-estante .carrossel-trilho")
        .evaluate((el) => el.scrollLeft);
      return Math.abs(scroll - alvoFolha);
    })
    .toBeLessThanOrEqual(2);
  const dados = await page.evaluate(() => {
    const trilho = document.querySelector(
      ".carrossel-estante .carrossel-trilho",
    ) as HTMLElement;
    const tr = trilho.getBoundingClientRect();
    const folha2 = document.querySelector(
      ".carrossel-estante .carrossel-folha:nth-child(2)",
    );
    const card = folha2?.querySelector(".livro-card") as HTMLElement | null;
    const scrollOk = Math.abs(trilho.scrollLeft - trilho.clientWidth) <= 2;
    let encosta = false;
    if (card) {
      const r = card.getBoundingClientRect();
      encosta =
        Math.abs(r.left - tr.left) <= 1 && Math.abs(r.right - tr.right) <= 1;
    }
    return { scrollOk, encosta };
  });
  expect(dados.scrollOk, "scroll na página 2").toBe(true);
  expect(dados.encosta, "livro encosta nas bordas").toBe(true);
});

test("seta direita na fileira de cães avança uma página", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const trilho = page.locator(".carrossel-caes .carrossel-trilho");
  const antes = await trilho.evaluate((el) => el.scrollLeft);
  await trilho.focus();
  await page.keyboard.press("ArrowRight");
  const alvo = await trilho.evaluate((el) => el.clientWidth);
  await expect
    .poll(() => trilho.evaluate((el) => el.scrollLeft))
    .toBeGreaterThan(antes);
  await expect
    .poll(async () => {
      const scroll = await trilho.evaluate((el) => el.scrollLeft);
      return Math.abs(scroll - alvo);
    })
    .toBeLessThanOrEqual(2);
});

test("cartaz único adotável sem pontos Mostrar", async ({ page }) => {
  test.skip(process.env.CI !== "1", "só com CI=1");
  try {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE caes SET disponivel_para_adocao = 0 WHERE id != 'c1'"`,
      { cwd: root, stdio: "pipe" },
    );
    await page.goto("/");
    await expect(page.locator(".carrossel-destaque")).toBeVisible();
    await expect(
      page.locator('.carrossel-destaque button[aria-label^="Mostrar"]'),
    ).toHaveCount(0);
  } finally {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE caes SET disponivel_para_adocao = 1 WHERE id IN ('c1', 'c3')"`,
      { cwd: root, stdio: "pipe" },
    );
  }
});

test("fastForward 5000 avança fileira mas não troca cartaz", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/");
  const trilho = page.locator(".carrossel-caes .carrossel-trilho");
  const antes = await trilho.evaluate((el) => el.scrollLeft);
  await avancarRelogioComDeslize(page, trilho, antes);
  await expect(
    page.locator(".carrossel-destaque").getByRole(h3Rex.role, h3Rex),
  ).toBeVisible();
});
