const PALETA = [
  "#284C7A",
  "#D35013",
  "#5E7A5A",
  "#EAA526",
  "#8C3B2E",
  "#16335C",
  "#2E2E2E",
  "#B8460F",
] as const;

export function indiceCapa(codigo: string): number {
  let h = 0;
  for (let i = 0; i < codigo.length; i++) {
    h = (Math.imul(h, 31) + codigo.charCodeAt(i)) >>> 0;
  }
  return h % 8;
}

export function corCapa(codigo: string): string {
  return PALETA[indiceCapa(codigo)];
}

export function classeCapa(codigo: string): string {
  return `capa-idx-${indiceCapa(codigo)}`;
}

export type CoresTextoCapa = { titulo: string; autor: string };

export function coresTextoCapa(fundo: string): CoresTextoCapa {
  const f = fundo.toUpperCase();
  if (f === "#EAA526") {
    return { titulo: "var(--marinho)", autor: "var(--marinho)" };
  }
  if (f === "#D35013" || f === "#B8460F") {
    return { titulo: "var(--creme)", autor: "var(--creme)" };
  }
  return { titulo: "var(--creme)", autor: "var(--pessego)" };
}
