#!/usr/bin/env node
import { execSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const sql = path.join(root, "scripts/seed-exemplo.sql");
execSync(
  "npx wrangler d1 execute DB --local --persist-to .wrangler/state --file " +
    sql,
  {
    cwd: root,
    stdio: "inherit",
  },
);
