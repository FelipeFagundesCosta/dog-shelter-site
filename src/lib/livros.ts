import type { D1Database } from "@cloudflare/workers-types";
import { agoraIso } from "./db";
import { norm } from "./text";
import { stmtAuditoria } from "./auditoria";

export async function proximoCodigo(
  db: D1Database,
): Promise<{ numero: number; codigo: string }> {
  const row = await db
    .prepare(
      "UPDATE sequencias SET valor = valor + 1 WHERE nome = 'livro' RETURNING valor",
    )
    .first<{ valor: number }>();
  const numero = row?.valor ?? 1;
  const codigo = `CQ-${String(numero).padStart(4, "0")}`;
  return { numero, codigo };
}

export function precoValido(centavos: number): boolean {
  return centavos >= 100 && centavos <= 999_999;
}

export type DadosLivro = {
  titulo: string;
  autor: string;
  genero: string;
  preco_centavos: number;
  status: string;
  publicado: number;
  capa_chave: string | null;
};

export async function criarLivro(
  db: D1Database,
  dados: DadosLivro,
  adminId: string,
  adminEmail: string,
): Promise<string> {
  // A coluna conservacao continua no banco (NOT NULL), mas não é mais usada:
  // livros novos recebem o valor padrão 'bom'.
  const id = crypto.randomUUID();
  const { numero, codigo } = await proximoCodigo(db);
  const agora = agoraIso();
  const stmts = [
    db
      .prepare(
        `INSERT INTO livros (id, codigo, numero, titulo, autor, genero, titulo_norm, autor_norm, genero_norm,
         conservacao, preco_centavos, status, publicado, capa_chave, criado_em, atualizado_em)
         VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,?16)`,
      )
      .bind(
        id,
        codigo,
        numero,
        dados.titulo,
        dados.autor,
        dados.genero,
        norm(dados.titulo),
        norm(dados.autor),
        norm(dados.genero),
        "bom",
        dados.preco_centavos,
        dados.status,
        dados.publicado,
        dados.capa_chave,
        agora,
        agora,
      ),
    stmtAuditoria(
      db,
      adminId,
      adminEmail,
      "criar",
      "livro",
      id,
      `Livro ${codigo} criado`,
    ),
  ];
  await db.batch(stmts);
  return id;
}

export async function atualizarLivro(
  db: D1Database,
  id: string,
  dados: DadosLivro,
  adminId: string,
  adminEmail: string,
): Promise<void> {
  const agora = agoraIso();
  const stmts = [
    db
      .prepare(
        `UPDATE livros SET titulo=?2, autor=?3, genero=?4, titulo_norm=?5, autor_norm=?6, genero_norm=?7,
         preco_centavos=?8, status=?9, publicado=?10, capa_chave=?11, atualizado_em=?12
         WHERE id=?1`,
      )
      .bind(
        id,
        dados.titulo,
        dados.autor,
        dados.genero,
        norm(dados.titulo),
        norm(dados.autor),
        norm(dados.genero),
        dados.preco_centavos,
        dados.status,
        dados.publicado,
        dados.capa_chave,
        agora,
      ),
    stmtAuditoria(
      db,
      adminId,
      adminEmail,
      "editar",
      "livro",
      id,
      `Livro ${id} editado`,
    ),
  ];
  await db.batch(stmts);
}

export async function excluirLivro(
  db: D1Database,
  id: string,
  adminId: string,
  adminEmail: string,
): Promise<void> {
  const stmts = [
    db.prepare("DELETE FROM livros WHERE id = ?1").bind(id),
    stmtAuditoria(
      db,
      adminId,
      adminEmail,
      "excluir",
      "livro",
      id,
      `Livro ${id} excluído`,
    ),
  ];
  await db.batch(stmts);
}
