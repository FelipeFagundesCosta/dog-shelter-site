import { describe, expect, it } from "vitest";
import {
  INTERVALO_MS,
  ordenarCaesHome,
  trechoHistoria,
  rotuloVerAdocao,
  deveAutomatizar,
} from "../../src/lib/carrossel";

type Cao = {
  nome: string;
  ordem: number;
  disponivel_para_adocao: number;
};

describe("ordenarCaesHome", () => {
  it("disponível antes de não disponível mesmo com ordem menor", () => {
    const lista: Cao[] = [
      { nome: "Thor", ordem: 1, disponivel_para_adocao: 0 },
      { nome: "Rex", ordem: 4, disponivel_para_adocao: 1 },
    ];
    const ord = ordenarCaesHome(lista);
    expect(ord[0].nome).toBe("Rex");
    expect(ord[1].nome).toBe("Thor");
  });

  it("desempata por ordem crescente no mesmo grupo", () => {
    const lista: Cao[] = [
      { nome: "Nina", ordem: 3, disponivel_para_adocao: 1 },
      { nome: "Rex", ordem: 1, disponivel_para_adocao: 1 },
    ];
    const ord = ordenarCaesHome(lista);
    expect(ord.map((c) => c.nome)).toEqual(["Rex", "Nina"]);
  });

  it('desempata por localeCompare pt-BR na mesma ordem: "Ágata" antes de "Bruno"', () => {
    const lista: Cao[] = [
      { nome: "Bruno", ordem: 2, disponivel_para_adocao: 0 },
      { nome: "Ágata", ordem: 2, disponivel_para_adocao: 0 },
    ];
    const ord = ordenarCaesHome(lista);
    expect(ord.map((c) => c.nome)).toEqual(["Ágata", "Bruno"]);
  });
});

describe("trechoHistoria", () => {
  it("até 180 caracteres intacto", () => {
    const h = "a".repeat(180);
    expect(trechoHistoria(h)).toBe(h);
  });

  it("corta no último espaço e põe reticências", () => {
    const palavras = Array.from({ length: 40 }, () => "palavra").join(" ");
    const r = trechoHistoria(palavras);
    expect(r.endsWith("…")).toBe(true);
    expect(r.length).toBeLessThanOrEqual(180);
    expect(r).not.toContain("palavrapalavra");
  });

  it("palavra única maior que 180 corta nos 180", () => {
    const h = "x".repeat(200);
    expect(trechoHistoria(h)).toBe("x".repeat(180));
  });
});

describe("rotuloVerAdocao", () => {
  it("n === 1", () => {
    expect(rotuloVerAdocao(1)).toBe("Ver a adoção");
  });

  it("n === 2", () => {
    expect(rotuloVerAdocao(2)).toBe("Ver os 2 para adoção");
  });
});

describe("deveAutomatizar", () => {
  const base = {
    itens: 2,
    transborda: true,
    reduzMovimento: false,
    pausaUsuario: false,
  };

  it("falso com 1 item", () => {
    expect(deveAutomatizar({ ...base, itens: 1 })).toBe(false);
  });

  it("falso sem transbordo", () => {
    expect(deveAutomatizar({ ...base, transborda: false })).toBe(false);
  });

  it("falso com reduced-motion", () => {
    expect(deveAutomatizar({ ...base, reduzMovimento: true })).toBe(false);
  });

  it("falso com pausa do usuário", () => {
    expect(deveAutomatizar({ ...base, pausaUsuario: true })).toBe(false);
  });

  it("verdadeiro com os quatro a favor", () => {
    expect(deveAutomatizar(base)).toBe(true);
  });
});

describe("INTERVALO_MS", () => {
  it("é 5000", () => {
    expect(INTERVALO_MS).toBe(5000);
  });
});
