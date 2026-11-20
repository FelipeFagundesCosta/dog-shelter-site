import { agoraIso } from "../db";

export const COOKIE_NOME = "__Host-cq_session";
const COOKIE_LOCAL = "cq_session";

export function nomeCookie(ambiente = "producao"): string {
  return ambiente === "local" ? COOKIE_LOCAL : COOKIE_NOME;
}
export const SESSAO_HORAS = 12;
export const RENOVACAO_MIN_HORAS = 1;
export const COOKIE_MAX_AGE = 43_200;

function bytesParaBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  const b64 = btoa(bin);
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sha256Hex(texto: string): Promise<string> {
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(texto),
  );
  return [...new Uint8Array(hash)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function novoIdSessao(): Promise<string> {
  return bytesParaBase64Url(crypto.getRandomValues(new Uint8Array(32)));
}

export async function hashIdSessao(id: string): Promise<string> {
  return sha256Hex(id);
}

export function novoCsrf(): string {
  return bytesParaBase64Url(crypto.getRandomValues(new Uint8Array(32)));
}

export function expiraEm(): string {
  const d = new Date();
  d.setHours(d.getHours() + SESSAO_HORAS);
  return d.toISOString().replace(/\.\d{3}Z$/, "Z");
}

export function cookieSessao(id: string, ambiente = "producao"): string {
  const nome = nomeCookie(ambiente);
  const secure = ambiente === "local" ? "" : " Secure;";
  return `${nome}=${id}; HttpOnly;${secure} SameSite=Lax; Path=/; Max-Age=${COOKIE_MAX_AGE}`;
}

export function cookieLogout(ambiente = "producao"): string {
  const nome = nomeCookie(ambiente);
  const secure = ambiente === "local" ? "" : " Secure;";
  return `${nome}=; HttpOnly;${secure} SameSite=Lax; Path=/; Max-Age=0`;
}

export function precisaRenovar(ultimoToque: string): boolean {
  const limite = new Date(ultimoToque);
  limite.setHours(limite.getHours() + RENOVACAO_MIN_HORAS);
  return new Date() >= limite;
}

export function novaExpiracao(): string {
  return expiraEm();
}

export { agoraIso };
