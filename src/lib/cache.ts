export function deveCachear(
  ambiente: string,
  metodo: string,
  status: number,
  caminho: string,
  temSetCookie: boolean,
): boolean {
  if (ambiente !== "producao") return false;
  if (metodo !== "GET") return false;
  if (status !== 200) return false;
  if (caminho.startsWith("/admin")) return false;
  if (temSetCookie) return false;
  return true;
}
