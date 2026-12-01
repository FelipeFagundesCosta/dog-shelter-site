import {
  deveAutomatizar,
  INTERVALO_DESTAQUE_MS,
  INTERVALO_FAIXA_MS,
  indicePagina,
  porPagina,
} from "../lib/carrossel";

const MQ_768 = window.matchMedia("(min-width: 768px)");
const MQ_1200 = window.matchMedia("(min-width: 1200px)");

function criarFolha(cols: number): HTMLDivElement {
  const folha = document.createElement("div");
  folha.className = "carrossel-folha";
  folha.setAttribute("data-cols", String(cols));
  return folha;
}

function desagrupar(trilho: HTMLElement): HTMLElement[] {
  const itens: HTMLElement[] = [];
  for (const filho of Array.from(trilho.children)) {
    if (filho.classList.contains("carrossel-folha")) {
      const dentro = Array.from(
        filho.querySelectorAll<HTMLElement>("[data-carrossel-item]"),
      );
      for (const item of dentro) {
        trilho.appendChild(item);
        itens.push(item);
      }
      filho.remove();
    } else if (
      filho instanceof HTMLElement &&
      filho.hasAttribute("data-carrossel-item")
    ) {
      itens.push(filho);
    }
  }
  trilho.classList.remove("carrossel-agrupado");
  return itens;
}

function agrupar(trilho: HTMLElement): HTMLElement[] {
  let itens = desagrupar(trilho);
  if (itens.length === 0) {
    itens = Array.from(
      trilho.querySelectorAll<HTMLElement>("[data-carrossel-item]"),
    );
  }
  for (const item of itens) {
    item.remove();
  }

  const porPag = porPagina(window.innerWidth);
  const folhas: HTMLElement[] = [];
  for (let i = 0; i < itens.length; i += porPag) {
    const grupo = itens.slice(i, i + porPag);
    const folha = criarFolha(grupo.length);
    for (const item of grupo) {
      folha.appendChild(item);
    }
    trilho.appendChild(folha);
    folhas.push(folha);
  }
  if (folhas.length > 0) {
    trilho.classList.add("carrossel-agrupado");
  }
  return folhas;
}

function initCarrossel(secao: HTMLElement): void {
  const trilhoRef = secao.querySelector<HTMLElement>("[data-carrossel-trilho]");
  if (!trilhoRef) {
    return;
  }
  const trilho = trilhoRef;

  const modo = secao.dataset.modo ?? "faixa";
  const estado = {
    paginas: [] as HTMLElement[],
    pontosFaixa: [] as HTMLButtonElement[],
    indiceAtivo: 0,
  };

  const pontosContainer = secao.querySelector<HTMLElement>(
    "[data-carrossel-pontos]",
  );
  const pontosPagina =
    modo === "pagina"
      ? Array.from(
          secao.querySelectorAll<HTMLButtonElement>("[data-carrossel-ponto]"),
        )
      : [];

  function limparPontosScript(): void {
    for (const p of estado.pontosFaixa) {
      p.remove();
    }
    estado.pontosFaixa = [];
  }

  function recriarPontosFaixa(): void {
    if (modo !== "faixa" || !pontosContainer) {
      return;
    }
    limparPontosScript();
    const total = estado.paginas.length;
    if (total < 2) {
      return;
    }
    for (let n = 0; n < total; n++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "carrossel-ponto";
      btn.setAttribute("data-carrossel-ponto", String(n));
      btn.setAttribute("aria-label", `Página ${n + 1} de ${total}`);
      const disco = document.createElement("span");
      disco.className = "carrossel-ponto-disco";
      disco.setAttribute("aria-hidden", "true");
      btn.appendChild(disco);
      pontosContainer.appendChild(btn);
      estado.pontosFaixa.push(btn);
      btn.addEventListener("click", () => {
        irPara(n, false);
      });
    }
  }

  function definirPaginas(): void {
    if (modo === "faixa") {
      estado.paginas = agrupar(trilho);
    } else {
      estado.paginas = Array.from(
        trilho.querySelectorAll<HTMLElement>("[data-carrossel-item]"),
      );
    }
  }

  definirPaginas();

  if (modo === "faixa") {
    const reagrupar = (): void => {
      definirPaginas();
      recriarPontosFaixa();
      marcarPontoAtivo(estado.indiceAtivo);
      reavaliarPausa();
    };
    MQ_768.addEventListener("change", reagrupar);
    MQ_1200.addEventListener("change", reagrupar);
  }

  if (estado.paginas.length < 2) {
    return;
  }

  secao.classList.add("carrossel-ativo");

  if (modo === "faixa") {
    recriarPontosFaixa();
  }

  let intervalo = Number(secao.dataset.intervalo);
  if (!Number.isFinite(intervalo) || intervalo < 1) {
    intervalo = modo === "pagina" ? INTERVALO_DESTAQUE_MS : INTERVALO_FAIXA_MS;
  }

  const mqReduz = window.matchMedia("(prefers-reduced-motion: reduce)");
  let ponteiroAbaixado = false;
  let timer: ReturnType<typeof setInterval> | null = null;

  function todosPontos(): HTMLButtonElement[] {
    return modo === "pagina" ? pontosPagina : estado.pontosFaixa;
  }

  function regiaoSegura(): boolean {
    return (
      ponteiroAbaixado ||
      secao.matches(":hover") ||
      secao.matches(":focus-within")
    );
  }

  function optsAuto() {
    return {
      itens: estado.paginas.length,
      transborda: estado.paginas.length > 1,
      reduzMovimento: mqReduz.matches,
      pausaUsuario: regiaoSegura(),
    };
  }

  function scrollBehavior(voltaAoPrimeiro: boolean): ScrollBehavior {
    if (mqReduz.matches || voltaAoPrimeiro) {
      return "auto";
    }
    return "smooth";
  }

  function leftPagina(indice: number): number {
    const alvo = estado.paginas[indice];
    if (!alvo) {
      return 0;
    }
    if (trilho.classList.contains("carrossel-agrupado")) {
      return indice * trilho.clientWidth;
    }
    return alvo.offsetLeft;
  }

  function irPara(indice: number, voltaAoPrimeiro = false): void {
    if (!estado.paginas[indice]) {
      return;
    }
    marcarPontoAtivo(indice);
    const behavior = scrollBehavior(voltaAoPrimeiro);
    trilho.scrollTo({ left: leftPagina(indice), behavior });
  }

  function marcarPontoAtivo(indice: number): void {
    const limitado = Math.min(Math.max(0, indice), estado.paginas.length - 1);
    estado.indiceAtivo = limitado;
    for (const [i, p] of todosPontos().entries()) {
      p.setAttribute("aria-current", i === limitado ? "true" : "false");
    }
  }

  function sincronizarPonto(): void {
    const idx = indicePagina(trilho.scrollLeft, trilho.clientWidth);
    marcarPontoAtivo(Math.min(idx, estado.paginas.length - 1));
  }

  function limparTimer(): void {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }

  function passo(): void {
    const next = (estado.indiceAtivo + 1) % estado.paginas.length;
    const volta = estado.indiceAtivo === estado.paginas.length - 1;
    irPara(next, volta);
  }

  function armarTimer(): void {
    limparTimer();
    if (!deveAutomatizar(optsAuto())) {
      return;
    }
    timer = setInterval(passo, intervalo);
  }

  function reavaliarPausa(): void {
    if (regiaoSegura()) {
      limparTimer();
    } else {
      armarTimer();
    }
  }

  marcarPontoAtivo(0);

  for (const [i, p] of pontosPagina.entries()) {
    p.addEventListener("click", () => {
      irPara(i, false);
    });
  }

  if ("onscrollend" in HTMLElement.prototype) {
    trilho.addEventListener("scrollend", sincronizarPonto);
  } else {
    trilho.addEventListener("scroll", sincronizarPonto);
  }

  trilho.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowRight") {
      ev.preventDefault();
      const next = Math.min(estado.indiceAtivo + 1, estado.paginas.length - 1);
      irPara(next, false);
    } else if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      const prev = Math.max(estado.indiceAtivo - 1, 0);
      irPara(prev, false);
    }
  });

  secao.addEventListener("mouseenter", limparTimer);
  secao.addEventListener("mouseleave", reavaliarPausa);
  secao.addEventListener("focusin", limparTimer);
  secao.addEventListener("focusout", (ev) => {
    const alvo = ev.relatedTarget;
    if (alvo instanceof Node && secao.contains(alvo)) {
      return;
    }
    reavaliarPausa();
  });

  secao.addEventListener("pointerdown", () => {
    ponteiroAbaixado = true;
    limparTimer();
  });

  const soltarPonteiro = (): void => {
    if (!ponteiroAbaixado) {
      return;
    }
    ponteiroAbaixado = false;
    reavaliarPausa();
  };
  secao.addEventListener("pointerup", soltarPonteiro);
  secao.addEventListener("pointercancel", soltarPonteiro);
  window.addEventListener("pointerup", soltarPonteiro);
  window.addEventListener("pointercancel", soltarPonteiro);

  mqReduz.addEventListener("change", () => {
    if (mqReduz.matches) {
      limparTimer();
    } else {
      reavaliarPausa();
    }
  });

  armarTimer();
}

function tentarIniciar(secao: HTMLElement): void {
  if (secao.dataset.carrosselPronto === "1") {
    return;
  }
  const trilho = secao.querySelector<HTMLElement>("[data-carrossel-trilho]");
  if (!trilho) {
    return;
  }
  secao.dataset.carrosselPronto = "1";
  initCarrossel(secao);
}

function iniciar(): void {
  const secoes = document.querySelectorAll<HTMLElement>("[data-carrossel]");
  const iniciarPendentes = (): void => {
    for (const secao of secoes) {
      if (secao.dataset.carrosselPronto === "1") {
        continue;
      }
      tentarIniciar(secao);
    }
  };
  iniciarPendentes();
  window.addEventListener("load", iniciarPendentes, { once: true });
  window.addEventListener("resize", iniciarPendentes);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciar);
} else {
  iniciar();
}
