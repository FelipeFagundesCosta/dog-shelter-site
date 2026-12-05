export const COOKIE_CSRF = "__Host-cq_csrf";
export const CSRF_HORAS = 12;
export const CSRF_MAX_AGE = 43_200;

export type PoliticaCsrf = { nome: string; secure: boolean };

function bytesParaBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  const b64 = btoa(bin);
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function novoCsrf(): string {
  return bytesParaBase64Url(crypto.getRandomValues(new Uint8Array(32)));
}

export function politicaCsrf(
  ambiente: string,
  protocolo: string,
): PoliticaCsrf {
  if (ambiente === "local" && protocolo === "http:") {
    return { nome: "cq_csrf", secure: false };
  }
  return { nome: "__Host-cq_csrf", secure: true };
}

export function cookieCsrf(valor: string, politica: PoliticaCsrf): string {
  const secure = politica.secure ? "; Secure" : "";
  return `${politica.nome}=${valor}; HttpOnly${secure}; SameSite=Lax; Path=/; Max-Age=${CSRF_MAX_AGE}`;
}

export function limparCookiesCsrf(): string[] {
  return [
    `cq_csrf=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`,
    `__Host-cq_csrf=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`,
  ];
}

export function csrfValido(
  esperado: string,
  enviado: string | null | undefined,
): boolean {
  if (!enviado || enviado.length !== esperado.length) return false;
  let diff = 0;
  for (let i = 0; i < esperado.length; i++) {
    diff |= esperado.charCodeAt(i) ^ enviado.charCodeAt(i);
  }
  return diff === 0;
}
