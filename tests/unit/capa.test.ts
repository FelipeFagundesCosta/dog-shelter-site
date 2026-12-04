import { describe, expect, it } from "vitest";
import { corCapa, coresTextoCapa } from "../../src/lib/capa";

describe("capa", () => {
  it("trava cores por código", () => {
    expect(corCapa("CQ-0001")).toBe("#284C7A");
    expect(corCapa("CQ-0002")).toBe("#D35013");
    expect(corCapa("CQ-0003")).toBe("#5E7A5A");
  });

  it("ouro usa texto marinho", () => {
    const c = coresTextoCapa("#EAA526");
    expect(c.titulo).toBe("var(--marinho)");
    expect(c.autor).toBe("var(--marinho)");
  });

  it("laranja usa título e autor creme", () => {
    const c = coresTextoCapa("#D35013");
    expect(c.titulo).toBe("var(--creme)");
    expect(c.autor).toBe("var(--creme)");
  });

  it("demais usam título creme e autor pêssego", () => {
    const c = coresTextoCapa("#284C7A");
    expect(c.titulo).toBe("var(--creme)");
    expect(c.autor).toBe("var(--pessego)");
  });
});
