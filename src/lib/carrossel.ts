export const INTERVALO_FAIXA_MS = 5000;
export const INTERVALO_DESTAQUE_MS = 6000;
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

export function paginas(total: number, porPaginaValor: number): number {
  if (total === 0) {
    return 0;
  }
  return Math.ceil(total / porPaginaValor);
}

export function indicePagina(scrollLeft: number, clientWidth: number): number {
  if (clientWidth <= 0) {
    return 0;
  }
  return Math.max(0, Math.round(scrollLeft / clientWidth));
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
