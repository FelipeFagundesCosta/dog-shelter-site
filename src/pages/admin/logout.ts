import type { APIRoute } from "astro";
import { csrfValido } from "../../lib/auth/csrf";
import { cookieLogout, hashIdSessao } from "../../lib/auth/session";
import { stmtAuditoria } from "../../lib/auditoria";

export const POST: APIRoute = async (context) => {
  const sessao = context.locals.sessao;
  if (!sessao) return new Response("Forbidden", { status: 403 });
  const form = await context.request.formData();
  if (!csrfValido(sessao.csrfToken, form.get("csrf")?.toString())) {
    return new Response("Forbidden", { status: 403 });
  }
  const cookie =
    context.cookies.get("__Host-cq_session")?.value ??
    context.cookies.get("cq_session")?.value;
  if (cookie) {
    const idHash = await hashIdSessao(cookie);
    const db = context.locals.runtime.env.DB;
    await db.batch([
      db.prepare("DELETE FROM sessoes WHERE id_hash = ?1").bind(idHash),
      stmtAuditoria(
        db,
        sessao.adminId,
        sessao.adminEmail,
        "logout",
        "sessao",
        null,
        "Logout",
      ),
    ]);
  }
  return new Response(null, {
    status: 303,
    headers: {
      Location: "/admin/login",
      "Set-Cookie": cookieLogout(context.locals.runtime.env.AMBIENTE),
    },
  });
};
