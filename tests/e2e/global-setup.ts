import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { guardarDevVars, restaurarDevVars } from "./dev-vars-backup";

const root = path.resolve(import.meta.dirname, "../..");
const e2eState = path.join(root, ".wrangler/e2e-state");

export default async function globalSetup() {
  fs.rmSync(e2eState, { recursive: true, force: true });

  guardarDevVars(root);

  const devVars = path.join(root, ".dev.vars");
  fs.writeFileSync(devVars, "ACCESS_DEV_BYPASS_EMAIL=e2e-admin@test.local\n", {
    mode: 0o600,
  });

  try {
    execSync(
      "npx wrangler d1 migrations apply DB --local --persist-to .wrangler/e2e-state --force",
      { cwd: root, stdio: "inherit" },
    );
    execSync(
      "npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --file scripts/seed-e2e-admin.sql",
      { cwd: root, stdio: "inherit" },
    );
    execSync("node scripts/seed-e2e.mjs", {
      cwd: root,
      stdio: "inherit",
    });
    execSync("npm run build", { cwd: root, stdio: "inherit" });
  } catch (err) {
    restaurarDevVars(root);
    throw err;
  }
}
