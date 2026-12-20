export function urlInstagram(valor: string | null | undefined): string | null {
  if (valor == null) return null;
  const limpo = valor.trim();
  if (!limpo) return null;
  if (
    limpo.startsWith("https://instagram.com/") ||
    limpo.startsWith("http://instagram.com/")
  ) {
    return limpo.replace(/^http:/, "https:");
  }
  if (
    limpo.startsWith("https://www.instagram.com/") ||
    limpo.startsWith("http://www.instagram.com/")
  ) {
    return limpo
      .replace(/^http:/, "https:")
      .replace("www.instagram.com", "instagram.com");
  }
  const usuario = limpo.startsWith("@") ? limpo.slice(1) : limpo;
  if (!usuario) return null;
  return `https://instagram.com/${usuario}`;
}
