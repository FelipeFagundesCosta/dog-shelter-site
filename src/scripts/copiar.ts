function iniciar() {
  const btn = document.getElementById("copiar-chave");
  const campo = document.getElementById("chave-pix") as HTMLInputElement | null;
  if (!btn || !campo) return;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(campo.value);
      btn.textContent = "Chave copiada";
    } catch {
      campo.select();
    }
  });
}

iniciar();
