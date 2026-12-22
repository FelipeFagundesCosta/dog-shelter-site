import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const fonte = readFileSync(
  resolve(import.meta.dirname, "../../src/pages/admin/configuracoes.astro"),
  "utf8",
);

describe("UPDATE site_settings em configuracoes.astro", () => {
  it("usa os placeholders ?1 a ?14 sem ?16", () => {
    const inicio = fonte.indexOf("UPDATE site_settings");
    expect(inicio).toBeGreaterThan(-1);
    const trecho = fonte.slice(inicio, inicio + 600);
    const indices = [...trecho.matchAll(/\?(\d+)/g)].map((m) => Number(m[1]));
    const unicos = [...new Set(indices)].sort((a, b) => a - b);
    expect(unicos).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
    expect(indices).not.toContain(16);
  });
});
