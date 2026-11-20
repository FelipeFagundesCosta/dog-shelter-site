import { defineMiddleware } from "astro:middleware";
import { deveCachear } from "./lib/cache";
import {
  hashIdSessao,
  novaExpiracao,
  precisaRenovar,
} from "./lib/auth/session";
import { agoraIso } from "./lib/db";

function csp(env: AppEnv): string {
  const r2 = env.R2_PUBLIC_BASE_URL?.replace(/\/$/, "") ?? "";
  return [
    "default-src 'self'",
    `img-src 'self' ${r2}`,
    "style-src 'self'",
    "font-src 'self'",
    "script-src 'self'",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");
}

function cabecalhosSeguranca(env: AppEnv): HeadersInit {
  const h: Record<string, string> = {
    "Content-Security-Policy": csp(env),
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  };
  if (env.AMBIENTE === "producao") {
    h["Strict-Transport-Security"] = "max-age=15552000";
  }
  return h;
}

async function carregarSessao(
  locals: App.Locals,
  cookieId: string | undefined,
) {
  if (!cookieId) return;
  const db = locals.runtime.env.DB;
  const idHash = await hashIdSessao(cookieId);
  const row = await db
    .prepare(
      `SELECT s.csrf_token, s.expira_em, s.ultimo_toque_em, s.admin_id,
              a.email, a.troca_obrigatoria, a.ativo
       FROM sessoes s
       INNER JOIN admins a ON a.id = s.admin_id
       WHERE s.id_hash = ?1`,
    )
    .bind(idHash)
    .first<{
      csrf_token: string;
      expira_em: string;
      ultimo_toque_em: string;
      admin_id: string;
      email: string;
      troca_obrigatoria: number;
      ativo: number;
    }>();
  if (!row || row.ativo !== 1) return;
  if (new Date(row.expira_em) <= new Date()) {
    await db
      .prepare("DELETE FROM sessoes WHERE id_hash = ?1")
      .bind(idHash)
      .run();
    return;
  }
  if (precisaRenovar(row.ultimo_toque_em)) {
    const exp = novaExpiracao();
    await db
      .prepare(
        "UPDATE sessoes SET expira_em = ?1, ultimo_toque_em = ?2 WHERE id_hash = ?3",
      )
      .bind(exp, agoraIso(), idHash)
      .run();
  }
  locals.sessao = {
    adminId: row.admin_id,
    adminEmail: row.email,
    csrfToken: row.csrf_token,
    trocaObrigatoria: row.troca_obrigatoria === 1,
  };
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { locals, url, request, cookies } = context;
  const caminho = url.pathname;
  const env = locals.runtime.env;
  const sessaoId =
    cookies.get("__Host-cq_session")?.value ?? cookies.get("cq_session")?.value;

  await carregarSessao(locals, sessaoId);

  const admin = caminho.startsWith("/admin");
  const login = caminho === "/admin/login";

  if (admin && !login) {
    if (!locals.sessao) {
      return context.redirect("/admin/login", 303);
    }
    if (
      locals.sessao.trocaObrigatoria &&
      caminho !== "/admin/senha" &&
      caminho !== "/admin/logout"
    ) {
      return context.redirect("/admin/senha", 303);
    }
  }

  const response = await next();
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(cabecalhosSeguranca(env))) {
    headers.set(k, v);
  }

  if (admin) {
    headers.set("Cache-Control", "no-store");
  } else if (
    deveCachear(
      env.AMBIENTE,
      request.method,
      response.status,
      caminho,
      headers.has("Set-Cookie"),
    )
  ) {
    headers.set("Cache-Control", "public, max-age=30");
    const cache = (caches as CacheStorage & { default: Cache }).default;
    const clone = response.clone();
    context.locals.runtime.ctx.waitUntil(cache.put(request, clone));
  } else if (!admin) {
    headers.set("Cache-Control", "no-store");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
