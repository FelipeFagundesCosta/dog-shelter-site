import { describe, expect, it } from "vitest";
import {
  MSG_CLARA,
  MSG_GENERICA,
  avaliarMembro,
  identidadeBypass,
} from "../../src/lib/auth/acesso";

describe("bypass local", () => {
  it("local com e-mail e sem cabeçalho usa o e-mail", () => {
    expect(identidadeBypass("local", null, "pessoa@test.local")).toBe(
      "pessoa@test.local",
    );
  });

  it("preview ignora o bypass", () => {
    expect(identidadeBypass("preview", null, "pessoa@test.local")).toBeNull();
  });

  it("produção ignora o bypass", () => {
    expect(identidadeBypass("producao", null, "pessoa@test.local")).toBeNull();
  });

  it("local com cabeçalho x-cq-ignorar-bypass não usa bypass", () => {
    expect(identidadeBypass("local", "1", "pessoa@test.local")).toBeNull();
  });

  it("preview com cabeçalho também não autentica", () => {
    expect(identidadeBypass("preview", "1", "pessoa@test.local")).toBeNull();
  });
});

describe("prova e linha do banco", () => {
  it("prova válida ativo segue", () => {
    expect(
      avaliarMembro({ ok: true, email: "a@test.local" }, { ativo: 1 }),
    ).toEqual({
      tipo: "ok",
    });
  });

  it("prova válida inativo mostra frase clara", () => {
    const r = avaliarMembro({ ok: true, email: "a@test.local" }, { ativo: 0 });
    expect(r).toEqual({ tipo: "recusa", motivo: "claro" });
  });

  it("prova válida sem linha mostra frase clara", () => {
    const r = avaliarMembro({ ok: true, email: "a@test.local" }, null);
    expect(r).toEqual({ tipo: "recusa", motivo: "claro" });
  });

  it("prova inválida mostra frase genérica", () => {
    const r = avaliarMembro({ ok: false, motivo: "generico" }, { ativo: 1 });
    expect(r).toEqual({ tipo: "recusa", motivo: "generico" });
  });

  it("frases literais", () => {
    expect(MSG_GENERICA).toBe("Não foi possível confirmar o seu acesso.");
    expect(MSG_CLARA).toBe(
      "Esta conta Google não está autorizada a usar o painel.",
    );
  });
});
