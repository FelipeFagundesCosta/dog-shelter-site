#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const devVars = path.join(root, ".dev.vars");
const backup = path.join(root, ".wrangler", "dev-vars.types.bak");

if (fs.existsSync(backup)) {
  console.error(
    "scripts/gerar-tipos.mjs: backup .wrangler/dev-vars.types.bak já existe; remova-o manualmente se tiver certeza de que o processo anterior terminou.",
  );
  process.exit(1);
}

let haviaDevVars = false;
if (fs.existsSync(devVars)) {
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  fs.renameSync(devVars, backup);
  haviaDevVars = true;
}

let codigo = 1;
try {
  const resultado = spawnSync("npx", ["wrangler", "types"], {
    cwd: root,
    stdio: "inherit",
    shell: true,
    env: {
      ...process.env,
      CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: "false",
    },
  });
  codigo = resultado.status ?? 1;
} finally {
  if (haviaDevVars) {
    fs.renameSync(backup, devVars);
  }
}

process.exit(codigo);
