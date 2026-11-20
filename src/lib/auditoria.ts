import type { D1Database } from "@cloudflare/workers-types";
import { agoraIso } from "./db";

export type AcaoAuditoria =
  | "criar"
  | "editar"
  | "excluir"
  | "status"
  | "publicar"
  | "ocultar"
  | "login"
  | "logout"
  | "senha"
  | "equipe";

export type EntidadeAuditoria =
  "livro" | "cao" | "transparencia" | "settings" | "admin" | "sessao";

export function stmtAuditoria(
  db: D1Database,
  adminId: string | null,
  adminEmail: string,
  acao: AcaoAuditoria,
  entidade: EntidadeAuditoria,
  entidadeId: string | null,
  resumo: string,
): D1PreparedStatement {
  const id = crypto.randomUUID();
  const agora = agoraIso();
  return db
    .prepare(
      `INSERT INTO auditoria (id, admin_id, admin_email, acao, entidade, entidade_id, resumo, criado_em)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`,
    )
    .bind(
      id,
      adminId,
      adminEmail,
      acao,
      entidade,
      entidadeId,
      resumo.slice(0, 300),
      agora,
    );
}
