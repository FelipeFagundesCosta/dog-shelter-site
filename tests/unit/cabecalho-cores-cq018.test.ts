import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(
  resolve(import.meta.dirname, "../../src/styles/global.css"),
  "utf8",
);
const cabecalho = readFileSync(
  resolve(import.meta.dirname, "../../src/components/Cabecalho.astro"),
  "utf8",
);

/** Corpo da regra cujo seletor, item a item, é exatamente `seletor`. */
function corpoDoSeletor(seletor: string): string {
  let search = 0;
  while (search < css.length) {
    const idx = css.indexOf(seletor, search);
    if (idx === -1) return "";
    const antes = idx === 0 ? "" : css[idx - 1];
    const depois = css[idx + seletor.length] ?? "";
    const bordaAntes = idx === 0 || /[\s,}]/.test(antes);
    const bordaDepois = /[\s,{]/.test(depois);
    if (bordaAntes && bordaDepois) {
      const abre = css.indexOf("{", idx);
      const fecha = css.indexOf("}", abre);
      const inicio = css.lastIndexOf("}", idx) + 1;
      const itens = css
        .slice(inicio, abre)
        .split(",")
        .map((item) => item.trim().replace(/\s+/g, " "));
      if (abre !== -1 && fecha !== -1 && itens.includes(seletor)) {
        return css.slice(abre + 1, fecha);
      }
    }
    search = idx + seletor.length;
  }
  return "";
}

const estados = ["", ":hover", ":focus", ":focus-visible", ":active"] as const;

describe("CQ-018 cores do cabeçalho", () => {
  it("Cão Quixote fica marinho no próprio título", () => {
    const corpo = corpoDoSeletor(".marca-nome");
    expect(corpo).toMatch(/color:\s*var\(--marinho\)/);
  });

  it("o bloco da marca não herda a tarja pêssego do destaque", () => {
    const corpo = corpoDoSeletor(".marca .marca-texto");
    expect(corpo).toMatch(/background:\s*transparent/);
    expect(corpo).toMatch(/padding:\s*0/);
    expect(corpo).toMatch(/font-weight:\s*400/);
    expect(corpo).toMatch(/color:\s*var\(--marinho\)/);
    expect(corpo).not.toMatch(/--pessego/);
    expect(corpo).not.toMatch(/--laranja-escuro/);
  });

  it("o destaque marca-texto do miolo continua laranja sobre pêssego", () => {
    const corpo = corpoDoSeletor(".marca-texto");
    expect(corpo).toMatch(/background:\s*var\(--pessego\)/);
    expect(corpo).toMatch(/color:\s*var\(--laranja-escuro\)/);
  });

  it("o link da marca continua marinho visitado, no hover e no foco", () => {
    for (const estado of estados) {
      const seletor = `a.marca:any-link${estado}`;
      const corpo = corpoDoSeletor(seletor);
      expect(corpo, seletor).toMatch(/color:\s*var\(--marinho\)/);
      expect(corpo, seletor).not.toMatch(/--laranja/);
    }
  });

  it("Sebo solidário continua laranja-tinta", () => {
    expect(css).toMatch(/\.marca-sub\s*\{[^}]*color:\s*var\(--laranja-tinta\)/);
  });

  it("Quero doar livros na faixa fica branco visitado e no hover", () => {
    for (const estado of estados) {
      const seletor = `a.btn-faixa-livros:any-link${estado}`;
      expect(corpoDoSeletor(seletor), seletor).toMatch(
        /color:\s*var\(--branco\)/,
      );
    }
  });

  it("Doe via PIX continua pêssego visitado, com a borda de hoje", () => {
    for (const estado of estados) {
      const seletor = `a.btn-faixa-pix:any-link${estado}`;
      const corpo = corpoDoSeletor(seletor);
      expect(corpo, seletor).toMatch(/color:\s*var\(--pessego\)/);
      expect(corpo, seletor).not.toMatch(/--branco/);
    }
    expect(css).toMatch(
      /\.btn-faixa-pix\s*\{[^}]*border:\s*2px solid var\(--pessego\)/,
    );
    expect(css).toMatch(/\.btn-faixa-pix\s*\{[^}]*color:\s*var\(--pessego\)/);
  });

  it("o painel Doar livros não tem coração", () => {
    const ini = cabecalho.indexOf('id="painel-doar"');
    expect(ini).toBeGreaterThan(-1);
    const painel = cabecalho.slice(ini, cabecalho.indexOf("</div>", ini));
    const livros = painel.slice(painel.indexOf('href="/doar-livros"'));
    expect(livros).not.toContain('nome="heart"');
  });

  it("o botão Doar, a faixa e o menu mobile continuam com coração", () => {
    const iniPainel = cabecalho.indexOf('id="painel-doar"');
    const botao = cabecalho.slice(
      cabecalho.indexOf('id="botao-doar"'),
      iniPainel,
    );
    expect(botao).toContain('nome="heart"');
    expect(botao).toContain('nome="chevron"');

    const faixa = cabecalho.slice(
      cabecalho.indexOf('class="btn-faixa-livros"'),
      cabecalho.indexOf('class="marca"'),
    );
    expect(faixa).toContain('nome="heart"');

    const mobile = cabecalho.slice(
      cabecalho.indexOf("nav-livros-mobile"),
      cabecalho.indexOf('class="doar-ancora"'),
    );
    expect(mobile).toContain('nome="heart"');
  });
});
