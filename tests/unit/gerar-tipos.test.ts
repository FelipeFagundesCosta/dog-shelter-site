import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.join(import.meta.dirname, "..", "..");
const devVars = path.join(root, ".dev.vars");
const workerTypes = path.join(root, "worker-configuration.d.ts");

const prova = `ACCESS_DEV_BYPASS_EMAIL=prova@test.local
ACCESS_TEAM_DOMAIN=time.cloudflareaccess.com
ACCESS_AUD=tag-de-prova
`;

describe("gerar-tipos.mjs", () => {
  it("não injeta chaves do .dev.vars em worker-configuration.d.ts", () => {
    const original = fs.existsSync(devVars) ? fs.readFileSync(devVars) : null;

    try {
      fs.writeFileSync(devVars, prova, { mode: 0o600 });

      execSync("node scripts/gerar-tipos.mjs", { cwd: root, stdio: "pipe" });

      const conteudo = fs.readFileSync(workerTypes, "utf8");
      expect(conteudo).not.toContain("ACCESS_DEV_BYPASS_EMAIL");
      expect(conteudo).not.toContain("ACCESS_TEAM_DOMAIN");
      expect(conteudo).not.toContain("ACCESS_AUD");
      expect(conteudo).not.toContain("prova@test.local");

      const diff = execSync("git diff -- worker-configuration.d.ts", {
        cwd: root,
        encoding: "utf8",
      });
      expect(diff).toBe("");

      expect(fs.readFileSync(devVars, "utf8")).toBe(prova);
    } finally {
      if (original === null) {
        if (fs.existsSync(devVars)) {
          fs.unlinkSync(devVars);
        }
      } else {
        fs.writeFileSync(devVars, original, { mode: 0o600 });
      }
    }
  });
});
