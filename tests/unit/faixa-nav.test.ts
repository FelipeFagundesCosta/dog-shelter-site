import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(
  resolve(import.meta.dirname, "../../src/styles/global.css"),
  "utf8",
);

describe("faixa e navegação em 1024px", () => {
  it("usa grade central e sem margin-left no menu", () => {
    const idx = css.indexOf("@media (min-width: 1024px)");
    const desktop = css.slice(idx);
    expect(desktop).toMatch(
      /\.barra-nav\s*\{[^}]*grid-template-columns:\s*1fr auto 1fr/,
    );
    expect(desktop).not.toMatch(/#menu-principal\s*\{[^}]*margin-left:\s*44px/);
  });
});
