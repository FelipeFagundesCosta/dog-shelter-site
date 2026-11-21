import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(
  resolve(import.meta.dirname, "../../src/styles/global.css"),
  "utf8",
);

function blocoContemCor(seletor: string, cor: string): boolean {
  const idx = css.indexOf(seletor);
  if (idx === -1) return false;
  const trecho = css.slice(idx, idx + 600);
  return trecho.includes(`color: ${cor}`);
}

describe("botoes-contraste CSS", () => {
  it("btn-prim e nav-cta mantêm texto branco em estados de link", () => {
    expect(blocoContemCor("a.btn-prim:any-link", "var(--branco)")).toBe(true);
    expect(blocoContemCor("a.btn-prim:any-link:active", "var(--branco)")).toBe(
      true,
    );
    expect(
      blocoContemCor("#menu-principal a.nav-cta:any-link", "var(--branco)"),
    ).toBe(true);
  });

  it("btn-marinho mantém texto branco e anel pêssego no foco", () => {
    expect(blocoContemCor("a.btn-marinho:any-link", "var(--branco)")).toBe(
      true,
    );
    expect(css).toMatch(
      /a\.btn-marinho:focus-visible[\s\S]*?outline:\s*3px solid var\(--pessego\)/,
    );
  });

  it("fantasma e perigo mantêm as cores do contrato", () => {
    expect(blocoContemCor("a.btn-fantasma:any-link", "var(--marinho)")).toBe(
      true,
    );
    expect(
      blocoContemCor("a.btn-perigo:any-link", "var(--laranja-tinta)"),
    ).toBe(true);
  });

  it("Sair na barra admin usa pêssego em todos os estados", () => {
    const seletor = ".admin-topo-marinho a.btn-fantasma:any-link";
    expect(css.indexOf(seletor)).toBeGreaterThan(-1);
    const idx = css.indexOf(seletor);
    const trecho = css.slice(idx, idx + 800);
    expect(trecho).toContain("color: var(--pessego)");
    expect(trecho).toContain(":active");
    expect(trecho).toContain(":visited");
  });
});
