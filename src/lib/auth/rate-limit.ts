const JANELA_MS = 15 * 60 * 1000;
export const MAX_FALHAS_EMAIL = 5;
export const MAX_FALHAS_IP = 20;

export function janelaExpirada(inicioIso: string, agora = new Date()): boolean {
  const inicio = new Date(inicioIso).getTime();
  return agora.getTime() - inicio > JANELA_MS;
}

export function bloqueado(
  bloqueadoAte: string | null,
  agora = new Date(),
): boolean {
  if (!bloqueadoAte) return false;
  return new Date(bloqueadoAte) > agora;
}

export function falhasExcedem(falhas: number, max: number): boolean {
  return falhas >= max;
}

export function novoBloqueio(agora = new Date()): string {
  const fim = new Date(agora.getTime() + JANELA_MS);
  return fim.toISOString().replace(/\.\d{3}Z$/, "Z");
}

export function agoraIso(agora = new Date()): string {
  return agora.toISOString().replace(/\.\d{3}Z$/, "Z");
}
