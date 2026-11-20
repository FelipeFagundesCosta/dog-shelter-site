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
    expect(f.disponibilidade).toBe("disponivel");
    expect(f.pagina).toBe(1);
  });

  it("busca normaliza", () => {
    expect(norm(" José ")).toBe("jose");
    const q = parseFiltros(new URLSearchParams({ q: "Quíxote" }));
    expect(q.q).toBe("Quíxote");
    const { sql, binds } = montarQuery({
      ...q,
      genero: "todos",
      conservacao: "todas",
      precoMin: null,
      precoMax: null,
    });
    expect(sql).toContain("titulo_norm");
    expect(binds[0]).toContain(norm("Quíxote"));
  });

  it("preço e conservação combinam", () => {
    const f = parseFiltros(
      new URLSearchParams({
        conservacao: "bom",
        preco_min: "5",
        preco_max: "80",
      }),
    );
    const { sql } = montarQuery(f);
    expect(sql).toContain("conservacao = ?");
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
});
