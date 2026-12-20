export const SQL_RESUMO_LIVROS = "SELECT COUNT(*) AS n FROM livros";
export const SQL_RESUMO_CAES = "SELECT COUNT(*) AS n FROM animais";
export const SQL_RESUMO_LANCAMENTOS =
  "SELECT COUNT(*) AS n FROM transparencia_itens";

export function numeroResumo(valor: unknown): number {
  const n = typeof valor === "number" ? valor : Number(valor);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.trunc(n);
}
