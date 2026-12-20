import { expect, test } from "@playwright/test";

const LINKS = [
  "Animais ajudados",
  "Adoção",
  "Transparência",
  "Contato",
] as const;
const WIDTHS = [1440, 1280, 1100, 1024] as const;

const STYLE_PROPS = [
  "fontFamily",
  "fontSize",
  "fontWeight",
  "lineHeight",
  "letterSpacing",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "borderTopStyle",
  "borderRightStyle",
  "borderBottomStyle",
  "borderLeftStyle",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor",
  "borderRadius",
  "boxSizing",
  "backgroundColor",
  "color",
  "display",
  "gap",
] as const;

async function medidasTopo(page: import("@playwright/test").Page) {
  return page.evaluate(() => {
    const header = document.querySelector(".site-cabecalho");
    const marca = document.querySelector(".barra-nav .marca");
    const links = [...document.querySelectorAll(".nav-links a")];
    const btn = document.querySelector("a.btn-estante-nav-desktop");
    if (!header || !marca || links.length !== 4 || !btn) return null;
    const hb = header.getBoundingClientRect();
    const mb = marca.getBoundingClientRect();
    const lb = links[0]!.getBoundingClientRect();
    const le = links[links.length - 1]!.getBoundingClientRect();
    const eb = btn.getBoundingClientRect();
    const linksMid = (lb.left + le.right) / 2;
    const vw = window.innerWidth;
    return {
      headerBottom: hb.bottom,
      logoCy: mb.y + mb.height / 2,
      linksCy: (lb.y + lb.height / 2 + le.y + le.height / 2) / 2,
      btnCy: eb.y + eb.height / 2,
      logoInHeader: mb.bottom <= hb.bottom + 1 && mb.top >= hb.top - 1,
      linksCenterDelta: Math.abs(linksMid - vw / 2),
      marcaBox: mb,
    };
  });
}

async function medidasRolado(page: import("@playwright/test").Page) {
  return page.evaluate(() => {
    const links = [...document.querySelectorAll(".nav-links a")];
    const btn = document.querySelector("a.btn-estante-nav-desktop");
    const doar = document.getElementById("botao-doar");
    if (!btn || !doar || links.length !== 4) return null;
    const le = links[links.length - 1]!.getBoundingClientRect();
    const eb = btn.getBoundingClientRect();
    const db = doar.getBoundingClientRect();
    const lb = links[0]!.getBoundingClientRect();
    const linksMid = (lb.left + le.right) / 2;
    const vw = window.innerWidth;
    return {
      linksCenterDelta: Math.abs(linksMid - vw / 2),
      gapLinkBtn: eb.left - le.right,
      btnCy: eb.y + eb.height / 2,
      doarCy: db.y + db.height / 2,
      btnH: eb.height,
      doarH: db.height,
    };
  });
}

test.describe("CQ-019c disposição do cabeçalho", () => {
  for (const width of WIDTHS) {
    test(`topo ${width}px — logo, links e botão alinhados`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/adocao");
      const m = await medidasTopo(page);
      expect(m).not.toBeNull();
      expect(m!.logoInHeader).toBe(true);
      expect(Math.abs(m!.logoCy - m!.linksCy)).toBeLessThanOrEqual(1);
      expect(Math.abs(m!.logoCy - m!.btnCy)).toBeLessThanOrEqual(1);
      expect(m!.linksCenterDelta).toBeLessThanOrEqual(24);
    });

    test(`rolado ${width}px — links centralizados e folga antes do botão`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/adocao");
      await page.evaluate(() => window.scrollTo(0, 120));
      const m = await medidasRolado(page);
      expect(m).not.toBeNull();
      expect(m!.linksCenterDelta).toBeLessThanOrEqual(24);
      expect(m!.gapLinkBtn).toBeGreaterThanOrEqual(24);
      expect(Math.abs(m!.btnCy - m!.doarCy)).toBeLessThanOrEqual(1);
      expect(Math.abs(m!.btnH - m!.doarH)).toBeLessThanOrEqual(1);
    });
  }

  test("topo — caixa do botão desktop igual à faixa Quero doar livros", async ({
    page,
  }) => {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/adocao");
      const igual = await page.evaluate((props) => {
        const faixa = document.querySelector(".btn-faixa-livros");
        const btn = document.querySelector("a.btn-estante-nav-desktop");
        if (!faixa || !btn) return null;
        const sf = getComputedStyle(faixa);
        const sb = getComputedStyle(btn);
        const out: Record<string, unknown> = {
          heightFaixa: faixa.getBoundingClientRect().height,
          heightBtn: btn.getBoundingClientRect().height,
        };
        for (const p of props) {
          out[p] =
            sf[p as keyof CSSStyleDeclaration] ===
            sb[p as keyof CSSStyleDeclaration];
        }
        return out;
      }, STYLE_PROPS);
      expect(igual).not.toBeNull();
      expect(igual!.heightFaixa).toBe(igual!.heightBtn);
      for (const p of STYLE_PROPS) {
        expect(igual![p], `${width}px ${p}`).toBe(true);
      }
    }
  });

  test("desktop — links comuns antes do botão no DOM", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/adocao");
    const ordem = await page.evaluate(() => {
      const contato = document.querySelector('.nav-links a[href="/contato"]');
      const btn = document.querySelector("a.btn-estante-nav-desktop");
      if (!contato || !btn) return null;
      return (
        contato.compareDocumentPosition(btn) & Node.DOCUMENT_POSITION_FOLLOWING
      );
    });
    expect(ordem).toBe(4);
    await expect(
      page.getByRole("link", { name: LINKS[0], exact: true }),
    ).toBeVisible();
  });
});
