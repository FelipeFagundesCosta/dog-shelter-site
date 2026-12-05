import type { APIRoute } from "astro";
import { csrfValido } from "../../../../lib/auth/csrf";
import {
  hrefVoltarAdmin,
  respostaProibida,
} from "../../../../lib/admin/proibido";
import { stmtAuditoria } from "../../../../lib/auditoria";

export const POST: APIRoute = async (context) => {
  const admin = context.locals.admin;
  const csrf = context.locals.csrf;
  const voltar = hrefVoltarAdmin(context.url.pathname);
  if (!admin || !csrf) return respostaProibida(voltar);
  const form = await context.request.formData();
  if (!csrfValido(csrf, form.get("csrf")?.toString())) {
    return respostaProibida(voltar);
  }
  if (form.get("confirmar")?.toString() !== "sim") {
    return context.redirect("/admin/transparencia", 303);
  }
  const id = context.params.id ?? "";
  const db = context.locals.runtime.env.DB;
  await db.batch([
    db.prepare("DELETE FROM transparencia_itens WHERE id = ?1").bind(id),
    stmtAuditoria(
      db,
      admin.id,
      admin.email,
      "excluir",
      "transparencia",
      id,
      "Item removido",
    ),
  ]);
  return context.redirect("/admin/transparencia", 303);
};
