export function destinoSaida(ambiente: string, origem?: string): string {
  if (ambiente === "producao") {
    // Logout do Access no domínio do app; returnTo leva de volta à home.
    // https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/
    if (!origem) return "/cdn-cgi/access/logout";
    const home = new URL("/", origem).href;
    return `/cdn-cgi/access/logout?returnTo=${encodeURIComponent(home)}`;
  }
  return "/";
}
