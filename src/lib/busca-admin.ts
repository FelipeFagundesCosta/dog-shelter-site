import { norm } from "./text";

/** Tamanho máximo do termo de busca no admin (igual ao catálogo público). */
export const BUSCA_ADMIN_MAX = 40;

/** Lê e limpa o parâmetro ?q= da URL. */
export function lerBusca(params: URLSearchParams): string {
  return (params.get("q") ?? "").slice(0, BUSCA_ADMIN_MAX).trim();
}

/** Escapa %, _ e \ para uso literal dentro de um LIKE ... ESCAPE '\\'. */
export function escaparLike(texto: string): string {
  return texto.replace(/[\\%_]/g, (c) => "\\" + c);
}

/**
 * Busca de livros do admin: mesmo critério do catálogo público
 * (título, autor ou gênero, sem diferenciar maiúsculas nem acentos,
 * via colunas *_norm), mais o código (CQ-0001). Sem filtro de status
 * ou publicação: o admin vê também reservados, vendidos e rascunhos.
 */
export function clausulaBuscaLivros(q: string): {
  where: string;
  binds: string[];
} {
  if (!q) return { where: "", binds: [] };
  const like = `%${escaparLike(norm(q))}%`;
  return {
    where:
      "(titulo_norm LIKE ? ESCAPE '\\' OR autor_norm LIKE ? ESCAPE '\\' OR genero_norm LIKE ? ESCAPE '\\' OR lower(codigo) LIKE ? ESCAPE '\\')",
    binds: [like, like, like, like],
  };
}

/** Busca simplificada de animais: só pelo nome, sem diferenciar maiúsculas nem acentos. */
export function filtrarPorNome<T extends { nome: string }>(
  itens: T[],
  q: string,
): T[] {
  const termo = norm(q);
  if (!termo) return itens;
  return itens.filter((i) => norm(i.nome).includes(termo));
}

/** Texto de contagem dos resultados. */
export function textoContagem(
  total: number,
  singular: string,
  plural: string,
): string {
  return `${total} ${total === 1 ? singular : plural} encontrado${total === 1 ? "" : "s"}`;
}
