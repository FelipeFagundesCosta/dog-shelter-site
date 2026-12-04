import fs from "node:fs";
import path from "node:path";

function caminhos(root: string) {
  return {
    devVars: path.join(root, ".dev.vars"),
    backup: path.join(root, ".wrangler/dev-vars.usuario.bak"),
    flag: path.join(root, ".wrangler/dev-vars.e2e-flag"),
  };
}

export function guardarDevVars(root: string) {
  const { devVars, backup, flag } = caminhos(root);
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  if (fs.existsSync(devVars)) {
    fs.copyFileSync(devVars, backup);
    fs.chmodSync(backup, 0o600);
    fs.writeFileSync(flag, "tinha\n", { mode: 0o600 });
  } else {
    fs.writeFileSync(flag, "nao-tinha\n", { mode: 0o600 });
    if (fs.existsSync(backup)) fs.rmSync(backup);
  }
}

export function restaurarDevVars(root: string) {
  const { devVars, backup, flag } = caminhos(root);
  if (!fs.existsSync(flag)) return;
  const modo = fs.readFileSync(flag, "utf8").trim();
  if (modo === "tinha" && fs.existsSync(backup)) {
    fs.copyFileSync(backup, devVars);
    fs.chmodSync(devVars, 0o600);
  } else if (modo === "nao-tinha") {
    fs.rmSync(devVars, { force: true });
  }
  fs.rmSync(flag, { force: true });
  fs.rmSync(backup, { force: true });
}
