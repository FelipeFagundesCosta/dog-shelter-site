import { describe, expect, it } from "vitest";
import {
  SQL_DESATIVAR,
  SQL_REMOVER,
  mensagemDesativar,
  mensagemRemover,
} from "../../src/lib/auth/equipe";

describe("último admin", () => {
  it("changes 0 na desativação devolve a frase", () => {
    expect(mensagemDesativar(0)).toBe(
      "Não é possível desativar o último acesso ativo.",
    );
    expect(mensagemDesativar(1)).toBeNull();
  });

  it("changes 0 na remoção devolve a frase", () => {
    expect(mensagemRemover(0)).toBe(
      "Não é possível remover o último acesso ativo.",
    );
    expect(mensagemRemover(1)).toBeNull();
  });

  it("SQL de desativar contém COUNT e ativo = 1", () => {
    expect(SQL_DESATIVAR).toContain("COUNT(*)");
    expect(SQL_DESATIVAR).toContain("ativo = 1");
  });

  it("SQL de remover contém COUNT e ativo = 1", () => {
    expect(SQL_REMOVER).toContain("COUNT(*)");
    expect(SQL_REMOVER).toContain("ativo = 1");
  });
});
