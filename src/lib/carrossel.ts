export const INTERVALO_FAIXA_MS = 7500;
export const INTERVALO_DESTAQUE_MS = 9000;
export const INTERVALO_MS = INTERVALO_FAIXA_MS;

export function porPagina(largura: number): number {
  if (largura < 768) {
    return 1;
  }
  if (largura < 1200) {
    return 2;
  }
  return 3;
}

export function vagasEstante(largura: number): number {
  if (largura < 768) {
    return 1;
  }
  if (largura < 1024) {
    return 2;
  }
  return 3;
}

export function vagasCaes(largura: number): number {
  return porPagina(largura);
}

export function deveGirar(total: number, vagas: number): boolean {
  return vagas > 0 && total > vagas;
}

export function indiceModulo(indice: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((indice % total) + total) % total;
}

/** Delta com sinal. Empate de distância fica positivo (para a frente). */
export function arcoCurto(
  atual: number,
  destino: number,
  total: number,
): number {
  if (total <= 0) {
    return 0;
  }
  const direto = indiceModulo(destino - atual, total);
  if (direto === 0) {
    return 0;
  }
  const inverso = direto - total;
  if (Math.abs(inverso) < direto) {
    return inverso;
  }
  return direto;
}

export function passoPx(
  larguraTrilho: number,
  vagas: number,
  gap: number,
): number {
  if (larguraTrilho <= 0) {
    return 0;
  }
  if (vagas <= 1) {
    return gap > 0 ? larguraTrilho + gap : larguraTrilho;
  }
  const card = (larguraTrilho - gap * (vagas - 1)) / vagas;
  return card + gap;
}

/** Offset de repouso com `vagas` clones já prependidos. Negativo: Próximo diminui. */
export function deslocamentoRepouso(
  indice: number,
  vagas: number,
  passo: number,
): number {
  return -((vagas + indice) * passo);
}

export function ordenarCaesHome<
  T extends { disponivel_para_adocao: number; ordem: number; nome: string },
>(lista: T[]): T[] {
  return [...lista].sort((a, b) => {
    if (a.disponivel_para_adocao !== b.disponivel_para_adocao) {
      return b.disponivel_para_adocao - a.disponivel_para_adocao;
    }
    if (a.ordem !== b.ordem) {
      return a.ordem - b.ordem;
    }
    return a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" });
  });
}

export function trechoHistoria(historia: string): string {
  if (historia.length <= 180) {
    return historia;
  }
  const cortado = historia.slice(0, 180);
  const ultimoEspaco = cortado.lastIndexOf(" ");
  if (ultimoEspaco === -1) {
    return cortado;
  }
  return `${cortado.slice(0, ultimoEspaco)}…`;
}

export function rotuloVerAdocao(n: number): string {
  if (n === 1) {
    return "Ver a adoção";
  }
  return `Ver os ${n} para adoção`;
}

export type AutomatizarOpts = {
  itens: number;
  transborda: boolean;
  reduzMovimento: boolean;
  pausaUsuario: boolean;
};

export function deveAutomatizar(opts: AutomatizarOpts): boolean {
  return (
    opts.itens > 1 &&
    opts.transborda &&
    !opts.reduzMovimento &&
    !opts.pausaUsuario
  );
}
