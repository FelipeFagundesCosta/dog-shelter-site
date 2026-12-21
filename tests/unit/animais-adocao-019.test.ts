import { describe, expect, it } from "vitest";
import { porteValido, selosAdocao } from "../../src/lib/caes";
import { GENEROS_CARROSSEL, ordenarEstanteHome } from "../../src/lib/impacto";

describe("selos de adoção", () => {
  it("mostra idade, porte e cuidados marcados para animal para adoção", () => {
    expect(
      selosAdocao({
        disponivel_para_adocao: 1,
        idade: "2 anos",
        porte: "m",
        vermifugado: 1,
        antipulgas: 0,
        castrado: 1,
        vacinado: 1,
      }),
    ).toEqual([
      "Idade: 2 anos",
      "Porte M",
      "Vermífugo",
      "Castrado",
      "Vacinado",
    ]);
  });

  it("esconde porte não se aplica e idade vazia", () => {
    expect(
      selosAdocao({
        disponivel_para_adocao: 1,
        idade: "  ",
        porte: "nao_se_aplica",
        vacinado: 1,
      }),
    ).toEqual(["Vacinado"]);
  });

  it("não mostra nada para animal que não está para adoção", () => {
    expect(
      selosAdocao({ disponivel_para_adocao: 0, idade: "1 ano", vacinado: 1 }),
    ).toEqual([]);
  });

  it("valida porte", () => {
    expect(porteValido("mini")).toBe(true);
    expect(porteValido("gg")).toBe(false);
  });
});

describe("carrossel por categoria", () => {
  it("tem as 8 categorias na ordem pedida", () => {
    expect([...GENEROS_CARROSSEL]).toEqual([
      "Romance",
      "Suspense",
      "Fantasia",
      "Autoajuda",
      "Drama",
      "Aventura",
      "Infantil",
      "Biografia",
    ]);
  });

  it("ordena pela ordem fixa das categorias", () => {
    const lista = [
      { genero_norm: "biografia", t: "b" },
      { genero_norm: "aventura", t: "a" },
      { genero_norm: "romance", t: "r" },
      { genero_norm: "fantasia", t: "f" },
    ];
    expect(ordenarEstanteHome(lista).map((l) => l.t)).toEqual([
      "r",
      "f",
      "a",
      "b",
    ]);
  });
});
