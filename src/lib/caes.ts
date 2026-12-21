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
  vermifugado: number;
  antipulgas: number;
  castrado: number;
  vacinado: number;
  porte: Porte;
  idade: string | null;
};

export const PORTES = ["mini", "p", "m", "g", "nao_se_aplica"] as const;
export type Porte = (typeof PORTES)[number];

export const ROTULO_PORTE: Record<Porte, string> = {
  mini: "Mini",
  p: "P",
  m: "M",
  g: "G",
  nao_se_aplica: "Não se aplica",
};

export const IDADE_MAX = 40;

export function porteValido(valor: string): valor is Porte {
  return (PORTES as readonly string[]).includes(valor);
}

export type DadosAdocaoAnimal = {
  disponivel_para_adocao?: number;
  vermifugado?: number | null;
  antipulgas?: number | null;
  castrado?: number | null;
  vacinado?: number | null;
  porte?: string | null;
  idade?: string | null;
};

/** Selos mostrados no site para animais disponíveis para adoção. */
export function selosAdocao(a: DadosAdocaoAnimal): string[] {
  if (a.disponivel_para_adocao !== 1) return [];
  const selos: string[] = [];
  const idade = a.idade?.trim();
  if (idade) selos.push(`Idade: ${idade}`);
  if (a.porte && a.porte !== "nao_se_aplica" && porteValido(a.porte)) {
    selos.push(`Porte ${ROTULO_PORTE[a.porte]}`);
  }
  if (a.vermifugado === 1) selos.push("Vermífugo");
  if (a.antipulgas === 1) selos.push("Antipulgas/carrapatos");
  if (a.castrado === 1) selos.push("Castrado");
  if (a.vacinado === 1) selos.push("Vacinado");
  return selos;
}

export const COLUNAS_ADOCAO =
  "vermifugado, antipulgas, castrado, vacinado, porte, idade";

function marcaAdocao(valor: number | undefined): number {
  return valor === 1 ? 1 : 0;
}

function porteGravado(valor: string | undefined): Porte {
  return valor && porteValido(valor) ? valor : "nao_se_aplica";
}

function idadeGravada(valor: string | null | undefined): string | null {
  const t = valor?.trim() ?? "";
  return t ? t.slice(0, IDADE_MAX) : null;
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
        `INSERT INTO animais (id, slug, nome, historia, custeado, foto_chave, publicado, disponivel_para_adocao, ordem, criado_em, atualizado_em,
         vermifugado, antipulgas, castrado, vacinado, porte, idade)
         VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,?16,?17)`,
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
        marcaAdocao(dados.vermifugado),
        marcaAdocao(dados.antipulgas),
        marcaAdocao(dados.castrado),
        marcaAdocao(dados.vacinado),
        porteGravado(dados.porte),
        idadeGravada(dados.idade),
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
        `UPDATE animais SET slug=?2, nome=?3, historia=?4, custeado=?5, foto_chave=?6, publicado=?7, disponivel_para_adocao=?8, ordem=?9, atualizado_em=?10,
         vermifugado=?11, antipulgas=?12, castrado=?13, vacinado=?14, porte=?15, idade=?16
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
        marcaAdocao(dados.vermifugado),
        marcaAdocao(dados.antipulgas),
        marcaAdocao(dados.castrado),
        marcaAdocao(dados.vacinado),
        porteGravado(dados.porte),
        idadeGravada(dados.idade),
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
