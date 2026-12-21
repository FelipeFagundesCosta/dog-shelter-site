import type { D1Database } from "@cloudflare/workers-types";
import { centavosParaReais } from "./text";

export function porcentagem(parte: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((parte * 100) / total);
}

export const SQL_LIVROS_VENDIDOS = `SELECT COUNT(*) as n FROM livros WHERE status = 'vendido'`;
export const SQL_ARRECADADOS = `SELECT COALESCE(SUM(preco_centavos), 0) as s FROM livros WHERE status = 'vendido'`;
export const SQL_ANIMAIS = `SELECT COUNT(*) as n FROM animais WHERE publicado = 1`;
export const SQL_ANIMAIS_ADOCAO = `SELECT COUNT(*) as n FROM animais
WHERE publicado = 1 AND disponivel_para_adocao = 1`;

/** Categorias do carrossel "Na estante agora", na ordem de exibição. */
export const GENEROS_CARROSSEL = [
  "Romance",
  "Suspense",
  "Fantasia",
  "Autoajuda",
  "Drama",
  "Aventura",
  "Infantil",
  "Biografia",
] as const;

const GENEROS_CARROSSEL_NORM = GENEROS_CARROSSEL.map((g) =>
  g.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
);

// Um livro por categoria: o de maior `numero` (código sequencial) entre os
// publicados e disponíveis. Categoria sem livro disponível não aparece.
export const SQL_ESTANTE_HOME = `SELECT id, codigo, titulo, autor, genero, genero_norm, preco_centavos, status, capa_chave
FROM livros l
WHERE publicado = 1 AND status = 'disponivel'
  AND genero_norm IN (${GENEROS_CARROSSEL_NORM.map((g) => `'${g}'`).join(", ")})
  AND numero = (
    SELECT MAX(m.numero) FROM livros m
    WHERE m.publicado = 1 AND m.status = 'disponivel' AND m.genero_norm = l.genero_norm
  )`;

/** Ordena os livros do carrossel pela ordem fixa das categorias. */
export function ordenarEstanteHome<T extends { genero_norm: string }>(
  lista: T[],
): T[] {
  const posicao = (g: string) => {
    const i = GENEROS_CARROSSEL_NORM.indexOf(g);
    return i === -1 ? GENEROS_CARROSSEL_NORM.length : i;
  };
  return [...lista].sort(
    (a, b) => posicao(a.genero_norm) - posicao(b.genero_norm),
  );
}

export const SQL_CAES_HOME = `SELECT id, slug, nome, historia, custeado, foto_chave, disponivel_para_adocao, ordem, vermifugado, antipulgas, castrado, vacinado, porte, idade
FROM animais
WHERE publicado = 1
ORDER BY ordem ASC, nome ASC`;

export const SQL_CAES_ADOCAO = `SELECT id, slug, nome, historia, custeado, foto_chave, disponivel_para_adocao, vermifugado, antipulgas, castrado, vacinado, porte, idade
FROM animais
WHERE publicado = 1 AND disponivel_para_adocao = 1
ORDER BY ordem ASC, nome ASC`;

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
