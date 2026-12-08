import { proximoCompacto } from "./cabecalho-estado";

document.documentElement.classList.add("js");

const mqDesktop = window.matchMedia("(min-width: 1024px)");
const cabecalho = document.querySelector<HTMLElement>(".site-cabecalho");
const botaoDoar = document.querySelector<HTMLButtonElement>("#botao-doar");
const painelDoar = document.querySelector<HTMLElement>("#painel-doar");

if (cabecalho && botaoDoar && painelDoar) {
  const siteCabecalho = cabecalho;
  const btnDoar = botaoDoar;
  const panelDoar = painelDoar;
  let compacto = false;

  function syncBotaoVisivel(): void {
    const mostrar = mqDesktop.matches && compacto;
    btnDoar.hidden = !mostrar;
    if (mostrar) {
      btnDoar.setAttribute("aria-controls", "painel-doar");
      btnDoar.setAttribute("aria-haspopup", "true");
      btnDoar.setAttribute("aria-expanded", painelAberto() ? "true" : "false");
    } else {
      btnDoar.removeAttribute("aria-controls");
      btnDoar.removeAttribute("aria-haspopup");
      btnDoar.removeAttribute("aria-expanded");
    }
  }

  function fecharPainel(): void {
    panelDoar.hidden = true;
    if (!btnDoar.hidden) {
      btnDoar.setAttribute("aria-expanded", "false");
    }
  }

  function painelAberto(): boolean {
    return !panelDoar.hidden;
  }

  function abrirPainel(): void {
    panelDoar.hidden = false;
    btnDoar.setAttribute("aria-expanded", "true");
  }

  function aplicarCompacto(valor: boolean): void {
    compacto = valor;
    siteCabecalho.classList.toggle("compacto", compacto);
    if (!compacto) fecharPainel();
    syncBotaoVisivel();
  }

  function alternarPainel(): void {
    if (painelAberto()) fecharPainel();
    else abrirPainel();
  }

  function sincronizarCompacto(): void {
    if (!mqDesktop.matches) {
      aplicarCompacto(false);
      return;
    }
    const proximo = proximoCompacto(compacto, window.scrollY);
    if (proximo !== compacto) {
      aplicarCompacto(proximo);
    }
  }

  if (mqDesktop.matches && window.scrollY >= 80) {
    aplicarCompacto(true);
  } else {
    syncBotaoVisivel();
  }

  window.addEventListener("scroll", sincronizarCompacto, { passive: true });

  btnDoar.addEventListener("click", () => {
    alternarPainel();
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && painelAberto()) {
      fecharPainel();
      btnDoar.focus();
    }
  });

  document.addEventListener(
    "pointerdown",
    (ev) => {
      if (!painelAberto()) return;
      const alvo = ev.target;
      if (!(alvo instanceof Node)) return;
      if (btnDoar.contains(alvo) || panelDoar.contains(alvo)) return;
      fecharPainel();
    },
    true,
  );

  panelDoar.addEventListener("focusout", (ev) => {
    if (!painelAberto()) return;
    const related = ev.relatedTarget;
    if (related instanceof Node) {
      if (panelDoar.contains(related) || btnDoar.contains(related)) return;
    }
    fecharPainel();
  });

  panelDoar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      fecharPainel();
    });
  });

  mqDesktop.addEventListener("change", () => {
    if (!mqDesktop.matches) {
      aplicarCompacto(false);
    } else {
      sincronizarCompacto();
    }
  });
}
