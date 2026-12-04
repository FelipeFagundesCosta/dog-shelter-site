import { describe, expect, it } from "vitest";
import { mensagemReserva, urlReserva } from "../../src/lib/whatsapp";

describe("whatsapp", () => {
  it("mensagem e url", () => {
    const url = urlReserva(
      "5511999999999",
      "Dom Casmurro",
      "Machado",
      "CQ-0001",
    );
    expect(url.startsWith("https://wa.me/5511999999999?text=")).toBe(true);
    const decoded = decodeURIComponent(url.split("text=")[1]!);
    expect(decoded).toContain("Dom Casmurro");
    expect(decoded).toContain("Machado");
    expect(decoded).toContain("CQ-0001");
    expect(mensagemReserva("A", "B", "CQ-1")).toContain('"A"');
  });
});
