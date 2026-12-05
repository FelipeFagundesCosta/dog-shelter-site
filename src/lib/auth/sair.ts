export function destinoSaida(ambiente: string): string {
  if (ambiente === "producao") return "/cdn-cgi/access/logout";
  return "/";
}
