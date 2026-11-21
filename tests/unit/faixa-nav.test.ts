import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(
  resolve(import.meta.dirname, "../../src/styles/global.css"),
  "utf8",
);

describe("faixa e navegação em 1024px", () => {
  it("alinha o trio da faixa e afasta o menu", () => {
    const idx = css.indexOf("@media (min-width: 1024px)");
    const desktop = css.slice(idx);
    const antes = css.slice(0, idx);
    expect(desktop).toMatch(
      /\.faixa-topo-extra a\s*\{[^}]*display:\s*inline-flex[^}]*align-items:\s*center[^}]*gap:\s*8px/,
    );
    expect(desktop).toMatch(/#menu-principal\s*\{[^}]*margin-left:\s*44px/);
    expect(antes).not.toMatch(/#menu-principal\s*\{[^}]*margin-left:\s*44px/);
  });
});
