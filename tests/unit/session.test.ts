import { describe, expect, it } from "vitest";
import {
  novoIdSessao,
  hashIdSessao,
  SESSAO_HORAS,
  expiraEm,
} from "../../src/lib/auth/session";

describe("session", () => {
  it("id e hash", async () => {
    const id = await novoIdSessao();
    expect(id.length).toBeGreaterThan(20);
    const hash = await hashIdSessao(id);
    expect(hash).toHaveLength(64);
  });

  it("expiração 12h", () => {
    const e = new Date(expiraEm());
    const diff = e.getTime() - Date.now();
    expect(diff).toBeGreaterThan((SESSAO_HORAS - 1) * 3600 * 1000);
    expect(diff).toBeLessThan((SESSAO_HORAS + 1) * 3600 * 1000);
  });
});
