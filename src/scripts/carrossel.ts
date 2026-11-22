import { deveAutomatizar, INTERVALO_MS } from "../lib/carrossel";

function initCarrossel(secao: HTMLElement): void {
  const trilho = secao.querySelector<HTMLElement>("[data-carrossel-trilho]");
  if (!trilho) {
    return;
  }
  const trilhoEl = trilho;

  const items = Array.from(
    trilho.querySelectorAll<HTMLElement>("[data-carrossel-item]"),
  );
  const btnAnt = secao.querySelector<HTMLButtonElement>(
    "[data-carrossel-anterior]",
  );
  const btnProx = secao.querySelector<HTMLButtonElement>(
    "[data-carrossel-proximo]",
  );
  const btnPausa = secao.querySelector<HTMLButtonElement>(
    "[data-carrossel-pausa]",
  );
  const pontos = Array.from(
    secao.querySelectorAll<HTMLButtonElement>("[data-carrossel-ponto]"),
  );

  const transbordaInicial = trilhoEl.scrollWidth > trilhoEl.clientWidth + 1;

  if (items.length < 2 || !transbordaInicial) {
    return;
  }

  btnAnt?.removeAttribute("hidden");
  btnProx?.removeAttribute("hidden");
  for (const p of pontos) {
    p.removeAttribute("hidden");
  }
  secao.classList.add("carrossel-ativo");

  let indiceAtivo = 0;
  let pausaUsuario = false;
  let timer: ReturnType<typeof setInterval> | null = null;
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

  function transborda(): boolean {
    return trilhoEl.scrollWidth > trilhoEl.clientWidth + 1;
  }

  function optsAuto() {
    return {
      itens: items.length,
      transborda: transborda(),
      reduzMovimento: mq.matches,
      pausaUsuario,
    };
  }

  function scrollBehavior(voltaAoPrimeiro: boolean): ScrollBehavior {
    if (mq.matches || voltaAoPrimeiro) {
      return "auto";
    }
    return "smooth";
  }

  function scrollPara(indice: number, voltaAoPrimeiro = false): void {
    const item = items[indice];
    if (!item) {
      return;
    }
    trilhoEl.scrollTo({
      left: item.offsetLeft,
      behavior: scrollBehavior(voltaAoPrimeiro),
    });
  }

  function marcarPontoAtivo(indice: number): void {
    indiceAtivo = indice;
    for (let i = 0; i < pontos.length; i++) {
      pontos[i]?.setAttribute("aria-current", i === indice ? "true" : "false");
    }
  }

  function sincronizarPonto(): void {
    const scrollLeft = trilhoEl.scrollLeft;
    let melhor = 0;
    let menorDist = Number.POSITIVE_INFINITY;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item) {
        continue;
      }
      const dist = Math.abs(item.offsetLeft - scrollLeft);
      if (dist < menorDist) {
        menorDist = dist;
        melhor = i;
      }
    }
    marcarPontoAtivo(melhor);
  }

  function limparTimer(): void {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }

  function passoProximo(automatico = false): void {
    const next = (indiceAtivo + 1) % items.length;
    const volta = indiceAtivo === items.length - 1;
    if (automatico) {
      const item = items[next];
      if (item) {
        trilhoEl.scrollTo({ left: item.offsetLeft, behavior: "auto" });
      }
      return;
    }
    scrollPara(next, volta);
  }

  function passoAnterior(): void {
    const prev = indiceAtivo === 0 ? items.length - 1 : indiceAtivo - 1;
    scrollPara(prev, false);
  }

  function armarTimer(): void {
    limparTimer();
    if (!deveAutomatizar(optsAuto())) {
      btnPausa?.setAttribute("hidden", "");
      return;
    }
    btnPausa?.removeAttribute("hidden");
    if (btnPausa && btnPausa.textContent !== "Pausar movimentação") {
      btnPausa.textContent = "Pausar movimentação";
    }
    timer = setInterval(() => {
      passoProximo(true);
    }, INTERVALO_MS);
  }

  marcarPontoAtivo(0);

  btnProx?.addEventListener("click", () => {
    passoProximo();
  });
  btnAnt?.addEventListener("click", () => {
    passoAnterior();
  });
  for (let i = 0; i < pontos.length; i++) {
    pontos[i]?.addEventListener("click", () => {
      scrollPara(i, false);
    });
  }

  if ("onscrollend" in HTMLElement.prototype) {
    trilhoEl.addEventListener("scrollend", sincronizarPonto);
  } else {
    trilhoEl.addEventListener("scroll", sincronizarPonto);
  }

  btnPausa?.addEventListener("click", () => {
    if (pausaUsuario) {
      pausaUsuario = false;
      if (btnPausa) {
        btnPausa.textContent = "Pausar movimentação";
      }
      armarTimer();
    } else {
      pausaUsuario = true;
      limparTimer();
      if (btnPausa) {
        btnPausa.textContent = "Continuar movimentação";
      }
    }
  });

  secao.addEventListener("mouseenter", limparTimer);
  secao.addEventListener("mouseleave", () => {
    armarTimer();
  });
  secao.addEventListener("focusin", limparTimer);
  secao.addEventListener("focusout", (ev) => {
    const alvo = ev.relatedTarget;
    if (alvo instanceof Node && secao.contains(alvo)) {
      return;
    }
    armarTimer();
  });
  secao.addEventListener("pointerdown", limparTimer);
  secao.addEventListener("pointerup", () => {
    armarTimer();
  });

  mq.addEventListener("change", () => {
    if (mq.matches) {
      limparTimer();
      btnPausa?.setAttribute("hidden", "");
    } else if (!pausaUsuario) {
      armarTimer();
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
  const itens = trilho.querySelectorAll("[data-carrossel-item]").length;
  if (itens < 2) {
    return;
  }
  const transborda = trilho.scrollWidth > trilho.clientWidth + 1;
  if (!transborda) {
    return;
  }
  secao.dataset.carrosselPronto = "1";
  initCarrossel(secao);
}

function agendar(secao: HTMLElement): void {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      tentarIniciar(secao);
    });
  });
}

function iniciar(): void {
  const secoes = document.querySelectorAll<HTMLElement>("[data-carrossel]");
  for (const secao of secoes) {
    agendar(secao);
  }
  window.addEventListener(
    "load",
    () => {
      for (const secao of secoes) {
        agendar(secao);
      }
    },
    { once: true },
  );
  window.addEventListener("resize", () => {
    for (const secao of secoes) {
      agendar(secao);
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciar);
} else {
  iniciar();
}
