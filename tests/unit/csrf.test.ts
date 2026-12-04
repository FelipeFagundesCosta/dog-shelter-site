import { describe, expect, it } from "vitest";
import {
  cookieCsrf,
  csrfValido,
  limparCookiesCsrf,
  politicaCsrf,
} from "../../src/lib/auth/csrf";

describe("csrf", () => {
  const token = "abc123";
  it("igual", () => {
    expect(csrfValido(token, token)).toBe(true);
  });
  it("diferente", () => {
    expect(csrfValido(token, "xyz")).toBe(false);
  });
});

const politicas: [string, string, string, boolean][] = [
  ["local", "http:", "cq_csrf", false],
  ["local", "https:", "__Host-cq_csrf", true],
  ["preview", "http:", "__Host-cq_csrf", true],
  ["producao", "https:", "__Host-cq_csrf", true],
];

describe("politicaCsrf e cookieCsrf", () => {
  for (const [ambiente, protocolo, nome, secure] of politicas) {
    it(`${ambiente} ${protocolo} → ${nome}, secure=${secure}`, () => {
      const politica = politicaCsrf(ambiente, protocolo);
      expect(politica.nome).toBe(nome);
      expect(politica.secure).toBe(secure);

      const header = cookieCsrf("tok", politica);
      expect(header.startsWith(`${nome}=tok;`)).toBe(true);
      expect(header).toContain("HttpOnly");
      expect(header).toContain("SameSite=Lax");
      expect(header).toContain("Path=/");
      expect(header).not.toContain("Domain=");
      if (secure) {
        expect(header).toMatch(/;\s*Secure;/);
      } else {
        expect(header).not.toMatch(/\bSecure\b/);
      }
    });
  }

  it("limparCookiesCsrf apaga os dois nomes", () => {
    const headers = limparCookiesCsrf();
    expect(headers).toHaveLength(2);
    expect(headers[0]).toContain("cq_csrf=");
    expect(headers[0]).toContain("Max-Age=0");
    expect(headers[0]).not.toMatch(/\bSecure\b/);
    expect(headers[1]).toContain("__Host-cq_csrf=");
    expect(headers[1]).toContain("Secure");
    expect(headers[1]).toContain("Max-Age=0");
    for (const h of headers) {
      expect(h).toContain("HttpOnly");
      expect(h).toContain("SameSite=Lax");
      expect(h).toContain("Path=/");
    }
  });
});
