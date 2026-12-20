import type { APIRoute } from "astro";
import { limparCookiesCsrf } from "../../lib/auth/csrf";
import { destinoSaida } from "../../lib/auth/sair";

export const GET: APIRoute = async ({ locals, redirect, url }) => {
  const env = locals.runtime.env as AppEnv;
  const resposta = redirect(destinoSaida(env.AMBIENTE, url.origin), 303);
  for (const cookie of limparCookiesCsrf()) {
    resposta.headers.append("Set-Cookie", cookie);
  }
  return resposta;
};
