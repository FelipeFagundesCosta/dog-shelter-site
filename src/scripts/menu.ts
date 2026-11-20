function fechar(nav: HTMLElement, botao: HTMLButtonElement) {
  nav.classList.remove("aberto");
  botao.setAttribute("aria-expanded", "false");
  botao.setAttribute("aria-label", "Abrir menu");
  const fechado = botao.querySelector('[data-menu="fechado"]');
  const aberto = botao.querySelector('[data-menu="aberto"]');
  fechado?.removeAttribute("hidden");
  aberto?.setAttribute("hidden", "");
}

function menuIniciar() {
  document.documentElement.classList.add("js");
  const botao = document.getElementById("botao-menu");
  const nav = document.getElementById("menu-principal");
  if (!botao || !nav || !(botao instanceof HTMLButtonElement)) return;

  botao.addEventListener("click", () => {
    const estaAberto = nav.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", estaAberto ? "true" : "false");
    botao.setAttribute("aria-label", estaAberto ? "Fechar menu" : "Abrir menu");
    const fechado = botao.querySelector('[data-menu="fechado"]');
    const aberto = botao.querySelector('[data-menu="aberto"]');
    if (estaAberto) {
      fechado?.setAttribute("hidden", "");
      aberto?.removeAttribute("hidden");
    } else {
      fechado?.removeAttribute("hidden");
      aberto?.setAttribute("hidden", "");
    }
  });

  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => fechar(nav, botao));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("aberto")) {
      fechar(nav, botao);
      botao.focus();
    }
  });
}

menuIniciar();
