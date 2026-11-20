export function csrfValido(
  sessao: string,
  enviado: string | null | undefined,
): boolean {
  if (!enviado || enviado.length !== sessao.length) return false;
  let diff = 0;
  for (let i = 0; i < sessao.length; i++) {
    diff |= sessao.charCodeAt(i) ^ enviado.charCodeAt(i);
  }
  return diff === 0;
}
