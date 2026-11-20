import type { APIRoute } from "astro";
import { lerSettings, pixCompleto } from "../../lib/settings";
import { montarPayload } from "../../lib/pix";
import { renderSVG } from "uqr";

export const GET: APIRoute = async ({ locals }) => {
  const s = await lerSettings(locals.runtime.env.DB);
  if (!pixCompleto(s)) {
    return new Response(null, { status: 404 });
  }
  const payload = montarPayload({
    chave: s.pix_chave!,
    nome: s.pix_nome!,
    cidade: s.pix_cidade!,
  });
  const svg = renderSVG(payload);
  return new Response(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
    },
  });
};
