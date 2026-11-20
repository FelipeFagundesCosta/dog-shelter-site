import type { D1Database } from "@cloudflare/workers-types";
import { norm, reaisParaCentavos } from "./text";

export type OrdemCatalogo = "recentes" | "preco_asc" | "preco_desc" | "titulo";

export type FiltrosCatalogo = {
  q: string;
  genero: string;
  conservacao: string;
  precoMin: number | null;
  precoMax: number | null;
  disponibilidade: string;
  pagina: number;
  ordem: OrdemCatalogo;
};

export const ITENS_POR_PAGINA = 24;

export type LivroLista = {
  id: string;
  codigo: string;
  titulo: string;
  autor: string;
  genero: string;
  conservacao: string;
  preco_centavos: number;
  status: string;
  capa_chave: string | null;
};

export function parseFiltros(params: URLSearchParams): FiltrosCatalogo {
  let pagina = Number(params.get("pagina") ?? "1");
  if (!Number.isFinite(pagina) || pagina < 1) pagina = 1;

  const qRaw = (params.get("q") ?? "").slice(0, 40);
  const q = qRaw.trim();

  const genero = params.get("genero")?.trim() || "todos";
  const conservacao = params.get("conservacao")?.trim() || "todas";
  const disponibilidade = params.get("disponibilidade")?.trim() || "disponivel";

  const precoMin = reaisParaCentavos(params.get("preco_min") ?? "");
  const precoMax = reaisParaCentavos(params.get("preco_max") ?? "");

  const ordemRaw = params.get("ordem")?.trim() || "recentes";
  const ordens: OrdemCatalogo[] = [
    "recentes",
    "preco_asc",
    "preco_desc",
    "titulo",
  ];
  const ordem = ordens.includes(ordemRaw as OrdemCatalogo)
    ? (ordemRaw as OrdemCatalogo)
    : "recentes";

  return {
    q,
    genero,
    conservacao,
    precoMin,
    precoMax,
    disponibilidade,
    pagina,
    ordem,
  };
}

function clausulaOrdem(ordem: OrdemCatalogo): string {
  switch (ordem) {
    case "preco_asc":
      return "preco_centavos ASC, numero DESC";
    case "preco_desc":
      return "preco_centavos DESC, numero DESC";
    case "titulo":
      return "titulo_norm ASC, numero DESC";
    default:
      return "numero DESC";
  }
}

export function montarQuery(f: FiltrosCatalogo): {
  sql: string;
  binds: (string | number)[];
  countSql: string;
  countBinds: (string | number)[];
} {
  const where: string[] = ["publicado = 1"];
  const binds: (string | number)[] = [];

  if (f.q) {
    const n = norm(f.q);
    where.push(
      "(titulo_norm LIKE ? OR autor_norm LIKE ? OR genero_norm LIKE ?)",
    );
    const like = `%${n}%`;
    binds.push(like, like, like);
  }
  if (f.genero !== "todos") {
    where.push("genero_norm = ?");
    binds.push(norm(f.genero));
  }
  if (f.conservacao !== "todas") {
    where.push("conservacao = ?");
    binds.push(f.conservacao);
  }
  if (f.precoMin != null) {
    where.push("preco_centavos >= ?");
    binds.push(f.precoMin);
  }
  if (f.precoMax != null) {
    where.push("preco_centavos <= ?");
    binds.push(f.precoMax);
  }
  if (f.disponibilidade !== "todos") {
    where.push("status = ?");
    binds.push(f.disponibilidade);
  }

  const whereSql = where.join(" AND ");
  const offset = (f.pagina - 1) * ITENS_POR_PAGINA;
  const orderBy = clausulaOrdem(f.ordem);
  const sql = `SELECT id, codigo, titulo, autor, genero, conservacao, preco_centavos, status, capa_chave
    FROM livros WHERE ${whereSql}
    ORDER BY ${orderBy} LIMIT ${ITENS_POR_PAGINA} OFFSET ${offset}`;
  const countSql = `SELECT COUNT(*) as total FROM livros WHERE ${whereSql}`;
  return { sql, binds, countSql, countBinds: [...binds] };
}

export async function listarLivros(
  db: D1Database,
  f: FiltrosCatalogo,
): Promise<{ livros: LivroLista[]; total: number }> {
  const { sql, binds, countSql, countBinds } = montarQuery(f);
  const livros = await db
    .prepare(sql)
    .bind(...binds)
    .all<LivroLista>();
  const count = await db
    .prepare(countSql)
    .bind(...countBinds)
    .first<{ total: number }>();
  return { livros: livros.results ?? [], total: count?.total ?? 0 };
}

export async function listarGeneros(
  db: D1Database,
): Promise<{ genero: string; genero_norm: string }[]> {
  const r = await db
    .prepare(
      `SELECT MIN(genero) AS genero, genero_norm
       FROM livros
       WHERE publicado = 1
       GROUP BY genero_norm
       ORDER BY genero`,
    )
    .all<{ genero: string; genero_norm: string }>();
  return r.results ?? [];
}

export function hrefPaginacao(params: URLSearchParams, pagina: number): string {
  const next = new URLSearchParams(params);
  next.set("pagina", String(pagina));
  return `?${next.toString()}`;
}

export async function buscarPorCodigo(
  db: D1Database,
  codigo: string,
): Promise<(LivroLista & { publicado: number }) | null> {
  return db
    .prepare(
      `SELECT id, codigo, titulo, autor, genero, conservacao, preco_centavos, status, capa_chave, publicado
       FROM livros WHERE codigo = ?1`,
    )
    .bind(codigo)
    .first();
}
