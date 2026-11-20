import type { D1Database } from "@cloudflare/workers-types";

export type SiteSettings = {
  whatsapp_e164: string | null;
  instagram_url: string | null;
  email_publico: string | null;
  endereco: string | null;
  horario: string | null;
  pix_tipo: string | null;
  pix_chave: string | null;
  pix_nome: string | null;
  pix_cidade: string | null;
  doacao_passos: string | null;
  doacao_aceitos: string | null;
  doacao_recusados: string | null;
  doacao_entrega: string | null;
};

export async function lerSettings(db: D1Database): Promise<SiteSettings> {
  const row = await db
    .prepare("SELECT * FROM site_settings WHERE id = 1")
    .first<SiteSettings>();
  if (!row) {
    return {
      whatsapp_e164: null,
      instagram_url: null,
      email_publico: null,
      endereco: null,
      horario: null,
      pix_tipo: null,
      pix_chave: null,
      pix_nome: null,
      pix_cidade: null,
      doacao_passos: null,
      doacao_aceitos: null,
      doacao_recusados: null,
      doacao_entrega: null,
    };
  }
  return row;
}

export function pixCompleto(s: SiteSettings): boolean {
  return !!(s.pix_tipo && s.pix_chave && s.pix_nome && s.pix_cidade);
}

export function doacaoCompleta(s: SiteSettings): boolean {
  return !!(
    s.doacao_passos &&
    s.doacao_aceitos &&
    s.doacao_recusados &&
    s.doacao_entrega
  );
}

export function linhasTexto(valor: string | null): string[] {
  if (!valor) return [];
  return valor
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}
