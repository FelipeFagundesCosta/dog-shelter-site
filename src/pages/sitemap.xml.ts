import type { APIRoute } from "astro";

const estaticas = [
  "/",
  "/contato",
  "/doar-livros",
  "/doar",
  "/catalogo",
  "/animais",
  "/adocao",
  "/transparencia",
  "/privacidade",
];

export const GET: APIRoute = async ({ locals, site }) => {
  const db = locals.runtime.env.DB;
  const origin = (site?.href ?? "http://127.0.0.1:4321").replace(/\/$/, "");

  const livros = await db
    .prepare(
      "SELECT codigo FROM livros WHERE publicado = 1 AND status = 'disponivel'",
    )
    .all<{ codigo: string }>();
  const animais = await db
    .prepare("SELECT slug FROM animais WHERE publicado = 1")
    .all<{ slug: string }>();

  const urls = [
    ...estaticas,
    ...(livros.results ?? []).map((l) => `/catalogo/${l.codigo}`),
    ...(animais.results ?? []).map((c) => `/animais/${c.slug}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${origin}${u}</loc></url>`).join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
