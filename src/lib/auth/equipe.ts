import type { D1Database } from "@cloudflare/workers-types";
import { agoraIso } from "../db";
import { stmtAuditoria } from "../auditoria";

export const MSG_DESATIVAR_ULTIMO =
  "Não é possível desativar o último acesso ativo.";
export const MSG_REMOVER_ULTIMO =
  "Não é possível remover o último acesso ativo.";
export const MSG_PESSOA_NAO_ENCONTRADA = "Pessoa não encontrada.";
export const MSG_NOME = "Informe o nome com 2 a 80 caracteres.";
export const MSG_EMAIL = "Informe um e-mail válido.";
export const MSG_DUPLICADO = "Já existe uma pessoa com esse e-mail.";

export const SQL_DESATIVAR = `UPDATE admins
SET ativo = 0, atualizado_em = ?2
WHERE id = ?1
  AND ativo = 1
  AND (SELECT COUNT(*) FROM admins WHERE ativo = 1) > 1`;

export const SQL_REMOVER = `DELETE FROM admins
WHERE id = ?1
  AND (
    ativo = 0
    OR (SELECT COUNT(*) FROM admins WHERE ativo = 1) > 1
  )`;

export function mensagemDesativar(changes: number): string | null {
  if (changes === 0) return MSG_DESATIVAR_ULTIMO;
  return null;
}

export function mensagemRemover(changes: number): string | null {
  if (changes === 0) return MSG_REMOVER_ULTIMO;
  return null;
}

export function validarNome(nome: string): boolean {
  const t = nome.trim();
  return t.length >= 2 && t.length <= 80;
}

export function validarEmailEquipe(email: string): boolean {
  const norm = email.trim().toLowerCase();
  if (norm.length < 1 || norm.length > 254) return false;
  const arroba = norm.indexOf("@");
  if (arroba < 1) return false;
  const dominio = norm.slice(arroba + 1);
  return dominio.includes(".") && dominio.indexOf(".") < dominio.length - 1;
}

export async function desativarMembro(
  db: D1Database,
  id: string,
  adminId: string,
  adminEmail: string,
): Promise<{ ok: boolean; msg?: string }> {
  const existe = await db
    .prepare("SELECT id FROM admins WHERE id = ?1")
    .bind(id)
    .first();
  if (!existe) return { ok: false, msg: MSG_PESSOA_NAO_ENCONTRADA };

  const agora = agoraIso();
  const r = await db.prepare(SQL_DESATIVAR).bind(id, agora).run();
  const msg = mensagemDesativar(r.meta.changes);
  if (msg) return { ok: false, msg };

  await stmtAuditoria(
    db,
    adminId,
    adminEmail,
    "equipe",
    "admin",
    id,
    "Admin desativado",
  ).run();
  return { ok: true };
}

export async function reativarMembro(
  db: D1Database,
  id: string,
  adminId: string,
  adminEmail: string,
): Promise<{ ok: boolean; msg?: string }> {
  const existe = await db
    .prepare("SELECT id FROM admins WHERE id = ?1")
    .bind(id)
    .first();
  if (!existe) return { ok: false, msg: MSG_PESSOA_NAO_ENCONTRADA };

  const agora = agoraIso();
  const r = await db
    .prepare(
      "UPDATE admins SET ativo = 1, atualizado_em = ?2 WHERE id = ?1 AND ativo = 0",
    )
    .bind(id, agora)
    .run();
  if (r.meta.changes === 0)
    return { ok: false, msg: MSG_PESSOA_NAO_ENCONTRADA };

  await stmtAuditoria(
    db,
    adminId,
    adminEmail,
    "equipe",
    "admin",
    id,
    "Admin reativado",
  ).run();
  return { ok: true };
}

export async function removerMembro(
  db: D1Database,
  id: string,
  adminId: string,
  adminEmail: string,
): Promise<{ ok: boolean; msg?: string }> {
  const existe = await db
    .prepare("SELECT id FROM admins WHERE id = ?1")
    .bind(id)
    .first();
  if (!existe) return { ok: false, msg: MSG_PESSOA_NAO_ENCONTRADA };

  const r = await db.prepare(SQL_REMOVER).bind(id).run();
  const msg = mensagemRemover(r.meta.changes);
  if (msg) return { ok: false, msg };

  await stmtAuditoria(
    db,
    adminId,
    adminEmail,
    "equipe",
    "admin",
    id,
    "Admin removido",
  ).run();
  return { ok: true };
}
