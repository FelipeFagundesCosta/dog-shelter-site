function esc(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function respostaProibida(voltar: string): Response {
  const href = esc(voltar);
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Não deu para confirmar — Painel Cão Quixote</title>
<link rel="stylesheet" href="/admin-proibido.css">
</head>
<body class="admin-corpo">
<header class="admin-topo-marinho">
<p class="painel-titulo">Painel</p>
</header>
<main class="proibido-miolo">
<h1>Não deu para confirmar</h1>
<p>Não foi possível confirmar este envio. Volte à página e tente de novo.</p>
<p><a class="btn btn-prim" href="${href}">Voltar e tentar de novo</a></p>
</main>
</body>
</html>`;
  return new Response(html, {
    status: 403,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

export function hrefVoltarAdmin(pathname: string): string {
  if (pathname.startsWith("/admin") && pathname !== "/admin/sair") {
    return pathname;
  }
  return "/admin";
}
