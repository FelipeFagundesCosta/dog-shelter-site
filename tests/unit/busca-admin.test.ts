import { describe, expect, it } from "vitest";
import {
  BUSCA_ADMIN_MAX,
  clausulaBuscaLivros,
  escaparLike,
  filtrarPorNome,
  lerBusca,
  textoContagem,
} from "../../src/lib/busca-admin";

describe("busca do admin", () => {
  it("lê ?q= aparando espaços e limitando o tamanho", () => {
    expect(lerBusca(new URLSearchParams("q=++Dom++"))).toBe("Dom");
    expect(lerBusca(new URLSearchParams(""))).toBe("");
    expect(lerBusca(new URLSearchParams("q=" + "a".repeat(60)))).toHaveLength(
      BUSCA_ADMIN_MAX,
    );
  });

  it("livros: sem termo não filtra", () => {
    expect(clausulaBuscaLivros("")).toEqual({ where: "", binds: [] });
  });

  it("livros: busca em título, autor, gênero (normalizados) e código", () => {
    const c = clausulaBuscaLivros("Cortiço");
    for (const col of ["titulo_norm", "autor_norm", "genero_norm", "codigo"]) {
      expect(c.where).toContain(col);
    }
    expect(c.where).not.toContain("status");
    expect(c.where).not.toContain("publicado");
    expect(c.binds).toEqual([
      "%cortico%",
      "%cortico%",
      "%cortico%",
      "%cortico%",
    ]);
  });

  it("livros: código em maiúsculas é comparado sem diferenciar caixa", () => {
    expect(clausulaBuscaLivros("CQ-0002").binds[3]).toBe("%cq-0002%");
  });

  it("escapa curingas do LIKE", () => {
    expect(escaparLike("50%_a\\b")).toBe("50\\%\\_a\\\\b");
    expect(clausulaBuscaLivros("%").binds[0]).toBe("%\\%%");
  });

  it("animais: filtra só pelo nome, sem acento nem maiúsculas", () => {
    const lista = [
      { nome: "Faisca" },
      { nome: "Faísca" },
      { nome: "Bilbo" },
      { nome: "Pippin" },
    ];
    expect(filtrarPorNome(lista, "FAÍSCA").map((a) => a.nome)).toEqual([
      "Faisca",
      "Faísca",
    ]);
    expect(filtrarPorNome(lista, "pip")).toEqual([{ nome: "Pippin" }]);
    expect(filtrarPorNome(lista, "")).toHaveLength(4);
    expect(filtrarPorNome(lista, "xyz")).toEqual([]);
  });

  it("texto de contagem no singular e no plural", () => {
    expect(textoContagem(1, "livro", "livros")).toBe("1 livro encontrado");
    expect(textoContagem(0, "livro", "livros")).toBe("0 livros encontrados");
    expect(textoContagem(3, "animal", "animais")).toBe("3 animais encontrados");
  });
});
