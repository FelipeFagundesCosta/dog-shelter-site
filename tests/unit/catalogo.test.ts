import { describe, expect, it } from "vitest";
import {
  parseFiltros,
  montarQuery,
  hrefPaginacao,
} from "../../src/lib/catalogo";
import { norm } from "../../src/lib/text";

describe("catalogo", () => {
  it("padrão disponivel", () => {
    const f = parseFiltros(new URLSearchParams());
    const { sql } = montarQuery(f);
    expect(sql).toContain("status = 'disponivel'");
    expect(f.pagina).toBe(1);
  });

  it("busca normaliza", () => {
    expect(norm(" José ")).toBe("jose");
    const q = parseFiltros(new URLSearchParams({ q: "Quíxote" }));
    expect(q.q).toBe("Quíxote");
    const { sql, binds } = montarQuery({
      ...q,
      generos: [],
      precoMin: null,
      precoMax: null,
    });
    expect(sql).toContain("titulo_norm");
    expect(binds[0]).toContain(norm("Quíxote"));
  });

  it("preço combina e ignora filtros antigos de conservação e status", () => {
    const f = parseFiltros(
      new URLSearchParams({
        conservacao: "bom",
        disponibilidade: "vendido",
        preco_min: "5",
        preco_max: "80",
      }),
    );
    const { sql } = montarQuery(f);
    expect(sql).not.toContain("conservacao");
    expect(sql).toContain("status = 'disponivel'");
    expect(sql).not.toContain("status = ?");
    expect(sql).toContain("preco_centavos >=");
    expect(sql).toContain("preco_centavos <=");
  });

  it("paginação preserva filtros", () => {
    const href = hrefPaginacao(
      new URLSearchParams({ q: "quixote", genero: "romance", pagina: "1" }),
      2,
    );
    expect(href).toContain("q=quixote");
    expect(href).toContain("genero=romance");
    expect(href).toContain("pagina=2");
  });

  it("24 por página", () => {
    const { sql } = montarQuery(
      parseFiltros(new URLSearchParams({ pagina: "2" })),
    );
    expect(sql).toContain("LIMIT 24");
    expect(sql).toContain("OFFSET 24");
  });

  it("ordem padrão numero DESC", () => {
    const { sql } = montarQuery(parseFiltros(new URLSearchParams()));
    expect(sql).toContain("ORDER BY numero DESC");
    expect(sql).toContain("LIMIT 24");
  });

  it("ordem preco_asc", () => {
    const f = parseFiltros(new URLSearchParams({ ordem: "preco_asc" }));
    const { sql } = montarQuery(f);
    expect(sql).toContain("preco_centavos ASC");
  });

  it("ordem preco_desc", () => {
    const { sql } = montarQuery(
      parseFiltros(new URLSearchParams({ ordem: "preco_desc" })),
    );
    expect(sql).toContain("preco_centavos DESC");
  });

  it("ordem titulo", () => {
    const { sql } = montarQuery(
      parseFiltros(new URLSearchParams({ ordem: "titulo" })),
    );
    expect(sql).toContain("titulo_norm ASC");
  });

  it("ordem desconhecida", () => {
    const { sql } = montarQuery(
      parseFiltros(new URLSearchParams({ ordem: "invalido" })),
    );
    expect(sql).toContain("ORDER BY numero DESC");
  });

  it("paginação preserva ordem", () => {
    const href = hrefPaginacao(
      new URLSearchParams({ ordem: "preco_asc", pagina: "1" }),
      2,
    );
    expect(href).toContain("ordem=preco_asc");
    expect(href).toContain("pagina=2");
  });
});

describe("catalogo: vários gêneros", () => {
  it("lê genero repetido e ignora todos e duplicados", () => {
    const p = new URLSearchParams();
    p.append("genero", "Romance");
    p.append("genero", "aventura");
    p.append("genero", "romance");
    p.append("genero", "todos");
    expect(parseFiltros(p).generos).toEqual(["romance", "aventura"]);
    expect(parseFiltros(new URLSearchParams()).generos).toEqual([]);
  });

  it("monta IN com um bind por gênero", () => {
    const f = parseFiltros(
      new URLSearchParams("genero=romance&genero=aventura"),
    );
    const { sql, binds } = montarQuery(f);
    expect(sql).toContain("genero_norm IN (?, ?)");
    expect(binds).toEqual(["romance", "aventura"]);
    expect(sql).toContain("status = 'disponivel'");
  });

  it("paginação preserva os gêneros", () => {
    const href = hrefPaginacao(
      new URLSearchParams("genero=romance&genero=aventura&pagina=1"),
      2,
    );
    expect(href).toContain("genero=romance");
    expect(href).toContain("genero=aventura");
  });
});
