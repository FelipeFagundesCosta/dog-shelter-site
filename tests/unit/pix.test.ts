import { describe, expect, it } from "vitest";
import { montarPayload } from "../../src/lib/pix";

const VETOR =
  "00020126390014br.gov.bcb.pix0117teste@example.com5204000053039865802BR5911CAO QUIXOTE6009SAO PAULO63040813";

describe("pix", () => {
  it("vetor contrato", () => {
    const s = montarPayload({
      chave: "teste@example.com",
      nome: "CAO QUIXOTE",
      cidade: "SAO PAULO",
    });
    expect(s).toBe(VETOR);
  });

  it("sem tag 54", () => {
    const s = montarPayload({
      chave: "teste@example.com",
      nome: "CAO QUIXOTE",
      cidade: "SAO PAULO",
    });
    expect(s).not.toMatch(/54\d{2}/);
  });
});
