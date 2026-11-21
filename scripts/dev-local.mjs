#!/usr/bin/env node
import { execSync, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const devVars = path.join(root, ".dev.vars");
const exemplo = path.join(root, ".dev.vars.example");
if (!fs.existsSync(devVars) && fs.existsSync(exemplo)) {
  fs.copyFileSync(exemplo, devVars);
}

execSync("npm run db:migrate:local", { cwd: root, stdio: "inherit" });
execSync("npm run seed:exemplo", { cwd: root, stdio: "inherit" });
execSync("npm run seed:admin:dev", { cwd: root, stdio: "inherit" });
execSync("npm run build", { cwd: root, stdio: "inherit" });

const child = spawn(
  "npx",
  ["wrangler", "dev", "--persist-to", ".wrangler/state", "--port", "4321"],
  { cwd: root, stdio: "inherit", shell: true },
);
child.on("exit", (code) => process.exit(code ?? 0));
