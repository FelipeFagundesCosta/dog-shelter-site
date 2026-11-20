#!/usr/bin/env node
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { execSync, spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE = process.env.LIGHTHOUSE_BASE ?? "http://127.0.0.1:4321";
const rotas = ["/", "/catalogo", "/contato"];
const min = 0.9;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function esperarServidor(url, tentativas = 120) {
  for (let i = 0; i < tentativas; i++) {
    try {
      const r = await fetch(url, { redirect: "follow" });
      if (r.ok || r.status === 404) return;
    } catch {
      /* aguardando */
    }
    await sleep(500);
  }
  throw new Error(`Servidor não respondeu em ${url}`);
}

async function medir(url) {
  const chrome = await chromeLauncher.launch({
    chromeFlags: ["--headless", "--no-sandbox"],
  });
  const runner = await lighthouse(url, {
    logLevel: "error",
    output: "json",
    port: chrome.port,
    formFactor: "mobile",
    screenEmulation: {
      mobile: true,
      width: 412,
      height: 823,
      deviceScaleFactor: 2.625,
    },
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    skipAudits: [
      "is-on-https",
      "errors-in-console",
      "inspector-issues",
      "image-aspect-ratio",
      "image-size-responsive",
    ],
  });
  await chrome.kill();
  return runner?.lhr?.categories ?? {};
}

execSync("npm run build", { cwd: root, stdio: "inherit" });

const servidor = spawn(
  "npx",
  [
    "wrangler",
    "dev",
    "--persist-to",
    ".wrangler/e2e-state",
    "--port",
    "4321",
    "--ip",
    "127.0.0.1",
  ],
  { stdio: "ignore", cwd: root },
);

let falhou = false;
try {
  await esperarServidor(BASE);
  for (const rota of rotas) {
    const url = `${BASE}${rota}`;
    const cats = await medir(url);
    for (const nome of [
      "performance",
      "accessibility",
      "best-practices",
      "seo",
    ]) {
      const score = cats[nome]?.score ?? 0;
      if (score < min) {
        console.error(`${rota} ${nome}: ${score} < ${min}`);
        falhou = true;
      } else {
        console.log(`${rota} ${nome}: ${score}`);
      }
    }
  }
} finally {
  servidor.kill("SIGTERM");
}
process.exit(falhou ? 1 : 0);
