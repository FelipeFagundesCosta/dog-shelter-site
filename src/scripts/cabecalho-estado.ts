export const LIMIAR_COMPACTA = 80;
export const LIMIAR_EXPANDE = 24;

export function proximoCompacto(compacto: boolean, scrollY: number): boolean {
  if (!compacto && scrollY >= LIMIAR_COMPACTA) return true;
  if (compacto && scrollY <= LIMIAR_EXPANDE) return false;
  return compacto;
}
