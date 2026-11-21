import { describe, expect, it } from "vitest";
import * as impacto from "../../src/lib/impacto";

describe("lista adoção SQL", () => {
  it("SQL_CAES_ADOCAO filtra publicados com marca", () => {
    expect(impacto.SQL_CAES_ADOCAO).toContain("publicado = 1");
    expect(impacto.SQL_CAES_ADOCAO).toContain("disponivel_para_adocao = 1");
    expect(impacto.SQL_CAES_ADOCAO).not.toContain("LIMIT");
  });

  it("SQL_CAES_ADOCAO_HOME limita a três", () => {
    expect(impacto.SQL_CAES_ADOCAO_HOME).toContain("publicado = 1");
    expect(impacto.SQL_CAES_ADOCAO_HOME).toContain(
      "disponivel_para_adocao = 1",
    );
    expect(impacto.SQL_CAES_ADOCAO_HOME).toContain("LIMIT 3");
  });

  it("SQL_CAES_HOME não filtra marca no WHERE", () => {
    const where = impacto.SQL_CAES_HOME.split("WHERE")[1] ?? "";
    expect(where).not.toContain("disponivel_para_adocao = 1");
    expect(impacto.SQL_CAES_HOME).toContain("disponivel_para_adocao");
  });

  it("contagens de impacto inalteradas", () => {
    expect(impacto.SQL_ANIMAIS).toContain("publicado = 1");
    expect(impacto.SQL_ANIMAIS).not.toContain("disponivel_para_adocao");
    expect(impacto.SQL_ANIMAIS_ADOCAO).toContain("publicado = 1");
    expect(impacto.SQL_ANIMAIS_ADOCAO).toContain("disponivel_para_adocao = 1");
  });
});
