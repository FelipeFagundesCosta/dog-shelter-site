import { describe, expect, it } from "vitest";
import { deveCachear } from "../../src/lib/cache";

describe("cache", () => {
  it("só produção", () => {
    expect(deveCachear("producao", "GET", 200, "/", false)).toBe(true);
    expect(deveCachear("local", "GET", 200, "/", false)).toBe(false);
    expect(deveCachear("producao", "GET", 200, "/admin", false)).toBe(false);
    expect(deveCachear("producao", "POST", 200, "/", false)).toBe(false);
    expect(deveCachear("producao", "GET", 404, "/", false)).toBe(false);
    expect(deveCachear("producao", "GET", 200, "/", true)).toBe(false);
  });
});
