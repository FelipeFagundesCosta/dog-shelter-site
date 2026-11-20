export function mensagemReserva(
  titulo: string,
  autor: string,
  codigo: string,
): string {
  return `Olá! Quero reservar o livro "${titulo}", de ${autor}, código ${codigo}. Ele ainda está disponível?`;
}

export function urlReserva(
  whatsappE164: string,
  titulo: string,
  autor: string,
  codigo: string,
): string {
  const msg = mensagemReserva(titulo, autor, codigo);
  return `https://wa.me/${whatsappE164}?text=${encodeURIComponent(msg)}`;
}
