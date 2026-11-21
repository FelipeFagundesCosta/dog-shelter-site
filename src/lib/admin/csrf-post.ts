import type { APIContext } from "astro";
import { csrfValido } from "../auth/csrf";

export function exigeCsrf(context: APIContext): Response | null {
  const admin = context.locals.admin;
  const csrf = context.locals.csrf;
  if (!admin || !csrf) return new Response("Forbidden", { status: 403 });
  return null;
}

export async function csrfDoForm(
  context: APIContext,
  form: FormData,
): Promise<Response | null> {
  const admin = context.locals.admin;
  const csrf = context.locals.csrf;
  if (!admin || !csrf) return new Response("Forbidden", { status: 403 });
  const token = form.get("csrf")?.toString();
  if (!csrfValido(csrf, token)) {
    return new Response("Forbidden", { status: 403 });
  }
  return null;
}
