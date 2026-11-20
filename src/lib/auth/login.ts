import type { D1Database } from "@cloudflare/workers-types";
import { agoraIso } from "../db";
import { HASH_LIXO_DUMMY, verificarSenha } from "./password";
import {
  agoraIso as agoraRl,
  bloqueado,
  falhasExcedem,
  janelaExpirada,
  MAX_FALHAS_EMAIL,
  MAX_FALHAS_IP,
  novoBloqueio,
} from "./rate-limit";
import {
  cookieSessao,
  expiraEm,
  hashIdSessao,
  novoCsrf,
  novoIdSessao,
} from "./session";
import { stmtAuditoria } from "../auditoria";

export const MSG_FALHA = "E-mail ou senha inválidos.";

async function hashIp(ip: string, pepper: string): Promise<string> {
  const data = new TextEncoder().encode(ip + pepper);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function processarLogin(
  db: D1Database,
  pepper: string,
  email: string,
  senha: string,
  ip: string,
  ambiente = "local",
): Promise<{ ok: true; cookie: string } | { ok: false; msg: string }> {
  const emailNorm = email.trim().toLowerCase();
  const agora = agoraRl();

  const tent = await db
    .prepare(
      "SELECT falhas, janela_inicio, bloqueado_ate FROM tentativas_login WHERE email = ?1",
    )
    .bind(emailNorm)
    .first<{
      falhas: number;
      janela_inicio: string;
      bloqueado_ate: string | null;
    }>();

  if (tent && bloqueado(tent.bloqueado_ate)) {
    return { ok: false, msg: MSG_FALHA };
  }

  const ipHash = await hashIp(ip, pepper);
  const tentIp = await db
    .prepare(
      "SELECT falhas, janela_inicio, bloqueado_ate FROM tentativas_login_ip WHERE ip_hash = ?1",
    )
    .bind(ipHash)
    .first<{
      falhas: number;
      janela_inicio: string;
      bloqueado_ate: string | null;
    }>();
  if (tentIp && bloqueado(tentIp.bloqueado_ate)) {
    return { ok: false, msg: MSG_FALHA };
  }

  const admin = await db
    .prepare(
      "SELECT id, senha_hash, troca_obrigatoria, temporaria_expira_em FROM admins WHERE email = ?1 AND ativo = 1",
    )
    .bind(emailNorm)
    .first<{
      id: string;
      senha_hash: string;
      troca_obrigatoria: number;
      temporaria_expira_em: string | null;
    }>();

  if (!admin) {
    await verificarSenha(pepper, senha, HASH_LIXO_DUMMY);
    await registrarFalha(db, emailNorm, tent, ipHash, tentIp, agora);
    return { ok: false, msg: MSG_FALHA };
  }

  const ok = await verificarSenha(pepper, senha, admin.senha_hash);
  if (!ok) {
    await registrarFalha(db, emailNorm, tent, ipHash, tentIp, agora);
    return { ok: false, msg: MSG_FALHA };
  }

  if (
    admin.troca_obrigatoria === 1 &&
    admin.temporaria_expira_em &&
    new Date(admin.temporaria_expira_em) <= new Date()
  ) {
    await registrarFalha(db, emailNorm, tent, ipHash, tentIp, agora);
    return { ok: false, msg: MSG_FALHA };
  }

  await db
    .prepare("DELETE FROM tentativas_login WHERE email = ?1")
    .bind(emailNorm)
    .run();
  await db
    .prepare("DELETE FROM tentativas_login_ip WHERE ip_hash = ?1")
    .bind(ipHash)
    .run();

  const idSessao = await novoIdSessao();
  const idHash = await hashIdSessao(idSessao);
  const csrf = novoCsrf();
  const exp = expiraEm();
  const stmts = [
    db
      .prepare(
        `INSERT INTO sessoes (id_hash, admin_id, csrf_token, expira_em, ultimo_toque_em, criado_em)
         VALUES (?1,?2,?3,?4,?5,?6)`,
      )
      .bind(idHash, admin.id, csrf, exp, agora, agora),
    stmtAuditoria(
      db,
      admin.id,
      emailNorm,
      "login",
      "sessao",
      null,
      "Login realizado",
    ),
  ];
  await db.batch(stmts);
  return { ok: true, cookie: cookieSessao(idSessao, ambiente) };
}

async function registrarFalha(
  db: D1Database,
  email: string,
  tent: {
    falhas: number;
    janela_inicio: string;
    bloqueado_ate: string | null;
  } | null,
  ipHash: string,
  tentIp: {
    falhas: number;
    janela_inicio: string;
    bloqueado_ate: string | null;
  } | null,
  agora: string,
) {
  let falhas = 1;
  let inicio = agora;
  if (tent && !janelaExpirada(tent.janela_inicio)) {
    falhas = tent.falhas + 1;
    inicio = tent.janela_inicio;
  }
  const bloq = falhasExcedem(falhas, MAX_FALHAS_EMAIL) ? novoBloqueio() : null;
  await db
    .prepare(
      `INSERT INTO tentativas_login (email, falhas, janela_inicio, bloqueado_ate)
       VALUES (?1,?2,?3,?4) ON CONFLICT(email) DO UPDATE SET
       falhas=?2, janela_inicio=?3, bloqueado_ate=?4`,
    )
    .bind(email, falhas, inicio, bloq)
    .run();

  let falhasIp = 1;
  let inicioIp = agora;
  if (tentIp && !janelaExpirada(tentIp.janela_inicio)) {
    falhasIp = tentIp.falhas + 1;
    inicioIp = tentIp.janela_inicio;
  }
  const bloqIp = falhasExcedem(falhasIp, MAX_FALHAS_IP) ? novoBloqueio() : null;
  await db
    .prepare(
      `INSERT INTO tentativas_login_ip (ip_hash, falhas, janela_inicio, bloqueado_ate)
       VALUES (?1,?2,?3,?4) ON CONFLICT(ip_hash) DO UPDATE SET
       falhas=?2, janela_inicio=?3, bloqueado_ate=?4`,
    )
    .bind(ipHash, falhasIp, inicioIp, bloqIp)
    .run();
}

export async function desativarAdmin(
  db: D1Database,
  id: string,
  adminId: string,
  adminEmail: string,
): Promise<{ ok: boolean; msg?: string }> {
  const agora = agoraIso();
  const r = await db
    .prepare(
      `UPDATE admins SET ativo = 0, atualizado_em = ?2
       WHERE id = ?1 AND ativo = 1
         AND (SELECT COUNT(*) FROM admins WHERE ativo = 1) > 1`,
    )
    .bind(id, agora)
    .run();
  if (r.meta.changes === 0) {
    return {
      ok: false,
      msg: "Não é possível desativar o último acesso ativo.",
    };
  }
  await db.batch([
    stmtAuditoria(
      db,
      adminId,
      adminEmail,
      "equipe",
      "admin",
      id,
      "Admin desativado",
    ),
  ]);
  return { ok: true };
}
