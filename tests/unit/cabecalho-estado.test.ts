import { describe, expect, it } from "vitest";
import { proximoCompacto } from "../../src/scripts/cabecalho-estado";

describe("proximoCompacto", () => {
  it("mantém expandido com scroll baixo", () => {
    expect(proximoCompacto(false, 0)).toBe(false);
    expect(proximoCompacto(false, 79)).toBe(false);
  });

  it("compacta ao atingir o limiar", () => {
    expect(proximoCompacto(false, 80)).toBe(true);
  });

  it("mantém compacto na histerese", () => {
    expect(proximoCompacto(true, 25)).toBe(true);
  });

  it("expande ao voltar abaixo do limiar inferior", () => {
    expect(proximoCompacto(true, 24)).toBe(false);
  });
});
