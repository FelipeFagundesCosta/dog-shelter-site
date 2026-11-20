import type { APIContext } from "astro";
import { csrfValido } from "../auth/csrf";

export function exigeCsrf(context: APIContext): Response | null {
  const sessao = context.locals.sessao;
  if (!sessao) return new Response("Forbidden", { status: 403 });
  return null;
}

export async function csrfDoForm(
  context: APIContext,
  form: FormData,
): Promise<Response | null> {
  const sessao = context.locals.sessao;
  if (!sessao) return new Response("Forbidden", { status: 403 });
  const token = form.get("csrf")?.toString();
  if (!csrfValido(sessao.csrfToken, token)) {
    return new Response("Forbidden", { status: 403 });
  }
  return null;
}
