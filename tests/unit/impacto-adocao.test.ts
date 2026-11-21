import { describe, expect, it } from "vitest";
import * as impacto from "../../src/lib/impacto";

describe("impacto adoção", () => {
  it("SQL_ANIMAIS_ADOCAO só conta publicados com marca", () => {
    expect(impacto.SQL_ANIMAIS_ADOCAO).toContain("publicado = 1");
    expect(impacto.SQL_ANIMAIS_ADOCAO).toContain("disponivel_para_adocao = 1");
  });

  it("não exporta o cálculo antigo de lançamentos de castração", () => {
    expect(Object.hasOwn(impacto, "SQL_CASTRACOES")).toBe(false);
    const legado = "castra" + "coesPagas";
    expect(Object.hasOwn(impacto, legado)).toBe(false);
  });
});
