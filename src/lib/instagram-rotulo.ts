export function rotuloInstagram(url: string): string {
  const trimmed = url.trim();
  let arroba = "";

  if (trimmed.startsWith("@")) {
    arroba = trimmed;
  } else if (trimmed.startsWith("http") || trimmed.includes("instagram.com")) {
    try {
      const parsed = new URL(
        trimmed.startsWith("http") ? trimmed : `https://${trimmed}`,
      );
      const segment = parsed.pathname.replace(/^\//, "").split("/")[0];
      if (segment) arroba = `@${segment}`;
    } catch {
      /* sem arroba legível */
    }
  } else if (trimmed && !trimmed.includes("://") && !trimmed.includes(" ")) {
    arroba = `@${trimmed}`;
  }

  if (arroba) {
    return `Instagram ${arroba} (abre em nova aba)`;
  }
  return "Instagram (abre em nova aba)";
}
