#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { validarPolitica } from "../src/lib/auth/password.ts";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cred = path.join(root, ".dev-admin.txt");
const devVars = path.join(root, ".dev.vars.example");
const devVarsReal = path.join(root, ".dev.vars");

function pepperAleatorio() {
  const b = crypto.getRandomValues(new Uint8Array(48));
  return [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function senhaAleatoria() {
  const chars = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  const b = crypto.getRandomValues(new Uint8Array(16));
  for (let i = 0; i < 14; i++) s += chars[b[i] % chars.length];
  return s + "9a";
}

if (!fs.existsSync(devVarsReal)) {
  const pepper = pepperAleatorio();
  const ex = fs.readFileSync(devVars, "utf8");
  fs.writeFileSync(
    devVarsReal,
    ex.replace("PASSWORD_PEPPER=", `PASSWORD_PEPPER=${pepper}`),
  );
  try {
    fs.chmodSync(devVarsReal, 0o600);
  } catch {
    /* windows */
  }
}

if (!fs.existsSync(cred)) {
  const senha = senhaAleatoria();
  if (!validarPolitica(senha)) throw new Error("senha dev inválida");
  execSync(
    `node --import tsx scripts/seed-admin.mjs --email admin@exemplo.local --nome "Admin Local (exemplo)" --senha "${senha}"`,
    { cwd: root, stdio: "pipe", env: { ...process.env, SEED_FORCE: "1" } },
  );
  fs.writeFileSync(cred, `admin@exemplo.local\n${senha}\n`, { mode: 0o600 });
  try {
    fs.chmodSync(cred, 0o600);
  } catch {
    /* */
  }
}

console.log("admin@exemplo.local");
console.log(cred);
