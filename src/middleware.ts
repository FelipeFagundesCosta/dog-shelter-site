import { defineMiddleware } from "astro:middleware";
import { deveCachear } from "./lib/cache";
import {
  avaliarMembro,
  carregarAdminPorEmail,
  provaParaEmail,
  respostaRecusa,
} from "./lib/auth/acesso";
import { cookieCsrf, novoCsrf, politicaCsrf } from "./lib/auth/csrf";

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

function aplicarCabecalhos(res: Response, env: AppEnv): Response {
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(cabecalhosSeguranca(env))) {
    headers.set(k, v);
  }
  headers.set("Cache-Control", "no-store");
  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers,
  });
}

async function buscarCertificados(
  url: string,
): Promise<{ keys: JsonWebKey[] } | null> {
  const resp = await fetch(url, { cf: { cacheTtl: 0 } } as RequestInit);
  if (!resp.ok) return null;
  try {
    return (await resp.json()) as { keys: JsonWebKey[] };
  } catch {
    return null;
  }
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { locals, url, request, cookies } = context;
  const caminho = url.pathname;
  const env = locals.runtime.env as AppEnv;

  if (caminho.startsWith("/admin")) {
    const ignorar = request.headers.get("x-cq-ignorar-bypass");
    const agoraMs = Date.now();
    const agoraSeg = Math.floor(agoraMs / 1000);

    const prova = await provaParaEmail(
      env.AMBIENTE,
      ignorar,
      env.ACCESS_DEV_BYPASS_EMAIL,
      request.headers.get("Cf-Access-Jwt-Assertion"),
      {
        teamDomain: env.ACCESS_TEAM_DOMAIN ?? "",
        aud: env.ACCESS_AUD ?? "",
        agoraSeg,
      },
      buscarCertificados,
      agoraMs,
    );

    const email = prova.ok ? prova.email : null;
    const linha = email ? await carregarAdminPorEmail(env.DB, email) : null;
    const membro = avaliarMembro(prova, linha);

    if (membro.tipo === "recusa") {
      return aplicarCabecalhos(respostaRecusa(membro.motivo), env);
    }

    const politica = politicaCsrf(env.AMBIENTE, url.protocol);
    let csrf = cookies.get(politica.nome)?.value ?? "";
    if (!csrf) csrf = novoCsrf();

    locals.admin = {
      id: linha!.id,
      email: linha!.email,
      nome: linha!.nome,
    };
    locals.csrf = csrf;

    const response = await next();
    const headers = new Headers(response.headers);
    for (const [k, v] of Object.entries(cabecalhosSeguranca(env))) {
      headers.set(k, v);
    }
    headers.set("Cache-Control", "no-store");
    const eSair = caminho === "/admin/sair";
    if (!eSair && !cookies.get(politica.nome)?.value) {
      headers.append("Set-Cookie", cookieCsrf(csrf, politica));
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  const response = await next();
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(cabecalhosSeguranca(env))) {
    headers.set(k, v);
  }

  if (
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
  } else {
    headers.set("Cache-Control", "no-store");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
