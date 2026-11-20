import { describe, expect, it } from "vitest";
import {
  novoIdSessao,
  hashIdSessao,
  SESSAO_HORAS,
  expiraEm,
  cookieSessao,
  cookieLogout,
} from "../../src/lib/auth/session";

describe("session", () => {
  it("id e hash", async () => {
    const id = await novoIdSessao();
    expect(id.length).toBeGreaterThan(20);
    const hash = await hashIdSessao(id);
    expect(hash).toHaveLength(64);
  });

  it("local emite o contrato", () => {
    const c = cookieSessao("abc", "local");
    expect(c).toBe(
      "__Host-cq_session=abc; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=43200",
    );
    expect(cookieSessao("abc", "producao")).toBe(c);
    const out = cookieLogout("local");
    expect(out.startsWith("__Host-cq_session=")).toBe(true);
    expect(out).toContain("Secure");
    expect(out).toContain("Max-Age=0");
    expect(c).not.toContain("Domain=");
  });

  it("expiração 12h", () => {
    const e = new Date(expiraEm());
    const diff = e.getTime() - Date.now();
    expect(diff).toBeGreaterThan((SESSAO_HORAS - 1) * 3600 * 1000);
    expect(diff).toBeLessThan((SESSAO_HORAS + 1) * 3600 * 1000);
  });
});
