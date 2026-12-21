import { describe, expect, it } from "vitest";
import * as impacto from "../../src/lib/impacto";

describe("lista adoção SQL", () => {
  it("SQL_CAES_ADOCAO filtra publicados com marca", () => {
    expect(impacto.SQL_CAES_ADOCAO).toContain("publicado = 1");
    expect(impacto.SQL_CAES_ADOCAO).toContain("disponivel_para_adocao = 1");
    expect(impacto.SQL_CAES_ADOCAO).not.toContain("LIMIT");
  });

  it("SQL_CAES_ADOCAO_HOME não existe mais", () => {
    expect(
      "SQL_CAES_ADOCAO_HOME" in impacto &&
        (impacto as Record<string, string>).SQL_CAES_ADOCAO_HOME,
    ).toBeFalsy();
  });

  it("SQL_CAES_HOME não filtra marca no WHERE e não tem LIMIT", () => {
    const where = impacto.SQL_CAES_HOME.split("WHERE")[1] ?? "";
    expect(where).not.toContain("disponivel_para_adocao = 1");
    expect(impacto.SQL_CAES_HOME).toContain("disponivel_para_adocao");
    expect(impacto.SQL_CAES_HOME).not.toContain("LIMIT");
  });

  it("SQL_ESTANTE_HOME pega o último disponível de cada uma das 8 categorias", () => {
    expect(impacto.SQL_ESTANTE_HOME).toContain("status = 'disponivel'");
    expect(impacto.SQL_ESTANTE_HOME).toContain("publicado = 1");
    expect(impacto.SQL_ESTANTE_HOME).toContain("MAX(m.numero)");
    for (const g of impacto.GENEROS_CARROSSEL) {
      expect(impacto.SQL_ESTANTE_HOME).toContain(`'${g.toLowerCase()}'`);
    }
  });

  it("contagens de impacto inalteradas", () => {
    expect(impacto.SQL_ANIMAIS).toContain("publicado = 1");
    expect(impacto.SQL_ANIMAIS).not.toContain("disponivel_para_adocao");
    expect(impacto.SQL_ANIMAIS_ADOCAO).toContain("publicado = 1");
    expect(impacto.SQL_ANIMAIS_ADOCAO).toContain("disponivel_para_adocao = 1");
  });
});
