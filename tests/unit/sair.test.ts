import { describe, expect, it } from "vitest";
import { destinoSaida } from "../../src/lib/auth/sair";

describe("destinoSaida", () => {
  it("local vai para a home", () => {
    expect(destinoSaida("local")).toBe("/");
  });
  it("preview vai para a home", () => {
    expect(destinoSaida("preview")).toBe("/");
  });
  it("producao usa o logout do Access", () => {
    expect(destinoSaida("producao")).toBe("/cdn-cgi/access/logout");
  });
  it("outro ambiente vai para a home", () => {
    expect(destinoSaida("outro")).toBe("/");
  });
});
