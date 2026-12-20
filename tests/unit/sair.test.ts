import { describe, expect, it } from "vitest";
import { destinoSaida } from "../../src/lib/auth/sair";

describe("destinoSaida", () => {
  it("local vai para a home", () => {
    expect(destinoSaida("local", "http://127.0.0.1:4321")).toBe("/");
  });
  it("preview vai para a home", () => {
    expect(destinoSaida("preview", "http://127.0.0.1:4400")).toBe("/");
  });
  it("producao usa o logout do Access e volta para a home", () => {
    expect(destinoSaida("producao", "https://caoquixote.org")).toBe(
      "/cdn-cgi/access/logout?returnTo=https%3A%2F%2Fcaoquixote.org%2F",
    );
  });
  it("producao sem origem mantém o logout do Access", () => {
    expect(destinoSaida("producao")).toBe("/cdn-cgi/access/logout");
  });
  it("outro ambiente vai para a home", () => {
    expect(destinoSaida("outro")).toBe("/");
  });
});
