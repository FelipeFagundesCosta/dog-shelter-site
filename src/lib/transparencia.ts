import type { D1Database } from "@cloudflare/workers-types";
import { CATEGORIA_LABEL } from "./text";

export type ItemTransparencia = {
  id: string;
  ano: number;
  mes: number;
  categoria: string;
  descricao: string;
  valor_centavos: number;
};

export type MesTransparencia = {
  ano: number;
  mes: number;
  total_centavos: number;
  itens: ItemTransparencia[];
};

export async function listarPorMes(
  db: D1Database,
): Promise<MesTransparencia[]> {
  const rows = await db
    .prepare(
      `SELECT id, ano, mes, categoria, descricao, valor_centavos
       FROM transparencia_itens ORDER BY ano DESC, mes DESC, criado_em DESC`,
    )
    .all<ItemTransparencia>();
  const mapa = new Map<string, MesTransparencia>();
  for (const item of rows.results ?? []) {
    const chave = `${item.ano}-${item.mes}`;
    let mes = mapa.get(chave);
    if (!mes) {
      mes = { ano: item.ano, mes: item.mes, total_centavos: 0, itens: [] };
      mapa.set(chave, mes);
    }
    mes.itens.push(item);
    mes.total_centavos += item.valor_centavos;
  }
  return [...mapa.values()];
}

export { CATEGORIA_LABEL };
