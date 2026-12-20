import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CATEGORIA_LABEL } from "../../src/lib/text";

describe("categoria Gastos médicos", () => {
  it("troca só o rótulo da chave castracao", () => {
    expect(CATEGORIA_LABEL.castracao).toBe("Gastos médicos");
    expect(Object.keys(CATEGORIA_LABEL).sort()).toEqual(
      [
        "alimentacao",
        "castracao",
        "cuidados",
        "hospedagem",
        "medicamentos",
        "outros",
        "transporte",
      ].sort(),
    );
    expect(Object.values(CATEGORIA_LABEL)).not.toContain("Castração");
    expect(Object.hasOwn(CATEGORIA_LABEL, "gastos_medicos")).toBe(false);
  });

  it("a barra usa a cruz médica", () => {
    const barras = readFileSync("src/components/BarrasMes.astro", "utf8");
    const icone = readFileSync("src/components/Icone.astro", "utf8");
    expect(barras).toContain('castracao: "cross"');
    expect(icone).toContain("M4 9a2 2 0 0 0-2 2v2");
  });
});
