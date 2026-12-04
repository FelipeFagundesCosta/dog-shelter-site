import { describe, expect, it } from "vitest";
import { norm, reaisParaCentavos, centavosParaReais } from "../../src/lib/text";

describe("text", () => {
  it("norm remove acento", () => {
    expect(norm("Quíxote")).toBe(norm("quixote"));
  });

  it("centavos", () => {
    expect(reaisParaCentavos("10,50")).toBe(1050);
    expect(centavosParaReais(1050)).toContain("10,50");
  });
});
