const FUSO = "America/Sao_Paulo";

export function norm(texto: string): string {
  return texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}

export function reaisParaCentavos(valor: string): number | null {
  const limpo = valor.trim().replace(",", ".");
  if (!limpo) return null;
  const n = Number(limpo);
  if (!Number.isFinite(n)) return null;
  return Math.round(n * 100);
}

export function centavosParaReais(centavos: number): string {
  const reais = centavos / 100;
  return reais.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function dataBr(isoUtc: string): string {
  const d = new Date(isoUtc);
  return d.toLocaleString("pt-BR", {
    timeZone: FUSO,
    dateStyle: "short",
    timeStyle: "short",
  });
}

export function mesAnoBr(ano: number, mes: number): string {
  const d = new Date(Date.UTC(ano, mes - 1, 15, 12));
  return d.toLocaleString("pt-BR", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  });
}

export const CATEGORIA_LABEL: Record<string, string> = {
  alimentacao: "Alimentação",
  castracao: "Gastos médicos",
  medicamentos: "Medicamentos",
  cuidados: "Cuidados básicos",
  transporte: "Transporte",
  hospedagem: "Hospedagem",
  outros: "Outros",
};

export const CONSERVACAO_LABEL: Record<string, string> = {
  otimo: "Ótimo",
  bom: "Bom",
  regular: "Regular",
  gasto: "Gasto",
};

export const STATUS_LABEL: Record<string, string> = {
  disponivel: "Disponível",
  reservado: "Reservado",
  vendido: "Vendido",
};
