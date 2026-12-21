import { execSync } from "node:child_process";
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VETOR_PIX =
  "00020126390014br.gov.bcb.pix0117teste@example.com5204000053039865802BR5911CAO QUIXOTE6009SAO PAULO63040813";

const PALETA = new Set([
  "#f9e9c8",
  "#fbf3e2",
  "#f2dcb5",
  "#0f2a48",
  "#16335c",
  "#284c7a",
  "#d35013",
  "#b8460f",
  "#a13c0d",
  "#f8ce99",
  "#eaa526",
  "#f7f7f2",
  "#ffffff",
  "#0b2046",
  "#5e7a5a",
  "#8c3b2e",
  "#2e2e2e",
]);

function paraHex(valor: string): string | null {
  const t = valor.trim().toLowerCase();
  if (t === "transparent" || t === "rgba(0, 0, 0, 0)") return "transparent";
  const m = t.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
  if (!m) return null;
  const h = (n: number) => n.toString(16).padStart(2, "0");
  return `#${h(Number(m[1]))}${h(Number(m[2]))}${h(Number(m[3]))}`;
}

const rotas = [
  "/",
  "/catalogo",
  "/contato",
  "/doar",
  "/doar-livros",
  "/animais",
  "/adocao",
  "/transparencia",
  "/privacidade",
  "/pagina-que-nao-existe",
];

const larguras: Array<[number, number]> = [
  [390, 844],
  [768, 1024],
  [1440, 900],
];

for (const rota of rotas) {
  for (const [w, h] of larguras) {
    test(`fidelidade ${rota} ${w}px`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.goto(rota);
      const overflow = await page.evaluate(() => {
        const el = document.documentElement;
        return el.scrollWidth <= el.clientWidth + 1;
      });
      expect(overflow).toBe(true);

      const samples = page
        .locator("body *")
        .filter({ hasNot: page.locator("[hidden]") });
      const total = Math.min(await samples.count(), 200);
      for (let i = 0; i < total; i++) {
        const el = samples.nth(i);
        const visivel = await el.isVisible().catch(() => false);
        if (!visivel) continue;
        const tag = await el.evaluate((n) => n.tagName);
        if (
          [
            "INPUT",
            "BUTTON",
            "SCRIPT",
            "STYLE",
            "SVG",
            "PATH",
            "LINE",
            "CIRCLE",
            "POLYGON",
            "IMG",
            "ELLIPSE",
            "HR",
          ].includes(tag)
        ) {
          continue;
        }
        const estilos = await el.evaluate((node) => {
          const cs = getComputedStyle(node);
          const borda = parseFloat(cs.borderTopWidth) > 0;
          return {
            color: cs.color,
            backgroundColor: cs.backgroundColor,
            borderColor: borda ? cs.borderTopColor : "",
            font: cs.fontFamily,
            texto: (node.textContent ?? "").trim().length > 0,
          };
        });
        for (const prop of [
          estilos.color,
          estilos.backgroundColor,
          estilos.borderColor,
        ]) {
          if (!prop) continue;
          const hex = paraHex(prop);
          if (hex && hex !== "transparent" && !PALETA.has(hex)) {
            expect(
              PALETA.has(hex),
              `cor fora da paleta: ${hex} em ${rota}`,
            ).toBe(true);
          }
        }
        if (estilos.texto) {
          const f = estilos.font.toLowerCase();
          expect(
            f.includes("lilita one") ||
              f.includes("alegreya") ||
              f.includes("nunito"),
          ).toBe(true);
        }
      }

      if (rota === "/" && w === 1440) {
        await expect(
          page.getByRole("link", { name: "Ir para a estante", exact: true }),
        ).toBeVisible();
        await expect(
          page.getByRole("link", { name: "Quero doar livros" }),
        ).toBeVisible();
        await expect(page.locator("#botao-menu")).toBeHidden();
      }

      if (rota === "/catalogo" && w === 1440) {
        const link = page.getByRole("link", {
          name: "Ir para a estante",
          exact: true,
        });
        await expect(link).toHaveAttribute("aria-current", "page");
      }
    });
  }
}

test("menu mobile contato", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contato");
  const botao = page.locator("header button[aria-controls]");
  await expect(botao).toBeVisible();
  await expect(botao).toHaveAttribute("aria-expanded", "false");
  await expect(
    page.getByRole("link", { name: "Ir para a estante", exact: true }),
  ).toBeHidden();
  await botao.click();
  await expect(botao).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByRole("link", { name: "Ir para a estante", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
});

test("home 1440 hero e PIX", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const pix = page.getByRole("link", { name: "Doe via PIX" });
  const count = await pix.count();
  expect(count).toBeGreaterThanOrEqual(3);
  for (let i = 0; i < count; i++) {
    await expect(pix.nth(i)).toHaveAttribute("href", "/doar");
  }
  await expect(page.locator(".hero-home h1")).toHaveText(
    "Sua próxima leitura pode ajudar um animal de rua",
  );
  await expect(
    page.getByText(
      "Aqui você doa, nós vendemos e os animais comunitários se beneficiam!",
    ),
  ).toBeVisible();
  await expect(page.locator(".hero-destinos li")).toHaveText([
    "Alimentação",
    "Castração",
    "Medicação",
    "Cuidados básicos",
  ]);
  // Textos do hero na mesma fonte do menu (Nunito).
  for (const sel of [
    ".hero-lead",
    ".hero-vira",
    ".hero-destinos .marca-texto",
  ]) {
    await expect(page.locator(sel).first()).toHaveCSS("font-family", /Nunito/);
  }
  await expect(page.locator(".nav-links a").first()).toHaveCSS(
    "font-family",
    /Nunito/,
  );
  // Espaçamento vertical entre os elementos do hero.
  const espacos = await page.evaluate(() => {
    const r = (sel: string) =>
      document.querySelector(sel)!.getBoundingClientRect();
    const lis = [...document.querySelectorAll(".hero-destinos li")].map((e) =>
      e.getBoundingClientRect(),
    );
    return {
      fraseFio: r(".hero-chamada > .fio").top - r(".hero-lead").bottom,
      fioVira: r(".hero-vira").top - r(".hero-chamada > .fio").bottom,
      viraTopicos: r(".hero-destinos").top - r(".hero-vira").bottom,
      entreTopicos: lis[1].top - lis[0].bottom,
      topicosBotoes: r(".hero-botoes").top - r(".hero-destinos").bottom,
    };
  });
  expect(espacos.fraseFio).toBeGreaterThanOrEqual(16);
  expect(espacos.fioVira).toBeGreaterThanOrEqual(16);
  expect(espacos.viraTopicos).toBeGreaterThanOrEqual(16);
  expect(espacos.entreTopicos).toBeGreaterThanOrEqual(10);
  expect(espacos.topicosBotoes).toBeGreaterThanOrEqual(28);
  const painel = page.locator(".hero-painel");
  const box = await painel.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThan(200);
});

for (const largura of [390, 768, 1024, 1440]) {
  test(`home ${largura} mantém "animal de rua" junto no título`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: largura, height: 900 });
    await page.goto("/");
    const h1 = page.locator(".hero-home h1");
    await expect(h1).toHaveText(
      "Sua próxima leitura pode ajudar um animal de rua",
    );
    await page.evaluate(() => document.fonts.ready);
    const grupo = h1.locator(".sem-quebra");
    await expect(grupo).toHaveText("animal de rua");
    const linhas = await grupo.evaluate((el) => {
      const r = document.createRange();
      r.selectNodeContents(el);
      return new Set([...r.getClientRects()].map((b) => Math.round(b.top)))
        .size;
    });
    expect(linhas).toBe(1);
    const estouro = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(estouro).toBeLessThanOrEqual(0);
  });
}

test("livro em linha 390 catalogo e home", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const rota of ["/catalogo", "/"]) {
    await page.goto(rota);
    const card =
      rota === "/"
        ? page.locator(".carrossel-estante .livro-card").first()
        : page.locator(".grade-livros .livro-card").first();
    await expect(card).toBeVisible();
    await expect
      .poll(async () =>
        card.evaluate((el) => getComputedStyle(el).flexDirection),
      )
      .toBe("row");
  }
});

test("menu mobile home", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const botao = page.locator("header button[aria-controls]");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
  await botao.click();
  await expect(botao).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(botao).toHaveAttribute("aria-expanded", "false");
});

test("ficha capa proporção e H1 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/catalogo/CQ-0001");
  const capa = page.locator(".ficha-capa").first();
  const box = await capa.boundingBox();
  expect(box).not.toBeNull();
  const razao = box!.height / box!.width;
  expect(razao).toBeGreaterThanOrEqual(1.25);
  expect(razao).toBeLessThanOrEqual(1.45);
  const h1 = page.locator(".ficha-livro h1");
  await expect(h1).toHaveCSS("font-size", "52px");
});

test("home fidelidade 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const cta = page.getByRole("link", { name: "Quero doar livros" });
  await expect(cta).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(cta).toHaveCSS("background-color", "rgb(211, 80, 19)");
  await expect(cta).toHaveCSS("padding", "6px 16px");
  await expect(cta).toHaveCSS("font-size", "19px");

  const btn = page.locator(".livro-card .btn-marinho").first();
  const aria = await btn.getAttribute("aria-label");
  expect(aria ?? "").toMatch(/sai do site/);
  const texto = await btn.textContent();
  expect(texto ?? "").toContain("Reservar");
  expect(texto ?? "").not.toContain("sai do site");

  const scrollOk = await page.evaluate(() => {
    const el = document.documentElement;
    return el.scrollWidth <= el.clientWidth + 1;
  });
  expect(scrollOk).toBe(true);

  const mega = page.locator(".megafone-box").first();
  await expect(mega).not.toHaveCSS("background-color", "rgb(248, 206, 153)");
  await expect(page.locator(".megafone-box .marca-texto").first()).toHaveCSS(
    "background-color",
    "rgb(248, 206, 153)",
  );

  await expect(page.locator(".passo-card").first()).toBeVisible();
  await expect(page.locator(".caixa-aceita")).toBeVisible();
  await expect(page.locator(".caixa-recusa")).toBeVisible();

  const painel = page.locator(".hero-painel");
  await expect(painel).toHaveCSS("min-height", "600px");
  await expect(painel).toHaveCSS("padding-top", "24px");
});

test("home CTA menu mobile 390", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator("header button[aria-controls]").click();
  const cta = page.getByRole("link", { name: "Quero doar livros" });
  await expect(cta).toHaveCSS("color", "rgb(255, 255, 255)");
  await expect(cta).toHaveCSS("background-color", "rgb(211, 80, 19)");
  await expect(cta).toHaveCSS("font-size", "19px");
  await expect(page.locator(".hero-home h1")).toHaveCSS("font-size", "38px");
  const painel = page.locator(".hero-painel");
  const h = await painel.evaluate((el) => el.getBoundingClientRect().height);
  expect(h).toBeGreaterThanOrEqual(378);
  expect(h).toBeLessThanOrEqual(382);
});

test("hero H1 tablet 768", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/");
  await expect(page.locator(".hero-home h1")).toHaveCSS("font-size", "56px");
});

test("catalogo como comprar e grade 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/catalogo");
  const box = await page.locator(".como-comprar").boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThan(1100);
  expect(box!.x).toBeLessThan(120);

  const vw = await page.evaluate(() => document.documentElement.clientWidth);
  const cards = page.locator(".livro-card");
  const n = await cards.count();
  for (let i = 0; i < n; i++) {
    const right = await cards
      .nth(i)
      .evaluate((el) => el.getBoundingClientRect().right);
    expect(right).toBeLessThanOrEqual(vw + 1);
  }

  for (const rotulo of ["Gênero", "Preço"]) {
    await expect(page.getByText(rotulo, { exact: true })).toBeVisible();
  }

  const results = await new AxeBuilder({ page }).analyze();
  const heading = results.violations.filter((v) => v.id === "heading-order");
  expect(heading).toEqual([]);
});

test("numeral passo doar-livros viewports", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/doar-livros");
  await expect(page.locator(".num-passo").first()).toHaveCSS(
    "font-size",
    "34px",
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/doar-livros");
  await expect(page.locator(".num-passo").first()).toHaveCSS(
    "font-size",
    "64px",
  );
});

test("pix payload visível e clipboard 1440", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/doar");
  await expect(page.locator("#payload-pix")).toBeVisible();
  await expect(page.locator("#payload-pix")).toHaveValue(VETOR_PIX);
  await page.getByRole("button", { name: "Copiar código PIX" }).click();
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  expect(clip).toBe(VETOR_PIX);
  await expect(page.locator(".copiar-rotulo")).toHaveText("Copiado!");
});

test("recusa acesso h1 1440", async ({ page, request }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.setExtraHTTPHeaders({ "x-cq-ignorar-bypass": "1" });
  await page.goto("/admin");
  await expect(page.locator(".pagina-acesso h1, .pagina-login h1")).toHaveCSS(
    "font-size",
    "44px",
  );
  await expect(
    page.getByText("Não foi possível confirmar o seu acesso."),
  ).toBeVisible();

  await page.evaluate(async () => {
    await document.fonts.ready;
    await document.fonts.load('400 44px "Lilita One"');
    await document.fonts.load("400 17px Alegreya");
    await document.fonts.load("800 16px Nunito");
  });
  const fonts = await page.evaluate(() => ({
    size: document.fonts.size,
    lilita: document.fonts.check('400 44px "Lilita One"'),
    alegreya: document.fonts.check("400 17px Alegreya"),
    nunito: document.fonts.check("800 16px Nunito"),
  }));
  expect(fonts.size).toBeGreaterThan(0);
  expect(fonts.lilita).toBe(true);
  expect(fonts.alegreya).toBe(true);
  expect(fonts.nunito).toBe(true);

  const canvasDiff = await page.evaluate(async () => {
    await document.fonts.load('800 16px "Nunito"');
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;
    ctx.font = '400 44px "Lilita One"';
    const h1Lilita = ctx.measureText("Acesso negado Hg").width;
    ctx.font = "44px cursive";
    const h1Cursive = ctx.measureText("Acesso negado Hg").width;
    const btnText = "Voltar ao início";
    ctx.font = '800 16px "Nunito"';
    const btnNunito = ctx.measureText(btnText).width;
    ctx.font = "800 16px sans-serif";
    const btnSans = ctx.measureText(btnText).width;
    return {
      h1: Math.abs(h1Lilita - h1Cursive),
      btn: Math.abs(btnNunito - btnSans),
    };
  });
  expect(canvasDiff.h1).toBeGreaterThan(2);
  expect(canvasDiff.btn).toBeGreaterThan(1.49);

  const h1 = page.locator(".pagina-acesso h1");
  await expect(h1).toHaveCSS("font-weight", "400");
  const par = page.getByText("Não foi possível confirmar o seu acesso.");
  await expect(par).toHaveCSS("font-size", "17px");
  await expect(par).toHaveCSS("line-height", "24.65px");

  for (const font of [
    "/fonts/lilita-one-latin-400-normal.woff2",
    "/fonts/alegreya-latin-400-normal.woff2",
    "/fonts/nunito-latin-800-normal.woff2",
  ]) {
    const res = await request.get(font);
    expect(res.status()).toBe(200);
  }

  const voltar = page.getByRole("link", { name: "Voltar ao início" });
  await voltar.hover();
  await expect(voltar).toHaveCSS("background-color", "rgb(242, 220, 181)");
  await voltar.focus();
  await expect(voltar).toHaveCSS("outline-width", "3px");
  await expect(voltar).toHaveCSS("outline-color", "rgb(15, 42, 72)");
  await expect(voltar).toHaveCSS("outline-offset", "2px");

  await page.setExtraHTTPHeaders({});
});

test("detalhe cão sem foto 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/animais/rex-e2e00001");
  const ph = page.locator(".foto-placeholder");
  await expect(ph).toContainText("foto do animal");
  await expect(ph).toHaveCSS("background-color", "rgb(242, 220, 181)");
  const h = await ph.evaluate((el) => el.getBoundingClientRect().height);
  expect(h).toBeGreaterThan(200);
  await expect(page.locator(".detalhe-cao h1")).toHaveCSS("font-size", "52px");
});

function statusLivro(codigo: string, status: string) {
  execSync(
    `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command \"UPDATE livros SET status = '${status}' WHERE codigo = '${codigo}'\"`,
    { stdio: "pipe" },
  );
}

test("ficha autor laranja CQ-0002 1440", async ({ page }) => {
  // CQ-0002 é o exemplar com capa laranja (capa-idx-1); reservado não abre no público,
  // então fica disponível só durante este teste.
  statusLivro("CQ-0002", "disponivel");
  try {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/catalogo/CQ-0002");
    const autor = page.locator(".ficha-capa .capa-autor");
    await expect(autor).toBeVisible();
    await expect(autor).toHaveCSS("font-size", "19px");
    await expect(autor).toHaveCSS("font-weight", "700");
    await expect(autor).toHaveCSS("color", "rgb(249, 233, 200)");
  } finally {
    statusLivro("CQ-0002", "reservado");
  }
});

test("ficha capa título Lilita CQ-0001 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/catalogo/CQ-0001");
  const titulo = page.locator(".ficha-capa .capa-titulo");
  await expect(titulo).toBeVisible();
  const familia = await titulo.evaluate(
    (el) => getComputedStyle(el).fontFamily,
  );
  expect(familia.toLowerCase()).toContain("lilita one");
  await expect(titulo).toHaveCSS("text-transform", "uppercase");
  await expect(titulo).toHaveCSS("font-size", "30px");
  await expect(titulo).toHaveCSS("font-weight", "400");
});

test("hero cão 430 por 548 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const img = page.locator(".hero-painel img");
  const box = await img.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThanOrEqual(429);
  expect(box!.width).toBeLessThanOrEqual(431);
  expect(box!.height).toBeGreaterThanOrEqual(547);
  expect(box!.height).toBeLessThanOrEqual(549);
  await expect(img).toHaveAttribute("fetchpriority", "high");
  const loading = await img.getAttribute("loading");
  expect(loading).not.toBe("lazy");
});

test("capa linha mobile catalogo 390", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/catalogo");
  const capa = page.locator(".livro-card .capa-poster").first();
  await expect(capa).toBeVisible();
  const capaBox = await capa.boundingBox();
  expect(capaBox).not.toBeNull();
  expect(capaBox!.width).toBeGreaterThanOrEqual(71);
  expect(capaBox!.width).toBeLessThanOrEqual(73);
  expect(capaBox!.height).toBeGreaterThanOrEqual(103);
  expect(capaBox!.height).toBeLessThanOrEqual(105);
  await expect(capa).toHaveCSS("padding-top", "8px");
  await expect(capa).toHaveCSS("overflow", "hidden");
  const titulo = capa.locator(".capa-titulo");
  await expect(titulo).toHaveCSS("font-size", "12px");
  const fam = await titulo.evaluate((el) => getComputedStyle(el).fontFamily);
  expect(fam.toLowerCase()).toContain("lilita one");
  await expect(titulo).toHaveCSS("text-transform", "uppercase");
  const dentro = await page.evaluate(() => {
    const capaEl = document.querySelector(
      ".livro-card .capa-poster",
    ) as HTMLElement | null;
    const titEl = capaEl?.querySelector(".capa-titulo") as HTMLElement | null;
    if (!capaEl || !titEl) return false;
    const c = capaEl.getBoundingClientRect();
    const t = titEl.getBoundingClientRect();
    return t.bottom <= c.bottom + 1;
  });
  expect(dentro).toBe(true);
  await expect(capa.locator(".capa-autor")).not.toBeVisible();
  const card = page.locator(".livro-card").first();
  await expect(card.locator("p.autor")).toBeVisible();
});

const FRASES_CAPA_LARGA = [
  "A Moreninha (exemplo)",
  "A Cartomante (exemplo)",
] as const;

async function assertCapaLinha390Base(page: Page) {
  const capa = page.locator(".livro-card .capa-poster").first();
  await expect(capa).toBeVisible();
  const capaBox = await capa.boundingBox();
  expect(capaBox).not.toBeNull();
  expect(capaBox!.width).toBeGreaterThanOrEqual(71);
  expect(capaBox!.width).toBeLessThanOrEqual(73);
  expect(capaBox!.height).toBeGreaterThanOrEqual(103);
  expect(capaBox!.height).toBeLessThanOrEqual(105);
  await expect(capa).toHaveCSS("padding-top", "8px");
  await expect(capa).toHaveCSS("overflow", "hidden");
  const titulo = capa.locator(".capa-titulo");
  await expect(titulo).toHaveCSS("font-size", "12px");
  const fam = await titulo.evaluate((el) => getComputedStyle(el).fontFamily);
  expect(fam.toLowerCase()).toContain("lilita one");
  await expect(titulo).toHaveCSS("text-transform", "uppercase");
  await expect(capa.locator(".capa-autor")).not.toBeVisible();
  const card = page.locator(".livro-card").first();
  await expect(card.locator("p.autor")).toBeVisible();
}

test("titulo da capa linha cabe", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const rota of ["/", "/catalogo"] as const) {
    await page.goto(rota);
    await assertCapaLinha390Base(page);
    await page.evaluate(() => document.fonts.ready);

    for (const frase of FRASES_CAPA_LARGA) {
      const resultado = await page.evaluate((texto) => {
        const capaEl = document.querySelector(
          ".livro-card .capa-poster",
        ) as HTMLElement | null;
        const titEl = capaEl?.querySelector(
          ".capa-titulo",
        ) as HTMLElement | null;
        if (!capaEl || !titEl) {
          return { ok: false, motivo: "elementos ausentes" };
        }
        titEl.textContent = texto;
        const c = capaEl.getBoundingClientRect();
        const tituloNode = titEl.firstChild;
        if (!tituloNode || tituloNode.nodeType !== Node.TEXT_NODE) {
          return { ok: false, motivo: "sem nó de texto" };
        }
        const textoStr = tituloNode.textContent ?? "";
        for (let i = 0; i < textoStr.length; i++) {
          const ch = textoStr[i];
          if (ch === " " || ch === "\n") continue;
          const range = document.createRange();
          range.setStart(tituloNode, i);
          range.setEnd(tituloNode, i + 1);
          const r = range.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) continue;
          if (r.left < c.left - 1) {
            return { ok: false, motivo: `left ${ch} em ${texto}` };
          }
          if (r.right > c.right + 1) {
            return { ok: false, motivo: `right ${ch} em ${texto}` };
          }
          if (r.top < c.top - 1) {
            return { ok: false, motivo: `top ${ch} em ${texto}` };
          }
          if (r.bottom > c.bottom + 1) {
            return { ok: false, motivo: `bottom ${ch} em ${texto}` };
          }
        }
        if (titEl.scrollWidth > titEl.clientWidth + 1) {
          return {
            ok: false,
            motivo: `scrollWidth ${titEl.scrollWidth} > ${titEl.clientWidth + 1}`,
          };
        }
        return { ok: true, motivo: "" };
      }, frase);
      expect(resultado.ok, resultado.motivo).toBe(true);
    }

    const titulo = page
      .locator(".livro-card .capa-poster .capa-titulo")
      .first();
    await expect(titulo).toHaveCSS("overflow-wrap", "anywhere");
  }
});

test("grito megafone tablet 768", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/");
  const grito = page.locator(".megafone-box .marca-texto.grito");
  await expect(grito).toHaveCSS("font-size", "24px");
  await expect(grito).toHaveCSS("font-weight", "400");
  await expect(grito).toHaveCSS("color", "rgb(184, 70, 15)");
  await expect(grito).toHaveCSS("background-color", "rgb(248, 206, 153)");
});

test("grito megafone mobile 390", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const grito = page.locator(".megafone-box .marca-texto.grito");
  await expect(grito).toHaveCSS("font-size", "24px");
});

test("grito megafone desktop 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const grito = page.locator(".megafone-box .marca-texto.grito");
  await expect(grito).toHaveCSS("font-size", "40px");
});

test("estante cabecalho recuo desktop 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/catalogo");
  const cab = page.locator(".estante-cabecalho");
  await expect(cab).toHaveCSS("padding-left", "96px");
  await expect(cab).toHaveCSS("padding-right", "96px");
  await expect(cab).toHaveCSS("padding-top", "48px");
  await expect(cab).toHaveCSS("padding-bottom", "32px");
});

test("estante cabecalho recuo tablet 768", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/catalogo");
  const cab = page.locator(".estante-cabecalho");
  await expect(cab).toHaveCSS("padding-left", "40px");
  await expect(cab).toHaveCSS("padding-top", "48px");
  await expect(cab).toHaveCSS("padding-bottom", "32px");
});

test("estante cabecalho recuo mobile 390", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/catalogo");
  const cab = page.locator(".estante-cabecalho");
  await expect(cab).toHaveCSS("padding-left", "20px");
  await expect(cab).toHaveCSS("padding-top", "48px");
  await expect(cab).toHaveCSS("padding-bottom", "32px");
});

test("paginacao atual 16px desktop 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/catalogo");
  const atual = page.locator(".paginacao-circulos .atual");
  await expect(atual).toHaveCSS("font-size", "16px");
  await expect(atual).toHaveCSS("font-weight", "800");
  await expect(atual).toHaveCSS("width", "44px");
  await expect(atual).toHaveCSS("height", "44px");
});

test("tablet recuo barra e miolo 768", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/");
  const barra = page.locator(".barra-nav");
  await expect(barra).toHaveCSS("padding-left", "40px");
  await expect(barra).toHaveCSS("padding-right", "40px");
  const miolo = page.locator("main .miolo").first();
  await expect(miolo).toHaveCSS("padding-left", "40px");
});

test("estante cartão 282 px 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/catalogo");
  const card = page.locator(".pagina-estante .livro-card").first();
  await expect(card).toBeVisible();
  const w = await card.evaluate((el) => el.getBoundingClientRect().width);
  expect(w).toBeGreaterThanOrEqual(281);
  expect(w).toBeLessThanOrEqual(283);
  const overflow = await page.evaluate(() => {
    const el = document.documentElement;
    return el.scrollWidth <= el.clientWidth + 1;
  });
  expect(overflow).toBe(true);
});

test("recusa meta description e og", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-cq-ignorar-bypass": "1" });
  await page.goto("/admin");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Acesso da equipe ao painel do Cão Quixote.",
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "Acesso negado — Cão Quixote",
  );
  const desc = await page
    .locator('meta[name="description"]')
    .getAttribute("content");
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    "content",
    desc ?? "",
  );
  const robots = await page
    .locator('meta[name="robots"]')
    .getAttribute("content");
  expect(robots ?? "").toContain("noindex");
  await page.setExtraHTTPHeaders({});
});

test("admin excluir e h1 painel 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/admin");
  await page.waitForURL("**/admin");
  await expect(page.locator(".admin-corpo h1")).toHaveCSS("font-size", "44px");
  await page.goto("/admin/animais/c1");
  await expect(page.getByRole("link", { name: "Excluir" })).toHaveClass(
    /btn-perigo/,
  );
});

test("pilula de arquivo no painel admin", async ({ page }) => {
  await page.goto("/admin");
  await page.waitForURL("**/admin");

  const larguras = [
    { width: 1440, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ] as const;

  const rotas = [
    {
      path: "/admin/livros/novo",
      rotulo: "CAPA",
      id: "capa",
      accept: "image/jpeg,image/png,image/webp",
    },
    {
      path: "/admin/livros/e2e-l1",
      rotulo: "NOVA CAPA",
      id: "capa",
      accept: "image/jpeg,image/png,image/webp",
    },
    {
      path: "/admin/animais/novo",
      rotulo: "FOTO",
      id: "foto",
      accept: "image/jpeg,image/png,image/webp",
    },
    {
      path: "/admin/animais/c1",
      rotulo: "NOVA FOTO",
      id: "foto",
      accept: "image/jpeg,image/png,image/webp",
    },
  ] as const;

  for (const largura of larguras) {
    await page.setViewportSize(largura);
    for (const rota of rotas) {
      await page.goto(rota.path);
      await page.evaluate(() => document.fonts.ready);

      const acao = page.locator("label.arquivo-acao");
      await expect(acao).toHaveCount(1);
      await expect(acao).toBeVisible();
      await expect(acao).toHaveText("Escolher arquivo");
      const pintado = await acao.evaluate((el) =>
        (el as HTMLElement).innerText.trim(),
      );
      expect(pintado).toBe("Escolher arquivo");
      await expect(acao).toHaveCSS("text-transform", "none");
      await expect(acao).toHaveCSS("display", "inline-flex");
      await expect(acao).toHaveCSS("margin-top", "0px");
      const fam = await acao.evaluate((el) => getComputedStyle(el).fontFamily);
      expect(fam.toLowerCase()).toContain("nunito");
      await expect(acao).toHaveCSS("font-weight", "800");
      await expect(acao).toHaveCSS("font-size", "16px");
      await expect(acao).toHaveCSS("background-color", "rgb(15, 42, 72)");
      await expect(acao).toHaveCSS("color", "rgb(255, 255, 255)");
      await expect(acao).toHaveCSS("border-radius", "999px");
      await expect(acao).toHaveCSS("border-top-width", "2px");
      await expect(acao).toHaveCSS("border-top-style", "solid");
      await expect(acao).toHaveCSS("border-top-color", "rgb(15, 42, 72)");

      const campo = page.locator(`label[for="${rota.id}"]:not(.arquivo-acao)`);
      await expect(campo).toHaveCSS("text-transform", "uppercase");
      const rotuloPintado = await campo.evaluate((el) =>
        (el as HTMLElement).innerText.trim(),
      );
      expect(rotuloPintado).toBe(rota.rotulo);

      const input = page.locator('input[type="file"]');
      await expect(input).toHaveCount(1);
      await expect(input).toHaveAttribute("id", rota.id);
      await expect(input).toHaveAttribute("name", rota.id);
      await expect(input).toHaveAttribute("accept", rota.accept);
      const box = await input.boundingBox();
      if (box !== null) {
        expect(box.width).toBeLessThanOrEqual(2);
        expect(box.height).toBeLessThanOrEqual(2);
      }

      const bodyText = await page.locator("body").innerText();
      expect(bodyText).not.toContain("Choose File");
      expect(bodyText).not.toContain("No file chosen");
      expect(bodyText).not.toContain("Nenhum arquivo escolhido");

      if (rota.path === "/admin/livros/novo") {
        const pill = await acao.boundingBox();
        const titulo = await page.locator("#titulo").boundingBox();
        if (pill === null || titulo === null) {
          throw new Error("caixa da pílula ou do título ausente");
        }
        expect(pill.width).toBeLessThan(titulo.width);
      }
    }
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/admin/livros/novo");
  await page.setInputFiles("#capa", "tests/fixtures/capa.png");
  const arquivos = await page
    .locator("#capa")
    .evaluate((el: HTMLInputElement) => el.files?.length ?? 0);
  expect(arquivos).toBe(1);

  await page.locator("#capa").evaluate((el) => {
    (el as HTMLInputElement).focus({
      focusVisible: true,
    } as Parameters<HTMLInputElement["focus"]>[0]);
  });
  const acao = page.locator("label.arquivo-acao");
  await expect(acao).toHaveCSS("outline-width", "3px");
  await expect(acao).toHaveCSS("outline-style", "solid");
  await expect(acao).toHaveCSS("outline-color", "rgb(15, 42, 72)");
  await expect(acao).toHaveCSS("outline-offset", "2px");
  await expect(page.getByRole("button", { name: "Salvar" })).toHaveClass(
    /btn-prim/,
  );
});
