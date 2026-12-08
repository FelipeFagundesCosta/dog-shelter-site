import { describe, expect, it } from "vitest";
import { rotuloInstagram } from "../../src/lib/instagram-rotulo";

describe("rotuloInstagram", () => {
  it("formata arroba explícito", () => {
    expect(rotuloInstagram("@caoquixote.exemplo")).toBe(
      "Instagram @caoquixote.exemplo (abre em nova aba)",
    );
  });

  it("extrai arroba de URL do Instagram", () => {
    expect(rotuloInstagram("https://instagram.com/caoquixote.exemplo")).toBe(
      "Instagram @caoquixote.exemplo (abre em nova aba)",
    );
  });

  it("formata nome sem arroba", () => {
    expect(rotuloInstagram("caoquixote")).toBe(
      "Instagram @caoquixote (abre em nova aba)",
    );
  });

  it("URL sem perfil legível", () => {
    expect(rotuloInstagram("https://example.com/")).toBe(
      "Instagram (abre em nova aba)",
    );
  });
});
