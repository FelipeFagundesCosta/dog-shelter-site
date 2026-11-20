import { describe, expect, it } from "vitest";

/** Simula COUNT(*) > 1 antes do UPDATE de desativação. */
function podeDesativar(ativos: number): boolean {
  return ativos > 1;
}

describe("último admin", () => {
  it("com um ativo não desativa", () => {
    expect(podeDesativar(1)).toBe(false);
    expect(podeDesativar(2)).toBe(true);
  });
});
