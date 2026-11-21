import type { D1Database } from "@cloudflare/workers-types";
import { centavosParaReais } from "./text";

export function porcentagem(parte: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((parte * 100) / total);
}

export const SQL_LIVROS_VENDIDOS = `SELECT COUNT(*) as n FROM livros WHERE status = 'vendido'`;
export const SQL_ARRECADADOS = `SELECT COALESCE(SUM(preco_centavos), 0) as s FROM livros WHERE status = 'vendido'`;
export const SQL_ANIMAIS = `SELECT COUNT(*) as n FROM caes WHERE publicado = 1`;
export const SQL_ANIMAIS_ADOCAO = `SELECT COUNT(*) as n FROM caes
WHERE publicado = 1 AND disponivel_para_adocao = 1`;

export const SQL_ESTANTE_HOME = `SELECT id, codigo, titulo, autor, genero, conservacao, preco_centavos, status, capa_chave
FROM livros
WHERE publicado = 1 AND status = 'disponivel'
ORDER BY numero DESC
LIMIT 4`;

export const SQL_CAES_HOME = `SELECT id, slug, nome, historia, custeado, foto_chave, disponivel_para_adocao
FROM caes
WHERE publicado = 1
ORDER BY ordem ASC, nome ASC
LIMIT 3`;

export const SQL_CAES_ADOCAO = `SELECT id, slug, nome, historia, custeado, foto_chave, disponivel_para_adocao
FROM caes
WHERE publicado = 1 AND disponivel_para_adocao = 1
ORDER BY ordem ASC, nome ASC`;

export const SQL_CAES_ADOCAO_HOME = `SELECT id, slug, nome, historia, custeado, foto_chave, disponivel_para_adocao
FROM caes
WHERE publicado = 1 AND disponivel_para_adocao = 1
ORDER BY ordem ASC, nome ASC
LIMIT 3`;

export type IndicadoresImpacto = {
  livrosVendidos: number;
  arrecadados: string;
  animaisAtendidos: number;
  animaisParaAdocao: number;
};

export async function buscarIndicadores(
  db: D1Database,
): Promise<IndicadoresImpacto> {
  const vendidos = await db.prepare(SQL_LIVROS_VENDIDOS).first<{ n: number }>();
  const soma = await db.prepare(SQL_ARRECADADOS).first<{ s: number }>();
  const animais = await db.prepare(SQL_ANIMAIS).first<{ n: number }>();
  const adocao = await db.prepare(SQL_ANIMAIS_ADOCAO).first<{ n: number }>();
  return {
    livrosVendidos: vendidos?.n ?? 0,
    arrecadados: centavosParaReais(soma?.s ?? 0),
    animaisAtendidos: animais?.n ?? 0,
    animaisParaAdocao: adocao?.n ?? 0,
  };
}
