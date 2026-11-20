import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { guardarDevVars, restaurarDevVars } from "./dev-vars-backup";

const root = path.resolve(import.meta.dirname, "../..");
const e2eState = path.join(root, ".wrangler/e2e-state");

export default async function globalSetup() {
  fs.rmSync(e2eState, { recursive: true, force: true });

  guardarDevVars(root);

  const pepper = "e2e-pepper-minimo-32-caracteres-abcdef";
  const devVars = path.join(root, ".dev.vars");
  fs.writeFileSync(devVars, `PASSWORD_PEPPER=${pepper}\n`, { mode: 0o600 });

  try {
    execSync(
      "npx wrangler d1 migrations apply DB --local --persist-to .wrangler/e2e-state --force",
      { cwd: root, stdio: "inherit" },
    );
    execSync(
      'node --import tsx scripts/seed-admin.mjs --email e2e-admin@test.local --nome "E2E Admin" --senha "senha-local-123" --persist .wrangler/e2e-state',
      {
        cwd: root,
        stdio: "inherit",
        env: { ...process.env, PASSWORD_PEPPER: pepper, SEED_FORCE: "1" },
      },
    );
    execSync("node scripts/seed-e2e.mjs", {
      cwd: root,
      stdio: "inherit",
      env: { ...process.env, PASSWORD_PEPPER: pepper },
    });
    execSync("npm run build", { cwd: root, stdio: "inherit" });
  } catch (err) {
    restaurarDevVars(root);
    throw err;
  }
}
