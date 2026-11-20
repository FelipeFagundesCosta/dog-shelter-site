#!/usr/bin/env node
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { hashSenha, validarPolitica } from "../src/lib/auth/password.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

function lerPepper() {
  if (process.env.PASSWORD_PEPPER) return process.env.PASSWORD_PEPPER;
  const dev = path.join(root, ".dev.vars");
  if (fs.existsSync(dev)) {
    const m = fs.readFileSync(dev, "utf8").match(/PASSWORD_PEPPER=(.+)/);
    if (m?.[1]) return m[1].trim();
  }
  throw new Error("PASSWORD_PEPPER ausente");
}

function parseArgs() {
  const args = process.argv.slice(2);
  const out = { persist: ".wrangler/state", env: "", redefinirEmail: "" };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--email") out.email = args[++i];
    else if (args[i] === "--nome") out.nome = args[++i];
    else if (args[i] === "--senha") out.senha = args[++i];
    else if (args[i] === "--persist") out.persist = args[++i];
    else if (args[i] === "--env") out.env = args[++i];
    else if (args[i] === "--redefinir-email") out.redefinirEmail = args[++i];
  }
  return out;
}

const opts = parseArgs();
if (!opts.email || !opts.nome || !opts.senha) {
  console.error(
    "Uso: node scripts/seed-admin.mjs --email ... --nome ... --senha ...",
  );
  process.exit(1);
}

if (!validarPolitica(opts.senha)) {
  console.error("Senha fora da política.");
  process.exit(1);
}

const pepper = lerPepper();
const hash = await hashSenha(pepper, opts.senha);
const id = crypto.randomUUID();
const agora = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");

const sqlPath = path.join(root, ".tmp-seed-admin.sql");
const email = opts.email.trim().toLowerCase();

if (opts.redefinirEmail) {
  const alvo = opts.redefinirEmail.trim().toLowerCase();
  fs.writeFileSync(
    sqlPath,
    `UPDATE admins SET senha_hash='${hash}', troca_obrigatoria=1, temporaria_expira_em=NULL, atualizado_em='${agora}' WHERE email='${alvo}';\n`,
  );
} else {
  const ativos = execSync(
    `npx wrangler d1 execute DB --local --persist-to ${opts.persist} --command "SELECT COUNT(*) as c FROM admins WHERE ativo=1" --json`,
    { cwd: root, encoding: "utf8" },
  );
  const count = JSON.parse(ativos)?.[0]?.results?.[0]?.c ?? 0;
  if (count > 0 && !opts.redefinirEmail && !process.env.SEED_FORCE) {
    console.error(
      "Já existe admin ativo. Use --redefinir-email ou SEED_FORCE=1.",
    );
    process.exit(1);
  }
  fs.writeFileSync(
    sqlPath,
    `INSERT INTO admins (id, nome, email, senha_hash, ativo, troca_obrigatoria, temporaria_expira_em, criado_em, atualizado_em)
     VALUES ('${id}', '${opts.nome.replace(/'/g, "''")}', '${email}', '${hash}', 1, 0, NULL, '${agora}', '${agora}')
     ON CONFLICT(email) DO UPDATE SET senha_hash='${hash}', nome='${opts.nome.replace(/'/g, "''")}', ativo=1, troca_obrigatoria=0, temporaria_expira_em=NULL, atualizado_em='${agora}';\n`,
  );
}

const envFlag = opts.env ? `--env ${opts.env}` : "";
const remote = opts.env ? "--remote" : "--local";

execSync(
  `npx wrangler d1 execute DB ${remote} ${envFlag} --persist-to ${opts.persist} --file ${sqlPath}`,
  { cwd: root, stdio: "inherit" },
);
fs.rmSync(sqlPath);
console.log(email);
console.log("ok");
