import { describe, expect, it } from "vitest";
import {
  falhasExcedem,
  MAX_FALHAS_EMAIL,
  janelaExpirada,
  bloqueado,
  novoBloqueio,
} from "../../src/lib/auth/rate-limit";

describe("rate-limit", () => {
  it("bloqueio após 5 falhas", () => {
    expect(falhasExcedem(5, MAX_FALHAS_EMAIL)).toBe(true);
    expect(falhasExcedem(4, MAX_FALHAS_EMAIL)).toBe(false);
  });

  it("nova janela", () => {
    const antigo = new Date(Date.now() - 20 * 60 * 1000)
      .toISOString()
      .replace(/\.\d{3}Z$/, "Z");
    expect(janelaExpirada(antigo)).toBe(true);
  });

  it("bloqueado até", () => {
    const fim = novoBloqueio();
    expect(bloqueado(fim)).toBe(true);
  });
});
