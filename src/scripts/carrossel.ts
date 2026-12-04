import {
  arcoCurto,
  deslocamentoRepouso,
  deveAutomatizar,
  deveGirar,
  indiceModulo,
  INTERVALO_DESTAQUE_MS,
  INTERVALO_FAIXA_MS,
  passoPx,
  vagasCaes,
  vagasEstante,
} from "../lib/carrossel";

const MQ_ESTANTE_768 = window.matchMedia("(min-width: 768px)");
const MQ_ESTANTE_1024 = window.matchMedia("(min-width: 1024px)");
const MQ_CAES_768 = window.matchMedia("(min-width: 768px)");
const MQ_CAES_1200 = window.matchMedia("(min-width: 1200px)");
const MQ_SETAS_LADO = window.matchMedia("(min-width: 768px)");

function vagasDaSecao(secao: HTMLElement): number {
  const tipo = secao.dataset.vagas ?? "caes";
  if (tipo === "um") {
    return 1;
  }
  if (tipo === "estante") {
    return vagasEstante(window.innerWidth);
  }
  return vagasCaes(window.innerWidth);
}

function rotulosDaSecao(secao: HTMLElement): string[] {
  const bruto = secao.dataset.rotulos;
  if (!bruto) {
    return [];
  }
  try {
    const parsed: unknown = JSON.parse(bruto);
    if (Array.isArray(parsed) && parsed.every((x) => typeof x === "string")) {
      return parsed;
    }
  } catch {
    /* ignorar */
  }
  return [];
}

function itensReais(trilho: HTMLElement): HTMLElement[] {
  return Array.from(
    trilho.querySelectorAll<HTMLElement>("[data-carrossel-item]"),
  ).filter((el) => !el.closest("[data-clone='1']"));
}

function removerClones(trilho: HTMLElement): void {
  for (const clone of Array.from(trilho.querySelectorAll("[data-clone='1']"))) {
    clone.remove();
  }
}

function marcarClone(el: HTMLElement): void {
  el.setAttribute("data-clone", "1");
  el.setAttribute("aria-hidden", "true");
  el.inert = true;
  el.removeAttribute("id");
  for (const desc of el.querySelectorAll("[id]")) {
    desc.removeAttribute("id");
  }
}

function inserirClones(
  trilho: HTMLElement,
  itens: HTMLElement[],
  vagas: number,
): void {
  const inicio = itens.slice(-vagas);
  for (const item of [...inicio].reverse()) {
    const c = item.cloneNode(true) as HTMLElement;
    marcarClone(c);
    trilho.insertBefore(c, trilho.firstChild);
  }
  const fim = itens.slice(0, vagas);
  for (const item of fim) {
    const c = item.cloneNode(true) as HTMLElement;
    marcarClone(c);
    trilho.appendChild(c);
  }
}

function envPalco(palco: HTMLElement): HTMLElement {
  const pai = palco.parentElement;
  if (pai?.classList.contains("carrossel-palco-env")) {
    return pai;
  }
  return palco;
}

function removerSetas(secao: HTMLElement): void {
  for (const btn of Array.from(
    secao.querySelectorAll(
      "[data-carrossel-anterior], [data-carrossel-proximo]",
    ),
  )) {
    btn.remove();
  }
}

function criarSeta(
  palco: HTMLElement,
  anterior: boolean,
  ir: (delta: number) => void,
): HTMLButtonElement {
  const secao = palco.closest<HTMLElement>("[data-carrossel]");
  const existente = secao?.querySelector<HTMLButtonElement>(
    anterior ? "[data-carrossel-anterior]" : "[data-carrossel-proximo]",
  );
  if (existente) {
    return existente;
  }
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = anterior
    ? "carrossel-seta carrossel-seta-anterior"
    : "carrossel-seta carrossel-seta-proximo";
  if (anterior) {
    btn.setAttribute("data-carrossel-anterior", "");
  } else {
    btn.setAttribute("data-carrossel-proximo", "");
  }
  const label = anterior ? "Anterior" : "Próximo";
  btn.setAttribute("aria-label", label);
  const chevron = document.createElement("span");
  chevron.className = "carrossel-chevron";
  chevron.setAttribute("aria-hidden", "true");
  btn.appendChild(chevron);
  btn.addEventListener("click", () => {
    ir(anterior ? -1 : 1);
  });
  const env = envPalco(palco);
  if (anterior) {
    env.insertBefore(btn, palco);
  } else {
    env.appendChild(btn);
  }
  return btn;
}

function layoutSetas(
  secao: HTMLElement,
  palco: HTMLElement,
  _trilho: HTMLElement,
  controles: HTMLElement | null,
  pontosContainer: HTMLElement | null,
  gira: boolean,
): void {
  const anterior = secao.querySelector<HTMLButtonElement>(
    "[data-carrossel-anterior]",
  );
  const proximo = secao.querySelector<HTMLButtonElement>(
    "[data-carrossel-proximo]",
  );
  if (!gira || !anterior || !proximo) {
    if (controles) {
      controles.hidden = true;
    }
    return;
  }
  const env = envPalco(palco);
  if (!controles || !pontosContainer) {
    env.insertBefore(anterior, palco);
    env.appendChild(proximo);
    return;
  }
  controles.hidden = false;
  if (MQ_SETAS_LADO.matches) {
    env.insertBefore(anterior, palco);
    env.appendChild(proximo);
  } else {
    controles.insertBefore(anterior, pontosContainer);
    controles.appendChild(proximo);
  }
}

function nomeItem(
  item: HTMLElement,
  rotulos: string[],
  indice: number,
  modoPagina: boolean,
): string {
  if (rotulos[indice]) {
    return rotulos[indice];
  }
  const titulo = item.querySelector(".titulo-livro, h3");
  if (titulo?.textContent) {
    return titulo.textContent.trim();
  }
  return modoPagina ? "item" : "item";
}

function initCarrossel(secao: HTMLElement): void {
  const palco = secao.querySelector<HTMLElement>(".carrossel-palco");
  const trilhoRef = secao.querySelector<HTMLElement>("[data-carrossel-trilho]");
  if (!palco || !trilhoRef) {
    return;
  }
  const palcoEl = palco;
  const trilho = trilhoRef;
  const controles = secao.querySelector<HTMLElement>(
    "[data-carrossel-controles]",
  );
  const pontosContainer = secao.querySelector<HTMLElement>(
    "[data-carrossel-pontos]",
  );
  const modo = secao.dataset.modo ?? "faixa";
  const modoPagina = modo === "pagina";
  const gap = modoPagina ? 0 : 16;
  const rotulos = rotulosDaSecao(secao);
  const rotuloPontos = pontosContainer?.dataset.rotuloPontos ?? "Posições";

  let intervalo = Number(secao.dataset.intervalo);
  if (!Number.isFinite(intervalo) || intervalo < 1) {
    intervalo = modoPagina ? INTERVALO_DESTAQUE_MS : INTERVALO_FAIXA_MS;
  }

  const mqReduz = window.matchMedia("(prefers-reduced-motion: reduce)");
  let ponteiroAbaixado = false;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let indice = 0;
  let vagas = 0;
  let passo = 0;
  let pontos: HTMLButtonElement[] = [];
  let N = 0;
  let bloquearClique = false;

  function limparPontos(): void {
    for (const p of pontos) {
      p.remove();
    }
    pontos = [];
    if (pontosContainer) {
      pontosContainer.hidden = true;
      pontosContainer.removeAttribute("aria-label");
    }
  }

  function limparTimer(): void {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function regiaoSegura(): boolean {
    return (
      ponteiroAbaixado ||
      secao.matches(":hover") ||
      secao.matches(":focus-within")
    );
  }

  function marcarPontoAtivo(): void {
    for (const [i, p] of pontos.entries()) {
      if (i === indice) {
        p.setAttribute("aria-current", "true");
      } else {
        p.removeAttribute("aria-current");
      }
    }
  }

  function itensNoTrilho(): HTMLElement[] {
    return [
      ...trilho.querySelectorAll<HTMLElement>(":scope > [data-carrossel-item]"),
    ];
  }

  function offsetRepousoIndice(idx: number): number {
    const todos = itensNoTrilho();
    const el = todos[vagas + idx];
    if (el) {
      return -el.offsetLeft;
    }
    return deslocamentoRepouso(idx, vagas, passo);
  }

  function folgaEsquerdaPalco(): number {
    const cs = getComputedStyle(palcoEl);
    return parseFloat(cs.paddingLeft) || 0;
  }

  function alinharItemAoPalco(idx: number): number {
    const todos = itensNoTrilho();
    const alvo = todos[vagas + idx];
    if (!alvo) {
      return offsetRepousoIndice(idx);
    }
    const palL = palcoEl.getBoundingClientRect().left + folgaEsquerdaPalco();
    const itemL = alvo.getBoundingClientRect().left;
    const cur = new DOMMatrix(getComputedStyle(trilho).transform).m41;
    return cur + (palL - itemL);
  }

  function escreverRepouso(idx: number, animar: boolean): void {
    const px = Math.round(alinharItemAoPalco(idx));
    trilho.classList.remove("carrossel-animando");
    trilho.dataset.fase = "assentado";
    trilho.style.setProperty("--deslocamento", `${px}px`);
    if (animar) {
      void trilho.offsetWidth;
    }
  }

  function passoAtual(): number {
    const w = palcoEl.clientWidth;
    if (w <= 0) {
      return 0;
    }
    const todos = itensNoTrilho();
    if (todos.length >= 2) {
      const delta = todos[1].offsetLeft - todos[0].offsetLeft;
      if (delta > 0) {
        return delta;
      }
    }
    return passoPx(w, vagas, gap);
  }

  function recomputar(manterIndice = true): void {
    removerClones(trilho);
    removerSetas(secao);
    limparPontos();
    limparTimer();

    const itens = itensReais(trilho);
    N = itens.length;
    vagas = vagasDaSecao(secao);
    passo = passoAtual();
    if (deveGirar(N, vagas) && palcoEl.clientWidth < 1) {
      requestAnimationFrame(() => {
        recomputar(manterIndice);
      });
      return;
    }

    if (!deveGirar(N, vagas)) {
      secao.classList.remove("carrossel-ativo");
      trilho.style.setProperty("--deslocamento", "0px");
      trilho.dataset.fase = "assentado";
      if (controles) {
        controles.hidden = true;
      }
      return;
    }

    secao.classList.add("carrossel-ativo");
    inserirClones(trilho, itens, vagas);
    if (manterIndice) {
      indice = indiceModulo(indice, N);
    } else {
      indice = 0;
    }
    passo = passoAtual();

    escreverRepouso(indice, true);

    criarSeta(palcoEl, true, ir);
    criarSeta(palcoEl, false, ir);
    layoutSetas(secao, palcoEl, trilho, controles, pontosContainer, true);

    if (pontosContainer) {
      limparPontos();
      pontosContainer.hidden = false;
      pontosContainer.setAttribute("aria-label", rotuloPontos);
      for (let n = 0; n < N; n++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "carrossel-ponto";
        btn.setAttribute("data-carrossel-ponto", String(n));
        const nome = nomeItem(itens[n], rotulos, n, modoPagina);
        const prefixo = modoPagina
          ? `Mostrar ${nome}`
          : `Mostrar a partir de ${nome}`;
        btn.setAttribute("aria-label", prefixo);
        const disco = document.createElement("span");
        disco.className = "carrossel-ponto-disco";
        disco.setAttribute("aria-hidden", "true");
        btn.appendChild(disco);
        pontosContainer.appendChild(btn);
        pontos.push(btn);
        btn.addEventListener("click", () => {
          ir(arcoCurto(indice, n, N));
        });
      }
    }

    marcarPontoAtivo();
    reavaliarPausa();
  }

  function ir(delta: number): void {
    if (!deveGirar(N, vagas) || delta === 0) {
      return;
    }
    limparTimer();

    if (trilho.dataset.fase === "animando") {
      trilho.classList.remove("carrossel-animando");
      escreverRepouso(indice, true);
    }

    const destino = indiceModulo(indice + delta, N);
    const t = getComputedStyle(trilho).transform;
    const repousoAtual = t === "none" || !t ? 0 : new DOMMatrix(t).m41;
    const offsetAnimado = repousoAtual - delta * passo;

    indice = destino;
    marcarPontoAtivo();

    if (mqReduz.matches) {
      escreverRepouso(indice, false);
      reavaliarPausa();
      return;
    }

    trilho.dataset.fase = "animando";
    trilho.classList.add("carrossel-animando");
    void trilho.offsetWidth;
    trilho.style.setProperty(
      "--deslocamento",
      `${Math.round(offsetAnimado)}px`,
    );
    reavaliarPausa();
  }

  function onTransitionEnd(ev: TransitionEvent): void {
    if (ev.target !== trilho || ev.propertyName !== "transform") {
      return;
    }
    trilho.classList.remove("carrossel-animando");
    escreverRepouso(indice, true);
    reavaliarPausa();
  }

  function optsAuto() {
    return {
      itens: N,
      transborda: deveGirar(N, vagas),
      reduzMovimento: mqReduz.matches,
      pausaUsuario: regiaoSegura(),
    };
  }

  function passoAuto(): void {
    ir(1);
    armarTimer();
  }

  function armarTimer(): void {
    limparTimer();
    if (!deveAutomatizar(optsAuto())) {
      return;
    }
    timer = setTimeout(passoAuto, intervalo);
  }

  function reavaliarPausa(): void {
    if (regiaoSegura()) {
      limparTimer();
    } else {
      armarTimer();
    }
  }

  trilho.addEventListener("transitionend", onTransitionEnd);

  trilho.addEventListener("keydown", (ev) => {
    if (ev.target !== trilho) {
      return;
    }
    if (ev.key === "ArrowRight") {
      ev.preventDefault();
      ir(1);
    } else if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      ir(-1);
    }
  });

  let ponteiroX = 0;
  let ponteiroY = 0;
  let ponteiroAtivo = false;

  trilho.addEventListener("pointerdown", (ev) => {
    if (ev.button !== 0) {
      return;
    }
    ponteiroAtivo = true;
    ponteiroX = ev.clientX;
    ponteiroY = ev.clientY;
    bloquearClique = false;
  });

  trilho.addEventListener("pointermove", (ev) => {
    if (!ponteiroAtivo) {
      return;
    }
    const dx = ev.clientX - ponteiroX;
    const dy = ev.clientY - ponteiroY;
    if (Math.abs(dx) >= 10 && Math.abs(dx) > Math.abs(dy)) {
      bloquearClique = true;
    }
  });

  const finalizarArraste = (ev: PointerEvent): void => {
    if (!ponteiroAtivo) {
      return;
    }
    ponteiroAtivo = false;
    const dx = ev.clientX - ponteiroX;
    const dy = ev.clientY - ponteiroY;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      ir(dx < 0 ? 1 : -1);
      bloquearClique = true;
    }
  };

  trilho.addEventListener("pointerup", finalizarArraste);
  trilho.addEventListener("pointercancel", finalizarArraste);

  trilho.addEventListener(
    "click",
    (ev) => {
      if (bloquearClique) {
        ev.preventDefault();
        ev.stopPropagation();
        bloquearClique = false;
      }
    },
    true,
  );

  secao.addEventListener("mouseenter", () => {
    limparTimer();
  });
  secao.addEventListener("mouseleave", reavaliarPausa);
  secao.addEventListener("focusin", () => {
    limparTimer();
  });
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
      trilho.classList.remove("carrossel-animando");
    } else {
      reavaliarPausa();
    }
  });

  const onResize = (): void => {
    recomputar(true);
  };
  MQ_ESTANTE_768.addEventListener("change", onResize);
  MQ_ESTANTE_1024.addEventListener("change", onResize);
  MQ_CAES_768.addEventListener("change", onResize);
  MQ_CAES_1200.addEventListener("change", onResize);
  MQ_SETAS_LADO.addEventListener("change", () => {
    layoutSetas(
      secao,
      palcoEl,
      trilho,
      controles,
      pontosContainer,
      deveGirar(N, vagas),
    );
  });

  let resizeAgendado = false;
  const ro = new ResizeObserver(() => {
    if (resizeAgendado) {
      return;
    }
    resizeAgendado = true;
    requestAnimationFrame(() => {
      resizeAgendado = false;
      recomputar(true);
    });
  });
  ro.observe(trilho);

  recomputar(false);
  window.addEventListener(
    "load",
    () => {
      recomputar(true);
    },
    { once: true },
  );
  if (document.fonts?.ready) {
    void document.fonts.ready.then(() => {
      recomputar(true);
    });
  }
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
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciar);
} else {
  iniciar();
}
