import type { Page } from "@playwright/test";

export async function lerM41(page: Page, seletor: string): Promise<number> {
  return page.locator(seletor).evaluate((el) => {
    const t = getComputedStyle(el).transform;
    if (t === "none" || !t) {
      return 0;
    }
    return new DOMMatrix(t).m41;
  });
}

export async function primeiroTituloEstante(
  page: Page,
): Promise<string | null> {
  return page.evaluate(() => {
    const trilho = document.querySelector(
      ".carrossel-estante .carrossel-trilho",
    );
    if (!trilho) {
      return null;
    }
    const palco = trilho.parentElement ?? trilho;
    const tr = palco.getBoundingClientRect();
    const items = [
      ...document.querySelectorAll(".carrossel-estante .carrossel-item"),
    ]
      .filter((el) => !el.hasAttribute("data-clone"))
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => {
        if (r.width <= 0) {
          return false;
        }
        const overlap = Math.min(r.right, tr.right) - Math.max(r.left, tr.left);
        return overlap >= r.width - 1;
      })
      .sort((a, b) => a.r.left - b.r.left);
    const secao = document.querySelector(
      ".carrossel-estante",
    ) as HTMLElement | null;
    const ponto = document.querySelector(
      ".carrossel-estante [data-carrossel-pontos] button[aria-current='true']",
    );
    if (secao?.dataset.rotulos && ponto) {
      try {
        const rotulos = JSON.parse(secao.dataset.rotulos) as string[];
        const idx = Number(ponto.getAttribute("data-carrossel-ponto"));
        if (Number.isFinite(idx) && rotulos[idx]) {
          return rotulos[idx];
        }
      } catch {
        /* ignorar */
      }
    }
    const titulo =
      items[0]?.el.querySelector(".titulo-livro, .capa-titulo") ?? null;
    return titulo?.textContent?.trim() ?? null;
  });
}

export async function contarInteiros(
  page: Page,
  regiao: string,
  _seletorCard: string,
  max: number,
): Promise<number> {
  return page.evaluate(
    ({ reg, limite }) => {
      const trilho = document.querySelector(`${reg} .carrossel-trilho`);
      if (!trilho) {
        return 0;
      }
      const palco = trilho.parentElement ?? trilho;
      const tr = palco.getBoundingClientRect();
      const items = [
        ...document.querySelectorAll(`${reg} .carrossel-item`),
      ].filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.width <= 0) {
          return false;
        }
        return (
          r.left >= tr.left - 1 &&
          r.right <= tr.right + 1 &&
          r.top < tr.bottom &&
          r.bottom > tr.top
        );
      });
      return Math.min(items.length, limite);
    },
    { reg: regiao, limite: max },
  );
}

export async function primeiroNomeCaoVisivel(
  page: Page,
): Promise<string | null> {
  return page.evaluate(() => {
    const trilho = document.querySelector(".carrossel-caes .carrossel-trilho");
    if (!trilho) {
      return null;
    }
    const palco = trilho.parentElement ?? trilho;
    const tr = palco.getBoundingClientRect();
    const items = [
      ...document.querySelectorAll(".carrossel-caes .carrossel-item"),
    ]
      .filter((el) => !el.hasAttribute("data-clone"))
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => {
        if (r.width <= 0) {
          return false;
        }
        const overlap = Math.min(r.right, tr.right) - Math.max(r.left, tr.left);
        return overlap >= r.width - 1;
      })
      .sort((a, b) => a.r.left - b.r.left);
    return items[0]?.el.querySelector("h2.nome a")?.textContent?.trim() ?? null;
  });
}
