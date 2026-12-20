import { describe, expect, it } from "vitest";
import {
  SQL_RESUMO_CAES,
  SQL_RESUMO_LANCAMENTOS,
  SQL_RESUMO_LIVROS,
  numeroResumo,
} from "../../src/lib/admin/resumo";

describe("SQL_RESUMO_LIVROS", () => {
  it("conta livros sem filtro", () => {
    expect(SQL_RESUMO_LIVROS).toContain("COUNT(*)");
    expect(SQL_RESUMO_LIVROS).toContain("FROM livros");
    expect(SQL_RESUMO_LIVROS).not.toContain("WHERE");
  });
});

describe("SQL_RESUMO_CAES", () => {
  it("conta caes sem filtro", () => {
    expect(SQL_RESUMO_CAES).toContain("COUNT(*)");
    expect(SQL_RESUMO_CAES).toContain("FROM animais");
    expect(SQL_RESUMO_CAES).not.toContain("WHERE");
  });
});

describe("SQL_RESUMO_LANCAMENTOS", () => {
  it("conta lancamentos sem filtro", () => {
    expect(SQL_RESUMO_LANCAMENTOS).toContain("COUNT(*)");
    expect(SQL_RESUMO_LANCAMENTOS).toContain("FROM transparencia_itens");
    expect(SQL_RESUMO_LANCAMENTOS).not.toContain("WHERE");
  });
});

describe("numeroResumo", () => {
  it("trata valores invalidos como 0", () => {
    expect(numeroResumo(null)).toBe(0);
    expect(numeroResumo(undefined)).toBe(0);
    expect(numeroResumo("x")).toBe(0);
  });

  it("trunca numeros validos", () => {
    expect(numeroResumo(4)).toBe(4);
    expect(numeroResumo("3")).toBe(3);
  });
});
