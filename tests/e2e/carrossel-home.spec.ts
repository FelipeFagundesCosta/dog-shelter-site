import { execSync } from "node:child_process";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  INTERVALO_DESTAQUE_MS,
  INTERVALO_FAIXA_MS,
} from "../../src/lib/carrossel";
import {
  primeiroNomeCaoVisivel,
  primeiroTituloEstante,
} from "./carrossel-helpers";

const root = new URL("../..", import.meta.url).pathname.replace(/\/$/, "");

test.beforeAll(() => {
  test.skip(process.env.CI !== "1", "só com CI=1");
  execSync(
    `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "DELETE FROM animais WHERE nome LIKE '%Sem Marca%'"`,
    { cwd: root, stdio: "pipe" },
  );
});

const h3Rex = { role: "heading" as const, name: "Rex (exemplo)", level: 3 };
const h3Nina = { role: "heading" as const, name: "Nina (exemplo)", level: 3 };

const viewports = [
  { width: 1440, height: 900, estante: 3, caes: 3 },
  { width: 1024, height: 900, estante: 3, caes: 2 },
  { width: 768, height: 1024, estante: 2, caes: 2 },
  { width: 390, height: 844, estante: 1, caes: 1 },
] as const;

async function avancarRelogioFileira(
  page: import("@playwright/test").Page,
  nomeAntes: string,
): Promise<void> {
  await page.clock.fastForward(INTERVALO_FAIXA_MS);
  try {
    await expect.poll(() => primeiroNomeCaoVisivel(page)).not.toBe(nomeAntes);
  } catch {
    await page.clock.resume();
    await expect.poll(() => primeiroNomeCaoVisivel(page)).not.toBe(nomeAntes);
    if (typeof page.clock.pauseAt === "function") {
      await page.clock.pauseAt(new Date());
    }
  }
}

test("layout alinhado sem barra nem controles antigos", async ({ page }) => {
  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/");
    await page.waitForFunction(() => {
      const secoes = document.querySelectorAll("[data-carrossel]");
      return [...secoes].every(
        (s) => s.getAttribute("data-carrossel-pronto") === "1",
      );
    });
    await page.waitForFunction(() => {
      const trilho = document.querySelector(
        ".carrossel-caes .carrossel-trilho",
      ) as HTMLElement | null;
      if (!trilho) {
        return false;
      }
      const t = getComputedStyle(trilho).transform;
      if (t === "none") {
        return false;
      }
      return Math.abs(new DOMMatrix(t).m41) > 1;
    });

    await expect(page.getByRole("button", { name: "Anterior" })).toHaveCount(3);
    await expect(page.getByRole("button", { name: "Próximo" })).toHaveCount(3);
    await expect(
      page.getByRole("button", { name: "Pausar movimentação" }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Continuar movimentação" }),
    ).toHaveCount(0);
    await expect(page.locator("[data-carrossel-anterior]")).toHaveCount(3);
    await expect(page.locator("[data-carrossel-proximo]")).toHaveCount(3);
    await expect(page.locator("[data-carrossel-pausa]")).toHaveCount(0);

    const medidas = await page.evaluate(
      ({ vagasCaes, vagasEstante }) => {
        function cartoesInteirosNoTrilho(
          seletorTrilho: string,
          seletorCard: string,
          porPag: number,
        ) {
          const trilho = document.querySelector(seletorTrilho);
          if (!trilho) {
            return { visiveis: 0, union: null as DOMRect | null };
          }
          const palco = trilho.parentElement ?? trilho;
          const tr = palco.getBoundingClientRect();
          const cards = [...document.querySelectorAll(seletorCard)]
            .filter((el) => !el.hasAttribute("data-clone"))
            .map((el) => ({ el, r: el.getBoundingClientRect() }))
            .filter(({ r }) => {
              if (r.width <= 0) {
                return false;
              }
              const overlap =
                Math.min(r.right, tr.right) - Math.max(r.left, tr.left);
              return overlap >= r.width - 1;
            })
            .sort((a, b) => a.r.left - b.r.left)
            .slice(0, porPag)
            .map(({ el }) => el);
          if (cards.length === 0) {
            return { visiveis: 0, union: null };
          }
          let left = Number.POSITIVE_INFINITY;
          let right = Number.NEGATIVE_INFINITY;
          for (const c of cards) {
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
          ".carrossel-caes .carrossel-item:not([data-clone='1'])",
          vagasCaes,
        );
        const estante = cartoesInteirosNoTrilho(
          ".carrossel-estante .carrossel-trilho",
          ".carrossel-estante .carrossel-item:not([data-clone='1'])",
          vagasEstante,
        );
        const trilhos = [...document.querySelectorAll(".carrossel-trilho")].map(
          (el) => {
            const h = el as HTMLElement;
            const barra = h.offsetHeight - h.clientHeight;
            const sb = getComputedStyle(h).scrollbarWidth;
            return { barra, sb };
          },
        );
        return { caes, estante, trilhos };
      },
      { vagasCaes: vp.caes, vagasEstante: vp.estante },
    );

    expect(medidas.caes.visiveis).toBe(vp.caes);
    expect(medidas.estante.visiveis).toBe(vp.estante);
    for (const t of medidas.trilhos) {
      expect(t.barra).toBeLessThanOrEqual(1);
      expect(t.sb).toBe("none");
    }
    const trilhosAlinh = await page.evaluate(() => {
      function retanguloVisivelNoTrilho(
        trilhoSel: string,
        cardSel: string,
      ): DOMRect | null {
        const trilho = document.querySelector(trilhoSel);
        if (!trilho) {
          return null;
        }
        const palco = trilho.parentElement ?? trilho;
        const tr = palco.getBoundingClientRect();
        const visivel = [...document.querySelectorAll(cardSel)]
          .filter((el) => !el.closest('[data-clone="1"]'))
          .map((el) => el.getBoundingClientRect())
          .filter((r) => {
            if (r.width <= 0) {
              return false;
            }
            const overlap =
              Math.min(r.right, tr.right) - Math.max(r.left, tr.left);
            return overlap >= r.width - 1;
          })
          .sort((a, b) => a.left - b.left)[0];
        return visivel ?? null;
      }
      function retanguloConteudoPalco(sel: string): DOMRect | undefined {
        const palco = document.querySelector(sel);
        if (!palco) {
          return undefined;
        }
        const tr = palco.getBoundingClientRect();
        const cs = getComputedStyle(palco);
        const pl = parseFloat(cs.paddingLeft) || 0;
        const pr = parseFloat(cs.paddingRight) || 0;
        return {
          left: tr.left + pl,
          right: tr.right - pr,
          width: tr.width - pl - pr,
          top: tr.top,
          bottom: tr.bottom,
          height: tr.height,
          x: tr.left + pl,
          y: tr.top,
          toJSON: () => ({}),
        } as DOMRect;
      }
      const caesT = retanguloConteudoPalco(".carrossel-caes .carrossel-palco");
      const destT = retanguloConteudoPalco(
        ".carrossel-destaque .carrossel-palco",
      );
      const cartaz = retanguloVisivelNoTrilho(
        ".carrossel-destaque .carrossel-trilho",
        ".carrossel-destaque .destaque-adocao",
      );
      return { caesT, destT, cartaz };
    });
    if (trilhosAlinh.caesT && trilhosAlinh.destT && trilhosAlinh.cartaz) {
      const c = trilhosAlinh.cartaz;
      const caesT = trilhosAlinh.caesT;
      const destT = trilhosAlinh.destT;
      expect(Math.abs(c.left - caesT.left)).toBeLessThanOrEqual(1);
      expect(Math.abs(c.right - caesT.right)).toBeLessThanOrEqual(1);
      expect(Math.abs(c.width - caesT.width)).toBeLessThanOrEqual(1);
      expect(Math.abs(destT.left - caesT.left)).toBeLessThanOrEqual(1);
      expect(Math.abs(destT.width - caesT.width)).toBeLessThanOrEqual(1);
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
  await expect(ficha).toHaveAttribute("href", "/animais/rex-e2e00001");
  await expect(
    destaque.getByRole("link", { name: "Ver os 2 para adoção" }).first(),
  ).toHaveAttribute("href", "/adocao");
});

test("cartaz avança com relógio", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const destaque = page.locator(".carrossel-destaque");
  await expect(destaque.getByRole(h3Rex.role, h3Rex)).toBeVisible();
  await page.clock.fastForward(INTERVALO_DESTAQUE_MS);
  try {
    await expect
      .poll(() =>
        destaque
          .getByRole(h3Nina.role, h3Nina)
          .isVisible()
          .catch(() => false),
      )
      .toBe(true);
  } catch {
    await page.clock.resume();
    await expect(destaque.getByRole(h3Nina.role, h3Nina)).toBeVisible();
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
  await page.clock.fastForward(INTERVALO_DESTAQUE_MS);
  await expect(
    page.locator(".carrossel-destaque").getByRole(h3Rex.role, h3Rex),
  ).toBeVisible();
});

test("reduced motion não troca o cartaz", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  await page.clock.fastForward(INTERVALO_DESTAQUE_MS);
  const destaque = page.locator(".carrossel-destaque");
  await expect(destaque.getByRole(h3Rex.role, h3Rex)).toBeVisible();
  await expect(destaque.getByRole(h3Rex.role, h3Rex)).toBeVisible();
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
  const cards = regiao.locator(".carrossel-item:not([data-clone]) .cao-card");
  await expect(cards.nth(0)).toContainText("Rex (exemplo)");
  await expect(cards.nth(1)).toContainText("Nina (exemplo)");
  await expect(cards.nth(2)).toContainText("Thor (exemplo)");
  await expect(cards.nth(3)).toContainText("Luna (exemplo)");
  const rex = regiao
    .locator(".carrossel-item:not([data-clone]) .cao-card")
    .filter({ hasText: "Rex (exemplo)" });
  const nina = regiao
    .locator(".carrossel-item:not([data-clone]) .cao-card")
    .filter({ hasText: "Nina (exemplo)" });
  const thor = regiao
    .locator(".carrossel-item:not([data-clone]) .cao-card")
    .filter({ hasText: "Thor (exemplo)" });
  await expect(rex.getByText("Disponível para adoção")).toBeVisible();
  await expect(nina.getByText("Disponível para adoção")).toBeVisible();
  await expect(thor.getByText("Disponível para adoção")).toHaveCount(0);
});

test("pausar segura a fileira de cães", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const nomeAntes = await primeiroNomeCaoVisivel(page);
  expect(nomeAntes).toBeTruthy();
  await page.locator(".carrossel-caes").hover();
  await page.clock.fastForward(INTERVALO_FAIXA_MS);
  const meio = await primeiroNomeCaoVisivel(page);
  expect(meio).toBe(nomeAntes);
  await page.mouse.move(8, 8);
  await avancarRelogioFileira(page, nomeAntes!);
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
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE animais SET publicado = 0 WHERE id != 'c1'"`,
      { cwd: root, stdio: "pipe" },
    );
    await page.goto("/");
    await expect(page.locator(".carrossel-caes .cao-card")).toHaveCount(1);
    await expect(
      page.locator(".carrossel-caes [data-carrossel-proximo]"),
    ).toHaveCount(0);
    await expect(
      page.locator(".carrossel-caes [data-carrossel-anterior]"),
    ).toHaveCount(0);
    await expect(
      page.locator('.carrossel-caes button[aria-label^="Mostrar"]'),
    ).toHaveCount(0);
  } finally {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE animais SET publicado = 1 WHERE id IN ('c1', 'c3', 'c4', 'c5')"`,
      { cwd: root, stdio: "pipe" },
    );
  }
});

test("estante com link e avanço", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const ver = page.getByRole("link", { name: "Ver estante completa" });
  await expect(ver).toHaveAttribute("href", "/catalogo");
  const tituloAntes = await primeiroTituloEstante(page);
  expect(tituloAntes).toBeTruthy();
  await page.clock.fastForward(INTERVALO_FAIXA_MS);
  try {
    await expect.poll(() => primeiroTituloEstante(page)).not.toBe(tituloAntes);
  } catch {
    await page.clock.resume();
    await expect.poll(() => primeiroTituloEstante(page)).not.toBe(tituloAntes);
  }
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
  const nomePausa = await primeiroNomeCaoVisivel(page);
  await page.clock.fastForward(INTERVALO_FAIXA_MS);
  const nomeDepois = await primeiroNomeCaoVisivel(page);
  expect(nomeDepois).toBe(nomePausa);
  await page.locator("body").click({ position: { x: 8, y: 8 } });
  await avancarRelogioFileira(page, nomePausa!);
});

test("avanço automático desliza no cartaz e na fileira", async ({ page }) => {
  await page.clock.install();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const nomeAntes = await primeiroNomeCaoVisivel(page);
  await page.clock.fastForward(INTERVALO_FAIXA_MS);
  try {
    await expect.poll(() => primeiroNomeCaoVisivel(page)).not.toBe(nomeAntes);
  } catch {
    await page.clock.resume();
    await expect.poll(() => primeiroNomeCaoVisivel(page)).not.toBe(nomeAntes);
  }
  await page.clock.fastForward(INTERVALO_DESTAQUE_MS - INTERVALO_FAIXA_MS);
  await page.clock.fastForward(INTERVALO_DESTAQUE_MS);
  try {
    await expect(
      page.locator(".carrossel-destaque").getByRole(h3Nina.role, h3Nina),
    ).toBeVisible();
  } catch {
    await page.clock.resume();
    await expect(
      page.locator(".carrossel-destaque").getByRole(h3Nina.role, h3Nina),
    ).toBeVisible();
  }
});

test("fallback sem JavaScript na fileira de cães", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const palco = page.locator(".carrossel-caes .carrossel-palco");
  const overflow = await palco.evaluate((el) => getComputedStyle(el).overflowX);
  expect(overflow).toBe("hidden");
  const sb = await palco.evaluate((el) => getComputedStyle(el).scrollbarWidth);
  expect(sb).toBe("none");
  await expect(
    page.locator(".carrossel-caes [data-carrossel-proximo]"),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Quero conhecer Rex (exemplo)" }),
  ).toBeVisible();
  const cortado = await page.evaluate(() => {
    const trilho = document.querySelector(
      ".carrossel-caes .carrossel-trilho",
    ) as HTMLElement | null;
    const palco = trilho?.parentElement ?? trilho;
    if (!palco) {
      return false;
    }
    const box = palco.getBoundingClientRect();
    const visiveis = [...document.querySelectorAll(".carrossel-caes .cao-card")]
      .map((c) => c.getBoundingClientRect())
      .filter((r) => r.right > box.left + 1 && r.left < box.right - 1);
    return visiveis.some(
      (r) => r.right > box.right + 1 || r.left < box.left - 1,
    );
  });
  expect(cortado).toBe(false);
  const larguraPagina = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }));
  expect(larguraPagina.sw).toBeLessThanOrEqual(larguraPagina.cw + 1);
  await context.close();
});

test("estante página 2 em 1440 encosta nas bordas", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const regiao = page.locator(".carrossel-estante");
  await expect(
    regiao.getByRole("button", { name: /^Mostrar a partir de / }),
  ).toHaveCount(4);
  const proximo = regiao.getByRole("button", { name: "Próximo" });
  for (let i = 0; i < 3; i++) {
    await proximo.click();
    await expect
      .poll(() => regiao.locator(".carrossel-trilho").getAttribute("data-fase"))
      .toBe("assentado");
  }
  await expect.poll(() => primeiroTituloEstante(page)).toBe("Quixote");

  const dados = await page.evaluate(async () => {
    await document.fonts.ready;
    const trilho = document.querySelector(
      ".carrossel-estante .carrossel-trilho",
    ) as HTMLElement;
    const palco = trilho.parentElement ?? trilho;
    const tr = palco.getBoundingClientRect();
    const cs = getComputedStyle(palco);
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const innerLeft = tr.left + padL;
    const innerRight = tr.right - padR;
    const cards = [
      ...document.querySelectorAll(".carrossel-estante .carrossel-item"),
    ]
      .map((c) => c.getBoundingClientRect())
      .filter((r) => {
        if (r.width <= 0) {
          return false;
        }
        return (
          r.left >= innerLeft - 1 &&
          r.right <= innerRight + 1 &&
          r.top < tr.bottom &&
          r.bottom > tr.top
        );
      })
      .sort((a, b) => a.left - b.left)
      .slice(0, 3);
    if (cards.length < 3) {
      return { count: cards.length, encosta: false };
    }
    const unionLeft = cards[0].left;
    const unionRight = cards[2].right;
    return {
      count: cards.length,
      encosta:
        Math.abs(unionLeft - innerLeft) <= 1 &&
        Math.abs(unionRight - innerRight) <= 1,
    };
  });
  expect(dados.count).toBe(3);
  expect(dados.encosta).toBe(true);
});

test("setas com foco visível marinho na estante e dourado no painel", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForFunction(() => {
    const secoes = document.querySelectorAll("[data-carrossel]");
    return [...secoes].every(
      (s) => s.getAttribute("data-carrossel-pronto") === "1",
    );
  });

  const estanteProx = page.locator(
    ".carrossel-estante .carrossel-seta-proximo",
  );
  await estanteProx.focus();
  await expect(estanteProx).toHaveCSS("outline-width", "3px");
  await expect(estanteProx).toHaveCSS("outline-offset", "2px");
  await expect(estanteProx).toHaveCSS("outline-color", "rgb(15, 42, 72)");

  const caesProx = page.locator(".carrossel-caes .carrossel-seta-proximo");
  await caesProx.focus();
  await expect(caesProx).toHaveCSS("outline-width", "3px");
  await expect(caesProx).toHaveCSS("outline-offset", "2px");
  await expect(caesProx).toHaveCSS("outline-color", "rgb(234, 165, 38)");

  const destaqueProx = page.locator(
    ".carrossel-destaque .carrossel-seta-proximo",
  );
  if ((await destaqueProx.count()) > 0) {
    await destaqueProx.focus();
    await expect(destaqueProx).toHaveCSS("outline-width", "3px");
    await expect(destaqueProx).toHaveCSS("outline-offset", "2px");
    await expect(destaqueProx).toHaveCSS("outline-color", "rgb(234, 165, 38)");
  }
});

test("seta direita na fileira de cães avança uma página", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const trilho = page.locator(".carrossel-caes .carrossel-trilho");
  const antes = await primeiroNomeCaoVisivel(page);
  expect(antes).toBe("Rex (exemplo)");
  await trilho.focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => trilho.getAttribute("data-fase")).toBe("assentado");
  await expect.poll(() => primeiroNomeCaoVisivel(page)).toBe("Nina (exemplo)");
  const visiveis = await page.evaluate(() => {
    const trilho = document.querySelector(
      ".carrossel-caes .carrossel-trilho",
    ) as HTMLElement;
    const tr = (trilho.parentElement ?? trilho).getBoundingClientRect();
    return [...document.querySelectorAll(".carrossel-caes .cao-card")].filter(
      (el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.left >= tr.left - 1 && r.right <= tr.right + 1;
      },
    ).length;
  });
  expect(visiveis).toBe(3);
});

test("cartaz único adotável sem pontos Mostrar", async ({ page }) => {
  test.skip(process.env.CI !== "1", "só com CI=1");
  try {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE animais SET disponivel_para_adocao = 0 WHERE id != 'c1'"`,
      { cwd: root, stdio: "pipe" },
    );
    await page.goto("/");
    await expect(page.locator(".carrossel-destaque")).toBeVisible();
    await expect(
      page.locator('.carrossel-destaque button[aria-label^="Mostrar"]'),
    ).toHaveCount(0);
    await expect(
      page.locator(".carrossel-destaque [data-carrossel-proximo]"),
    ).toHaveCount(0);
  } finally {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE animais SET disponivel_para_adocao = 1 WHERE id IN ('c1', 'c3')"`,
      { cwd: root, stdio: "pipe" },
    );
  }
});

test("fastForward do intervalo da faixa avança fileira mas não troca cartaz", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/");
  const antes = await primeiroNomeCaoVisivel(page);
  await page.clock.fastForward(INTERVALO_FAIXA_MS);
  try {
    await expect.poll(() => primeiroNomeCaoVisivel(page)).not.toBe(antes);
  } catch {
    await page.clock.resume();
    await expect.poll(() => primeiroNomeCaoVisivel(page)).not.toBe(antes);
  }
  await expect(
    page.locator(".carrossel-destaque").getByRole(h3Rex.role, h3Rex),
  ).toBeVisible();
});

test("setas da estante e do cartaz não cobrem o card visível em 390", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.waitForFunction(() => {
    const sec = document.querySelector(".carrossel-estante");
    return sec?.getAttribute("data-carrossel-pronto") === "1";
  });

  const conflito = await page.evaluate(() => {
    function coleta(seletorRegiao: string) {
      const regiao = document.querySelector(seletorRegiao);
      if (!regiao) {
        return false;
      }
      const trilho = regiao.querySelector(".carrossel-trilho");
      if (!trilho) {
        return false;
      }
      const palco = trilho.parentElement ?? trilho;
      const tr = palco.getBoundingClientRect();
      const setas = [...regiao.querySelectorAll(".carrossel-seta")].map((el) =>
        el.getBoundingClientRect(),
      );
      const alvos = [
        ...regiao.querySelectorAll(
          ".carrossel-item:not([data-clone='1']) .titulo-livro, .carrossel-item:not([data-clone='1']) .autor, .carrossel-item:not([data-clone='1']) .preco, .carrossel-item:not([data-clone='1']) h3, .carrossel-item:not([data-clone='1']) a.btn, .carrossel-item:not([data-clone='1']) .destaque-botoes",
        ),
      ]
        .map((el) => {
          const r = el.getBoundingClientRect();
          const overlap =
            Math.min(r.right, tr.right) - Math.max(r.left, tr.left);
          if (overlap < r.width - 1) {
            return null;
          }
          return r;
        })
        .filter((r): r is DOMRect => r !== null);

      const inter = (a: DOMRect, b: DOMRect) =>
        !(
          a.right <= b.left ||
          a.left >= b.right ||
          a.bottom <= b.top ||
          a.top >= b.bottom
        );

      for (const s of setas) {
        for (const t of alvos) {
          if (inter(s, t)) {
            return true;
          }
        }
      }
      return false;
    }
    return coleta(".carrossel-estante") || coleta(".carrossel-destaque");
  });
  expect(conflito).toBe(false);
});

async function assertEstanteTresInteiros(
  page: import("@playwright/test").Page,
): Promise<void> {
  const precisaRolar = await page.evaluate(() => {
    const palco = document.querySelector(".carrossel-estante .carrossel-palco");
    if (!palco) {
      return false;
    }
    const r = palco.getBoundingClientRect();
    return r.top < 32 || r.bottom > window.innerHeight - 32;
  });
  if (precisaRolar) {
    await page
      .locator(".carrossel-estante .carrossel-palco")
      .scrollIntoViewIfNeeded();
  }
  const ok = await page.evaluate(async () => {
    await document.fonts.ready;
    const trilho = document.querySelector(
      ".carrossel-estante .carrossel-trilho",
    ) as HTMLElement | null;
    if (!trilho || trilho.getAttribute("data-fase") !== "assentado") {
      return { ok: false, reason: "trilho" };
    }
    const palco = trilho.parentElement as HTMLElement | null;
    if (!palco) {
      return { ok: false, reason: "palco" };
    }
    if (trilho.scrollWidth < palco.clientWidth + 50) {
      return {
        ok: false,
        reason: `trilho-estreito=${trilho.scrollWidth}/${palco.clientWidth}`,
      };
    }
    const tr = palco.getBoundingClientRect();
    const cardEls = [
      ...document.querySelectorAll(".carrossel-estante .carrossel-item"),
    ]
      .filter((el) => !el.hasAttribute("data-clone"))
      .filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.width <= 0) {
          return false;
        }
        const overlap = Math.min(r.right, tr.right) - Math.max(r.left, tr.left);
        return overlap >= r.width - 2 && r.top < tr.bottom && r.bottom > tr.top;
      })
      .sort(
        (a, b) =>
          a.getBoundingClientRect().left - b.getBoundingClientRect().left,
      );
    if (cardEls.length !== 3) {
      return { ok: false, reason: `count=${cardEls.length}` };
    }
    const cards = cardEls.map((el) => el.getBoundingClientRect());
    const cortado = cards.some(
      (r) => r.left < tr.left - 1 || r.right > tr.right + 1,
    );
    if (cortado) {
      return { ok: false, reason: "cortado" };
    }
    const gapPx = 16;
    for (let i = 0; i < cards.length - 1; i++) {
      const espaco = cards[i + 1].left - cards[i].right;
      if (espaco > gapPx + 2) {
        return { ok: false, reason: "vao" };
      }
    }
    let fundo = 0;
    const amostras = 24;
    for (let i = 0; i < amostras; i++) {
      const x = tr.left + (tr.width * (i + 0.5)) / amostras;
      const y = tr.top + tr.height / 2;
      const hit = document.elementFromPoint(x, y);
      if (hit === palco) {
        fundo += 1;
      }
    }
    if (fundo > amostras / 2) {
      return { ok: false, reason: `palco-creme=${fundo}/${amostras}` };
    }
    for (const el of cardEls) {
      const alvo =
        el.querySelector<HTMLElement>(
          ".capa-poster, .capa-wrap img, .cao-card",
        ) ??
        el.querySelector<HTMLElement>(".livro-card, article") ??
        el;
      const r = alvo.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) {
        return { ok: false, reason: "card-sem-caixa" };
      }
      const tr2 = palco.getBoundingClientRect();
      const x = Math.round(
        Math.max(tr2.left + 6, Math.min(r.left + r.width / 2, tr2.right - 6)),
      );
      const y = Math.round(
        Math.max(
          Math.max(tr2.top + 6, 1),
          Math.min(r.top + Math.min(24, r.height / 3), tr2.bottom - 6),
        ),
      );
      if (y > window.innerHeight - 1 || x > window.innerWidth - 1) {
        return { ok: false, reason: `coords-fora-viewport:${x},${y}` };
      }
      const hit = document.elementFromPoint(x, y);
      if (!hit || (hit !== el && !el.contains(hit))) {
        const palcoHit = hit === palco;
        return {
          ok: false,
          reason: `elementFromPoint-card:${hit?.nodeName?.toLowerCase() ?? "null"}${palcoHit ? "+palco" : ""}`,
        };
      }
    }
    return { ok: true, reason: "" };
  });
  expect(ok.ok, ok.reason).toBe(true);
}

async function assertEstanteUmInteiro(
  page: import("@playwright/test").Page,
): Promise<void> {
  const precisaRolar = await page.evaluate(() => {
    const palco = document.querySelector(".carrossel-estante .carrossel-palco");
    if (!palco) {
      return false;
    }
    const r = palco.getBoundingClientRect();
    return r.top < 32 || r.bottom > window.innerHeight - 32;
  });
  if (precisaRolar) {
    await page
      .locator(".carrossel-estante .carrossel-palco")
      .scrollIntoViewIfNeeded();
  }
  const ok = await page.evaluate(async () => {
    await document.fonts.ready;
    const trilho = document.querySelector(
      ".carrossel-estante .carrossel-trilho",
    ) as HTMLElement | null;
    if (!trilho || trilho.getAttribute("data-fase") !== "assentado") {
      return { ok: false, reason: "trilho" };
    }
    const palco = trilho.parentElement as HTMLElement | null;
    if (!palco) {
      return { ok: false, reason: "palco" };
    }
    if (trilho.scrollWidth < palco.clientWidth + 50) {
      return {
        ok: false,
        reason: `trilho-estreito=${trilho.scrollWidth}/${palco.clientWidth}`,
      };
    }
    const tr = palco.getBoundingClientRect();
    const cardEls = [
      ...document.querySelectorAll(".carrossel-estante .carrossel-item"),
    ]
      .filter((el) => !el.hasAttribute("data-clone"))
      .filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.width <= 0) {
          return false;
        }
        const overlap = Math.min(r.right, tr.right) - Math.max(r.left, tr.left);
        return overlap >= r.width - 2 && r.top < tr.bottom && r.bottom > tr.top;
      })
      .sort(
        (a, b) =>
          a.getBoundingClientRect().left - b.getBoundingClientRect().left,
      );
    if (cardEls.length !== 1) {
      return { ok: false, reason: `count=${cardEls.length}` };
    }
    const rCard = cardEls[0].getBoundingClientRect();
    if (rCard.left < tr.left - 1 || rCard.right > tr.right + 1) {
      return { ok: false, reason: "cortado" };
    }
    const alvoVisivel =
      cardEls[0].querySelector<HTMLElement>(
        ".capa-poster, .capa-wrap img, .cao-card",
      ) ??
      cardEls[0].querySelector<HTMLElement>(".livro-card, article") ??
      cardEls[0];
    const r = alvoVisivel.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) {
      return { ok: false, reason: "card-sem-caixa" };
    }
    const tr2 = palco.getBoundingClientRect();
    const x = Math.round(
      Math.max(tr2.left + 6, Math.min(r.left + r.width / 2, tr2.right - 6)),
    );
    const y = Math.round(
      Math.max(
        Math.max(tr2.top + 6, 1),
        Math.min(r.top + Math.min(24, r.height / 3), tr2.bottom - 6),
      ),
    );
    if (y > window.innerHeight - 1 || x > window.innerWidth - 1) {
      return { ok: false, reason: `coords-fora-viewport:${x},${y}` };
    }
    const hit = document.elementFromPoint(x, y);
    if (!hit || (hit !== cardEls[0] && !cardEls[0].contains(hit))) {
      return {
        ok: false,
        reason: `elementFromPoint-card:${hit?.nodeName?.toLowerCase() ?? "null"}`,
      };
    }
    let fundo = 0;
    const amostras = 12;
    for (let i = 0; i < amostras; i++) {
      const px = tr.left + (tr.width * (i + 0.5)) / amostras;
      const py = tr.top + tr.height / 2;
      const h = document.elementFromPoint(px, py);
      if (h === palco) {
        fundo += 1;
      }
    }
    if (fundo > amostras / 2) {
      return { ok: false, reason: `palco-creme=${fundo}/${amostras}` };
    }
    return { ok: true, reason: "" };
  });
  expect(ok.ok, ok.reason).toBe(true);
}

test("estante com oito livros mostra três inteiros em 1024 e 1440", async ({
  page,
}) => {
  const sqlInsert = `INSERT INTO livros (id, codigo, numero, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco_centavos, status, publicado, capa_chave, criado_em, atualizado_em) VALUES ('e2e-l6', 'CQ-0006', 6, 'O Mulato (exemplo)', 'Aluísio Azevedo (exemplo)', 'Infantil', 'o mulato (exemplo)', 'aluisio azevedo (exemplo)', 'infantil', 'bom', 2200, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'), ('e2e-l7', 'CQ-0007', 7, 'Memórias Póstumas (exemplo)', 'Machado (exemplo)', 'Biografia', 'memorias postumas (exemplo)', 'machado (exemplo)', 'biografia', 'bom', 1800, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'), ('e2e-l8', 'CQ-0008', 8, 'Cinco Minutos (exemplo)', 'Alencar (exemplo)', 'Autoajuda', 'cinco minutos (exemplo)', 'alencar (exemplo)', 'autoajuda', 'bom', 900, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'), ('e2e-l9', 'CQ-0009', 9, 'Dom Quixote extra (exemplo)', 'Cervantes (exemplo)', 'Drama', 'dom quixote extra (exemplo)', 'cervantes (exemplo)', 'drama', 'bom', 3000, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z');`;
  try {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "${sqlInsert}"`,
      { cwd: root, stdio: "pipe" },
    );
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE sequencias SET valor = 9 WHERE nome = 'livro';"`,
      { cwd: root, stdio: "pipe" },
    );
    for (const width of [1024, 1440] as const) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await page.waitForFunction(() => {
        const sec = document.querySelector(".carrossel-estante");
        return (
          sec?.getAttribute("data-carrossel-pronto") === "1" &&
          document.querySelectorAll(
            '.carrossel-estante button[aria-label^="Mostrar a partir de "]',
          ).length >= 8
        );
      });
      await assertEstanteTresInteiros(page);
      const regiao = page.locator(".carrossel-estante");
      await regiao.getByRole("button", { name: "Próximo" }).click();
      await expect
        .poll(() =>
          regiao.locator(".carrossel-trilho").getAttribute("data-fase"),
        )
        .toBe("assentado");
      await assertEstanteTresInteiros(page);
      await regiao.getByRole("button", { name: "Anterior" }).click();
      await expect
        .poll(() =>
          regiao.locator(".carrossel-trilho").getAttribute("data-fase"),
        )
        .toBe("assentado");
      await assertEstanteTresInteiros(page);
      await page.setViewportSize({ width: width - 200, height: 900 });
      await page.setViewportSize({ width, height: 900 });
      await page.waitForFunction(() => {
        const sec = document.querySelector(".carrossel-estante");
        const trilho = document.querySelector(
          ".carrossel-estante .carrossel-trilho",
        );
        return (
          sec?.getAttribute("data-carrossel-pronto") === "1" &&
          trilho?.getAttribute("data-fase") === "assentado"
        );
      });
      await assertEstanteTresInteiros(page);
      const regiaoLoop = page.locator(".carrossel-estante");
      const pontos = await regiaoLoop
        .getByRole("button", { name: /^Mostrar a partir de / })
        .count();
      const esperarRepouso = async () => {
        await expect
          .poll(() =>
            regiaoLoop.locator(".carrossel-trilho").getAttribute("data-fase"),
          )
          .toBe("assentado");
        await expect
          .poll(() => regiaoLoop.getAttribute("data-carrossel-pronto"))
          .toBe("1");
      };
      for (let i = 0; i < pontos - 1; i++) {
        await regiaoLoop.getByRole("button", { name: "Próximo" }).click();
        await esperarRepouso();
      }
      await regiaoLoop.getByRole("button", { name: "Próximo" }).click();
      await esperarRepouso();
      await assertEstanteTresInteiros(page);
      for (let i = 0; i < pontos; i++) {
        await regiaoLoop.getByRole("button", { name: "Anterior" }).click();
        await esperarRepouso();
      }
      await assertEstanteTresInteiros(page);
    }
  } finally {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "DELETE FROM livros WHERE id IN ('e2e-l6','e2e-l7','e2e-l8','e2e-l9'); UPDATE sequencias SET valor = 15 WHERE nome = 'livro';"`,
      { cwd: root, stdio: "pipe" },
    );
  }
});

test("estante com oito livros mostra um inteiro em 390", async ({ page }) => {
  const sqlInsert = `INSERT INTO livros (id, codigo, numero, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco_centavos, status, publicado, capa_chave, criado_em, atualizado_em) VALUES ('e2e-l6', 'CQ-0006', 6, 'O Mulato (exemplo)', 'Aluísio Azevedo (exemplo)', 'Infantil', 'o mulato (exemplo)', 'aluisio azevedo (exemplo)', 'infantil', 'bom', 2200, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'), ('e2e-l7', 'CQ-0007', 7, 'Memórias Póstumas (exemplo)', 'Machado (exemplo)', 'Biografia', 'memorias postumas (exemplo)', 'machado (exemplo)', 'biografia', 'bom', 1800, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'), ('e2e-l8', 'CQ-0008', 8, 'Cinco Minutos (exemplo)', 'Alencar (exemplo)', 'Autoajuda', 'cinco minutos (exemplo)', 'alencar (exemplo)', 'autoajuda', 'bom', 900, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'), ('e2e-l9', 'CQ-0009', 9, 'Dom Quixote extra (exemplo)', 'Cervantes (exemplo)', 'Drama', 'dom quixote extra (exemplo)', 'cervantes (exemplo)', 'drama', 'bom', 3000, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z');`;
  try {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "${sqlInsert}"`,
      { cwd: root, stdio: "pipe" },
    );
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE sequencias SET valor = 9 WHERE nome = 'livro';"`,
      { cwd: root, stdio: "pipe" },
    );
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.waitForFunction(() => {
      const sec = document.querySelector(".carrossel-estante");
      return (
        sec?.getAttribute("data-carrossel-pronto") === "1" &&
        document.querySelectorAll(
          '.carrossel-estante button[aria-label^="Mostrar a partir de "]',
        ).length >= 8
      );
    });
    const regiao = page.locator(".carrossel-estante");
    const checkUm = () => assertEstanteUmInteiro(page);
    await checkUm();
    await regiao.getByRole("button", { name: "Próximo" }).click();
    await expect
      .poll(() => regiao.locator(".carrossel-trilho").getAttribute("data-fase"))
      .toBe("assentado");
    await checkUm();
    await regiao.getByRole("button", { name: "Anterior" }).click();
    await expect
      .poll(() => regiao.locator(".carrossel-trilho").getAttribute("data-fase"))
      .toBe("assentado");
    await checkUm();
    const pontos = await regiao
      .getByRole("button", { name: /^Mostrar a partir de / })
      .count();
    for (let i = 0; i < pontos - 1; i++) {
      await regiao.getByRole("button", { name: "Próximo" }).click();
      await expect
        .poll(() =>
          regiao.locator(".carrossel-trilho").getAttribute("data-fase"),
        )
        .toBe("assentado");
      await checkUm();
    }
    await regiao.getByRole("button", { name: "Próximo" }).click();
    await expect
      .poll(() => regiao.locator(".carrossel-trilho").getAttribute("data-fase"))
      .toBe("assentado");
    await checkUm();
    for (let i = 0; i < pontos; i++) {
      await regiao.getByRole("button", { name: "Anterior" }).click();
      await expect
        .poll(() =>
          regiao.locator(".carrossel-trilho").getAttribute("data-fase"),
        )
        .toBe("assentado");
      await checkUm();
    }
    await page.setViewportSize({ width: 360, height: 844 });
    await page.setViewportSize({ width: 390, height: 844 });
    await expect
      .poll(async () => {
        try {
          await assertEstanteUmInteiro(page);
          return true;
        } catch {
          return false;
        }
      })
      .toBe(true);
  } finally {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "DELETE FROM livros WHERE id IN ('e2e-l6','e2e-l7','e2e-l8','e2e-l9'); UPDATE sequencias SET valor = 15 WHERE nome = 'livro';"`,
      { cwd: root, stdio: "pipe" },
    );
  }
});

const viewportsSetasLado = [
  { width: 1440, height: 900 },
  { width: 1024, height: 900 },
  { width: 768, height: 1024 },
] as const;

const regioesSetasLado = [
  ".carrossel-estante",
  ".carrossel-caes",
  ".carrossel-destaque",
] as const;

test("setas laterais inteiras sem recorte em 1440, 1024 e 768", async ({
  page,
}) => {
  for (const vp of viewportsSetasLado) {
    await page.setViewportSize(vp);
    await page.goto("/");
    await page.waitForFunction(() => {
      const secoes = document.querySelectorAll("[data-carrossel]");
      return [...secoes].every(
        (s) => s.getAttribute("data-carrossel-pronto") === "1",
      );
    });
    await page.waitForFunction(() => document.fonts.ready);

    const errosTotais: string[] = [];

    for (const sel of regioesSetasLado) {
      const env = page.locator(`${sel} .carrossel-palco-env`);
      if ((await env.count()) === 0) {
        continue;
      }
      await env.scrollIntoViewIfNeeded();

      const falhas = await page.evaluate(
        ({ regiaoSel, largura }: { regiaoSel: string; largura: number }) => {
          const erros: string[] = [];
          const regiao = document.querySelector(regiaoSel);
          if (!regiao) {
            return erros;
          }

          function ancestraisComOverflowOculto(el: Element): Element[] {
            const list: Element[] = [];
            let atual: Element | null = el.parentElement;
            while (atual) {
              const cs = getComputedStyle(atual);
              if (
                cs.overflow === "hidden" ||
                cs.overflowX === "hidden" ||
                cs.overflowX === "clip"
              ) {
                list.push(atual);
              }
              atual = atual.parentElement;
            }
            return list;
          }

          function setaDentroRecorte(btn: HTMLElement): string | null {
            const r = btn.getBoundingClientRect();
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            if (
              r.left < -0.5 ||
              r.top < -0.5 ||
              r.right > vw + 0.5 ||
              r.bottom > vh + 0.5
            ) {
              return `viewport:${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)}`;
            }
            for (const anc of ancestraisComOverflowOculto(btn)) {
              const ar = anc.getBoundingClientRect();
              if (r.left < ar.left - 0.5 || r.right > ar.right + 0.5) {
                const hitEsq = r.left + 3;
                const hitDir = r.right - 3;
                const cy = r.top + r.height / 2;
                const hitE = document.elementFromPoint(hitEsq, cy);
                const hitD = document.elementFromPoint(hitDir, cy);
                const contem = (h: Element | null) =>
                  h !== null && (btn === h || btn.contains(h));
                if (!contem(hitE) || !contem(hitD)) {
                  return `overflow-ancestral:${anc.className || anc.tagName}`;
                }
              }
            }
            return null;
          }

          function bordaExternaClicavel(btn: HTMLElement): string | null {
            const r = btn.getBoundingClientRect();
            const cy = r.top + r.height / 2;
            const isAnterior = btn.hasAttribute("data-carrossel-anterior");
            const px = isAnterior ? r.left + 3 : r.right - 3;
            const hit = document.elementFromPoint(px, cy);
            if (!hit || (hit !== btn && !btn.contains(hit))) {
              const nome = hit?.nodeName?.toLowerCase() ?? "null";
              const cls =
                hit instanceof HTMLElement ? hit.className.slice(0, 40) : "";
              return `elementFromPoint:${nome}.${cls}`;
            }
            return null;
          }

          const setas = [
            ...regiao.querySelectorAll<HTMLElement>(".carrossel-seta"),
          ].filter(
            (b) =>
              b.hasAttribute("data-carrossel-anterior") ||
              b.hasAttribute("data-carrossel-proximo"),
          );
          if (setas.length === 0) {
            return erros;
          }
          const palco = regiao.querySelector(".carrossel-palco");
          const envEl = regiao.querySelector(".carrossel-palco-env");
          if (palco && [...setas].some((s) => palco.contains(s))) {
            erros.push(`${regiaoSel}@${largura}:seta-dentro-palco`);
          }
          if (envEl) {
            for (const s of setas) {
              if (!envEl.contains(s)) {
                erros.push(`${regiaoSel}@${largura}:seta-fora-env`);
              }
            }
          }
          for (const s of setas) {
            const cs = getComputedStyle(s);
            if (cs.position === "static") {
              erros.push(`${regiaoSel}@${largura}:seta-estatica-lado`);
            }
          }
          for (const s of setas) {
            const rec = setaDentroRecorte(s);
            if (rec) {
              erros.push(
                `${regiaoSel}@${s.getAttribute("aria-label")}@${largura}:${rec}`,
              );
            }
            const borda = bordaExternaClicavel(s);
            if (borda) {
              erros.push(
                `${regiaoSel}@${s.getAttribute("aria-label")}@${largura}:${borda}`,
              );
            }
          }
          return erros;
        },
        { regiaoSel: sel, largura: vp.width },
      );

      errosTotais.push(...falhas);
    }

    expect(errosTotais, errosTotais.join("; ")).toEqual([]);
  }
});

test("setas laterais sobrevivem resize 1440 → 768 → 390 → 1440", async ({
  page,
}) => {
  const sequencia = [
    { width: 1440, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 1440, height: 900 },
  ] as const;

  await page.setViewportSize(sequencia[0]);
  await page.goto("/");
  await page.waitForFunction(() => {
    const secoes = document.querySelectorAll("[data-carrossel]");
    return [...secoes].every(
      (s) => s.getAttribute("data-carrossel-pronto") === "1",
    );
  });

  for (const vp of sequencia.slice(1)) {
    await page.setViewportSize(vp);
    await page.waitForFunction(() => {
      const secoes = document.querySelectorAll("[data-carrossel]");
      return [...secoes].every(
        (s) => s.getAttribute("data-carrossel-pronto") === "1",
      );
    });
  }

  await page.waitForFunction(() => document.fonts.ready);

  await page
    .locator(".carrossel-estante .carrossel-palco-env")
    .scrollIntoViewIfNeeded();

  const okLado = await page.evaluate(() => {
    const estante = document.querySelector(".carrossel-estante");
    if (!estante) {
      return false;
    }
    const setas = [...estante.querySelectorAll<HTMLElement>(".carrossel-seta")];
    if (setas.length !== 2) {
      return false;
    }
    for (const s of setas) {
      const r = s.getBoundingClientRect();
      if (r.width < 44 || r.height < 44) {
        return false;
      }
      const cy = r.top + r.height / 2;
      const px = s.hasAttribute("data-carrossel-anterior")
        ? r.left + 3
        : r.right - 3;
      const hit = document.elementFromPoint(px, cy);
      if (!hit || (hit !== s && !s.contains(hit))) {
        return false;
      }
    }
    return !estante.querySelector(
      "[data-carrossel-controles]:not([hidden]) .carrossel-seta",
    );
  });
  expect(okLado).toBe(true);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(() => {
    const sec = document.querySelector(".carrossel-estante");
    return sec?.getAttribute("data-carrossel-pronto") === "1";
  });
  const controlesOk = await page.evaluate(() => {
    const regiao = document.querySelector(".carrossel-estante");
    if (!regiao) {
      return false;
    }
    const controles = regiao.querySelector("[data-carrossel-controles]");
    if (!controles || controles.hasAttribute("hidden")) {
      return false;
    }
    const setas = [...controles.querySelectorAll(".carrossel-seta")];
    return setas.length === 2;
  });
  expect(controlesOk).toBe(true);
});

async function aguardarAssentado(
  regiao: import("@playwright/test").Locator,
): Promise<void> {
  await expect
    .poll(() => regiao.locator(".carrossel-trilho").getAttribute("data-fase"))
    .toBe("assentado");
}

async function clicarSetaCarrossel(
  page: import("@playwright/test").Page,
  regiaoSel: string,
  nome: "Anterior" | "Próximo",
  vezes: number,
): Promise<boolean> {
  const regiao = page.locator(regiaoSel);
  const btn = regiao.getByRole("button", { name: nome });
  if ((await btn.count()) === 0) {
    return false;
  }
  for (let i = 0; i < vezes; i++) {
    await btn.click();
    await aguardarAssentado(regiao);
  }
  return true;
}

async function assertBordasVisiveisNoPalco(
  page: import("@playwright/test").Page,
  regiaoSel: string,
  cardSel: string,
  maxCards: number,
): Promise<void> {
  const regiao = page.locator(regiaoSel);
  await regiao.scrollIntoViewIfNeeded();
  const palco = regiao.locator(".carrossel-palco");
  const clip = await palco.evaluate((el) => {
    const tr = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const pl = parseFloat(cs.paddingLeft) || 0;
    const pr = parseFloat(cs.paddingRight) || 0;
    const pt = parseFloat(cs.paddingTop) || 0;
    const pb = parseFloat(cs.paddingBottom) || 0;
    return {
      left: tr.left + pl,
      right: tr.right - pr,
      top: tr.top + pt,
      bottom: tr.bottom - pb,
    };
  });
  const items = regiao.locator(".carrossel-item:not([data-clone])");
  const total = await items.count();
  const visiveis: { idx: number; left: number; right: number }[] = [];
  for (let i = 0; i < total; i++) {
    const item = items.nth(i);
    const box = await item.boundingBox();
    if (!box || box.width < 1) {
      continue;
    }
    const itemRight = box.x + box.width;
    const itemBottom = box.y + box.height;
    if (
      itemRight > clip.left &&
      box.x < clip.right &&
      itemBottom > clip.top &&
      box.y < clip.bottom
    ) {
      visiveis.push({ idx: i, left: box.x, right: itemRight });
    }
  }
  visiveis.sort((a, b) => a.left - b.left);
  const folha = visiveis.slice(0, maxCards);
  const tol = 1;
  for (const { idx } of folha) {
    const item = items.nth(idx);
    const box = await item.boundingBox();
    expect(box).toBeTruthy();
    expect(box!.x).toBeGreaterThanOrEqual(clip.left - tol);
    expect(box!.x + box!.width).toBeLessThanOrEqual(clip.right + tol);
    const ok = await item.evaluate(
      (node, borda) => {
        const card =
          node.querySelector<HTMLElement>(borda.cardSel) ??
          (node as HTMLElement);
        const r = card.getBoundingClientRect();
        const cy = Math.round(r.top + r.height / 2);
        function acerta(x: number): boolean {
          return document.elementsFromPoint(x, cy).some((hit) => {
            if (
              hit instanceof HTMLElement &&
              hit.classList.contains("carrossel-seta")
            ) {
              return false;
            }
            return node === hit || node.contains(hit);
          });
        }
        return (
          acerta(Math.round(r.left + 1)) && acerta(Math.round(r.right - 1))
        );
      },
      { cardSel },
    );
    expect(ok).toBe(true);
  }
}

async function assertBordasEstanteECaes(
  page: import("@playwright/test").Page,
  estanteMax: number,
  caesMax: number,
): Promise<void> {
  await assertBordasVisiveisNoPalco(
    page,
    ".carrossel-estante",
    ".livro-card",
    estanteMax,
  );
  const caesSetas = page.locator(".carrossel-caes button.carrossel-seta");
  if ((await caesSetas.count()) > 0) {
    await assertBordasVisiveisNoPalco(
      page,
      ".carrossel-caes",
      ".cao-card",
      caesMax,
    );
  }
}

async function aguardarHomeCarrossel(
  page: import("@playwright/test").Page,
): Promise<void> {
  await page.waitForFunction(() => document.fonts.ready);
  await page.waitForFunction(() => {
    const secoes = document.querySelectorAll("[data-carrossel]");
    return [...secoes].every(
      (s) => s.getAttribute("data-carrossel-pronto") === "1",
    );
  });
}

test("bordas marinho dos cards visíveis não somem no clip do palco", async ({
  page,
}) => {
  test.setTimeout(180_000);
  const passosAteUltimo = 3;
  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/");
    await aguardarHomeCarrossel(page);
    const estanteMax = vp.estante;
    const caesMax = vp.caes;

    await assertBordasEstanteECaes(page, estanteMax, caesMax);

    for (let n = 1; n <= 3; n++) {
      const ok = await clicarSetaCarrossel(
        page,
        ".carrossel-estante",
        "Próximo",
        1,
      );
      if (!ok) {
        break;
      }
      await assertBordasEstanteECaes(page, estanteMax, caesMax);
    }

    for (let n = 0; n < 2; n++) {
      const ok = await clicarSetaCarrossel(
        page,
        ".carrossel-estante",
        "Anterior",
        1,
      );
      if (!ok) {
        break;
      }
      await assertBordasEstanteECaes(page, estanteMax, caesMax);
    }

    await page.goto("/");
    await aguardarHomeCarrossel(page);
    await assertBordasEstanteECaes(page, estanteMax, caesMax);

    const posUltimo = await clicarSetaCarrossel(
      page,
      ".carrossel-estante",
      "Próximo",
      passosAteUltimo,
    );
    if (posUltimo) {
      await assertBordasEstanteECaes(page, estanteMax, caesMax);
      await clicarSetaCarrossel(page, ".carrossel-estante", "Próximo", 1);
      await assertBordasEstanteECaes(page, estanteMax, caesMax);
    }

    await page.goto("/");
    await aguardarHomeCarrossel(page);
    await assertBordasEstanteECaes(page, estanteMax, caesMax);
    await clicarSetaCarrossel(page, ".carrossel-estante", "Anterior", 1);
    await assertBordasEstanteECaes(page, estanteMax, caesMax);

    const caesSetas = page.locator(".carrossel-caes button.carrossel-seta");
    if ((await caesSetas.count()) > 0) {
      for (let n = 1; n <= 3; n++) {
        await clicarSetaCarrossel(page, ".carrossel-caes", "Próximo", 1);
        await assertBordasVisiveisNoPalco(
          page,
          ".carrossel-caes",
          ".cao-card",
          caesMax,
        );
      }
      await clicarSetaCarrossel(page, ".carrossel-caes", "Próximo", 1);
      await assertBordasVisiveisNoPalco(
        page,
        ".carrossel-caes",
        ".cao-card",
        caesMax,
      );
    }
  }
});
