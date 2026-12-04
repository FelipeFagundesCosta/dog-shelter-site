import type { APIContext } from "astro";
import { csrfValido } from "../auth/csrf";
import { hrefVoltarAdmin, respostaProibida } from "./proibido";

function pathnameAdmin(context: APIContext): string {
  if (context.url?.pathname) return context.url.pathname;
  return new URL(context.request.url).pathname;
}

export function exigeCsrf(context: APIContext): Response | null {
  const admin = context.locals.admin;
  const csrf = context.locals.csrf;
  if (!admin || !csrf) {
    return respostaProibida(hrefVoltarAdmin(pathnameAdmin(context)));
  }
  return null;
}

export async function csrfDoForm(
  context: APIContext,
  form: FormData,
): Promise<Response | null> {
  const admin = context.locals.admin;
  const csrf = context.locals.csrf;
  const voltar = hrefVoltarAdmin(pathnameAdmin(context));
  if (!admin || !csrf) return respostaProibida(voltar);
  const token = form.get("csrf")?.toString();
  if (!csrfValido(csrf, token)) {
    return respostaProibida(voltar);
  }
  return null;
}
