import { describe, expect, it } from "vitest";
import { urlInstagram } from "../../src/lib/instagram";

describe("urlInstagram", () => {
  it("devolve null para vazio", () => {
    expect(urlInstagram(null)).toBeNull();
    expect(urlInstagram(undefined)).toBeNull();
    expect(urlInstagram("")).toBeNull();
    expect(urlInstagram("   ")).toBeNull();
  });

  it("aceita arroba, usuario puro e URL completa", () => {
    expect(urlInstagram("@caoquixote.exemplo")).toBe(
      "https://instagram.com/caoquixote.exemplo",
    );
    expect(urlInstagram("caoquixote.exemplo")).toBe(
      "https://instagram.com/caoquixote.exemplo",
    );
    expect(urlInstagram("https://instagram.com/caoquixote.exemplo")).toBe(
      "https://instagram.com/caoquixote.exemplo",
    );
  });
});
