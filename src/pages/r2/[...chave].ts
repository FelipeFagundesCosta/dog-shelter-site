import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ params, locals }) => {
  const chave = params.chave;
  if (!chave) return new Response("Não encontrado", { status: 404 });
  const obj = await locals.runtime.env.MIDIA.get(chave);
  if (!obj) return new Response("Não encontrado", { status: 404 });
  const headers = new Headers();
  if (obj.httpMetadata?.contentType) {
    headers.set("Content-Type", obj.httpMetadata.contentType);
  }
  headers.set("Cache-Control", "public, max-age=86400");
  return new Response(obj.body, { headers });
};
