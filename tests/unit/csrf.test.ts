import { describe, expect, it } from "vitest";
import { csrfValido } from "../../src/lib/auth/csrf";

describe("csrf", () => {
  const token = "abc123";
  it("igual", () => {
    expect(csrfValido(token, token)).toBe(true);
  });
  it("diferente", () => {
    expect(csrfValido(token, "xyz")).toBe(false);
  });
});
