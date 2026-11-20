#!/usr/bin/env node
import { execSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const persist = ".wrangler/e2e-state";
const sql = path.join(root, "scripts/seed-e2e.sql");

execSync(
  `npx wrangler d1 execute DB --local --persist-to ${persist} --file ${sql}`,
  {
    cwd: root,
    stdio: "inherit",
  },
);
