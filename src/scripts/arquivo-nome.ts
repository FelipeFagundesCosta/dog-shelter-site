function arquivoNomeIniciar() {
  document.querySelectorAll('input[type="file"].campo').forEach((input) => {
    input.addEventListener("change", () => {
      const pai = input.parentElement;
      const nome = pai?.querySelector(".arquivo-nome");
      if (!nome) return;
      const arquivos = (input as HTMLInputElement).files;
      nome.textContent =
        arquivos && arquivos.length > 0 ? arquivos[0]!.name : "";
    });
  });
}

arquivoNomeIniciar();
