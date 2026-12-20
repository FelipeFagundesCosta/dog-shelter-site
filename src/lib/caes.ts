import type { D1Database } from "@cloudflare/workers-types";
import { agoraIso } from "./db";
import { norm } from "./text";
import { stmtAuditoria } from "./auditoria";

export function slugCao(nome: string, id: string): string {
  const base = norm(nome)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${base}-${id.slice(0, 8)}`;
}

export type DadosCao = {
  nome: string;
  historia: string;
  custeado: string;
  foto_chave: string | null;
  publicado: number;
  disponivel_para_adocao: number;
  ordem: number;
};

function marcaAdocao(valor: number): number {
  return valor === 1 ? 1 : 0;
}

export async function criarCao(
  db: D1Database,
  dados: DadosCao,
  adminId: string,
  adminEmail: string,
): Promise<string> {
  const id = crypto.randomUUID();
  const slug = slugCao(dados.nome, id);
  const agora = agoraIso();
  const stmts = [
    db
      .prepare(
        `INSERT INTO animais (id, slug, nome, historia, custeado, foto_chave, publicado, disponivel_para_adocao, ordem, criado_em, atualizado_em)
         VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11)`,
      )
      .bind(
        id,
        slug,
        dados.nome,
        dados.historia,
        dados.custeado,
        dados.foto_chave,
        dados.publicado,
        marcaAdocao(dados.disponivel_para_adocao),
        dados.ordem,
        agora,
        agora,
      ),
    stmtAuditoria(
      db,
      adminId,
      adminEmail,
      "criar",
      "cao",
      id,
      `Animal ${dados.nome} criado`,
    ),
  ];
  await db.batch(stmts);
  return id;
}

export async function atualizarCao(
  db: D1Database,
  id: string,
  dados: DadosCao,
  adminId: string,
  adminEmail: string,
): Promise<void> {
  const slug = slugCao(dados.nome, id);
  const agora = agoraIso();
  const stmts = [
    db
      .prepare(
        `UPDATE animais SET slug=?2, nome=?3, historia=?4, custeado=?5, foto_chave=?6, publicado=?7, disponivel_para_adocao=?8, ordem=?9, atualizado_em=?10
         WHERE id=?1`,
      )
      .bind(
        id,
        slug,
        dados.nome,
        dados.historia,
        dados.custeado,
        dados.foto_chave,
        dados.publicado,
        marcaAdocao(dados.disponivel_para_adocao),
        dados.ordem,
        agora,
      ),
    stmtAuditoria(
      db,
      adminId,
      adminEmail,
      "editar",
      "cao",
      id,
      `Animal ${dados.nome} editado`,
    ),
  ];
  await db.batch(stmts);
}

export async function excluirCao(
  db: D1Database,
  id: string,
  adminId: string,
  adminEmail: string,
): Promise<void> {
  const stmts = [
    db.prepare("DELETE FROM animais WHERE id = ?1").bind(id),
    stmtAuditoria(
      db,
      adminId,
      adminEmail,
      "excluir",
      "cao",
      id,
      `Animal ${id} excluído`,
    ),
  ];
  await db.batch(stmts);
}
