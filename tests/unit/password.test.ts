import { describe, expect, it } from "vitest";
import {
  hashSenha,
  verificarSenha,
  validarPolitica,
} from "../../src/lib/auth/password";

const PEPPER = "x".repeat(48);

describe("password", () => {
  it("hash confere", async () => {
    const h = await hashSenha(PEPPER, "senha-local-123");
    expect(await verificarSenha(PEPPER, "senha-local-123", h)).toBe(true);
  });

  it("senha errada", async () => {
    const h = await hashSenha(PEPPER, "senha-local-123");
    expect(await verificarSenha(PEPPER, "outra", h)).toBe(false);
  });

  it("sais diferentes", async () => {
    const a = await hashSenha(PEPPER, "senha-local-123");
    const b = await hashSenha(PEPPER, "senha-local-123");
    expect(a).not.toBe(b);
  });

  it("politica", () => {
    expect(validarPolitica("curta1")).toBe(false);
    expect(validarPolitica("somenteletras")).toBe(false);
    expect(validarPolitica("123456789012")).toBe(false);
    expect(validarPolitica("senha-local-123")).toBe(true);
  });
});
