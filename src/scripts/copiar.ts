function copiarIniciar() {
  const btn = document.getElementById("copiar-chave");
  const campo = document.getElementById(
    "payload-pix",
  ) as HTMLInputElement | null;
  const rotulo = btn?.querySelector(".copiar-rotulo");
  const anuncio = document.getElementById("copiar-anuncio");
  if (!btn || !campo || !rotulo) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(campo.value);
      btn.classList.add("copiado");
      rotulo.textContent = "Copiado!";
      if (anuncio) anuncio.textContent = "Copiado!";
    } catch {
      campo.select();
    }
  });
}

copiarIniciar();
