export const COOKIE_CSRF = "__Host-cq_csrf";
export const CSRF_HORAS = 12;
export const CSRF_MAX_AGE = 43_200;

function bytesParaBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  const b64 = btoa(bin);
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function novoCsrf(): string {
  return bytesParaBase64Url(crypto.getRandomValues(new Uint8Array(32)));
}

export function cookieCsrf(valor: string): string {
  return `${COOKIE_CSRF}=${valor}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${CSRF_MAX_AGE}`;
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
