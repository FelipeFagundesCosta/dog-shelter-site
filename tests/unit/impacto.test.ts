import { describe, expect, it } from "vitest";
import { porcentagem } from "../../src/lib/impacto";

describe("impacto", () => {
  it("arredonda porcentagem", () => {
    expect(porcentagem(20000, 68000)).toBe(29);
    expect(porcentagem(50000, 80000)).toBe(63);
  });

  it("total zero devolve zero", () => {
    expect(porcentagem(100, 0)).toBe(0);
  });
});
