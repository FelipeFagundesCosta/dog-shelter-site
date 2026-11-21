import type { D1Database } from "@cloudflare/workers-types";

export const MSG_GENERICA = "Não foi possível confirmar o seu acesso.";
export const MSG_CLARA =
  "Esta conta Google não está autorizada a usar o painel.";
export const TITULO_RECUSA = "Acesso negado";

const FOLGA_SEG = 60;
const CACHE_JWKS_MS = 60 * 60 * 1000;
const CACHE_JWKS_MAX_MS = 7 * 24 * 60 * 60 * 1000;

export type MotivoRecusa = "generico" | "claro";

export type ResultadoProva =
  { ok: true; email: string } | { ok: false; motivo: "generico" };

type JwkRsa = JsonWebKey & { kid?: string; kty?: string; alg?: string };

type ConjuntoChaves = { keys: JwkRsa[] };

type EstadoCacheJwks = {
  chaves: JwkRsa[];
  obtidoEm: number;
};

let cacheJwks: EstadoCacheJwks | null = null;

function b64urlParaBytes(s: string): Uint8Array {
  let b64 = s.replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4) b64 += "=";
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function b64urlParaJson<T>(s: string): T | null {
  try {
    const texto = new TextDecoder().decode(b64urlParaBytes(s));
    return JSON.parse(texto) as T;
  } catch {
    return null;
  }
}

export function emailProvaValido(email: string): boolean {
  const norm = email.trim().toLowerCase();
  if (norm.length < 1 || norm.length > 254) return false;
  const arroba = norm.indexOf("@");
  if (arroba < 1) return false;
  const dominio = norm.slice(arroba + 1);
  return dominio.includes(".") && dominio.indexOf(".") < dominio.length - 1;
}

export function hostnameAccessValido(hostname: string): boolean {
  if (!hostname) return false;
  const h = hostname.trim().toLowerCase();
  if (h.includes("://") || h.includes("/") || h.includes(":")) return false;
  return (
    h.endsWith(".cloudflareaccess.com") &&
    h.length > ".cloudflareaccess.com".length
  );
}

export function identidadeBypass(
  ambiente: string,
  ignorarBypass: string | null | undefined,
  bypassEmail: string | undefined,
): string | null {
  if (ambiente !== "local") return null;
  if (ignorarBypass === "1") return null;
  if (!bypassEmail) return null;
  const norm = bypassEmail.trim().toLowerCase();
  if (!emailProvaValido(norm)) return null;
  return norm;
}

export type ConfigJwt = {
  teamDomain: string;
  aud: string;
  agoraSeg: number;
};

async function importarChaveRsa(jwk: JwkRsa): Promise<CryptoKey | null> {
  try {
    if (jwk.kty !== "RSA") return null;
    if (jwk.alg && jwk.alg !== "RS256") return null;
    return crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"],
    );
  } catch {
    return null;
  }
}

async function assinaturaValida(
  parte1: string,
  parte2: string,
  assinatura: string,
  jwk: JwkRsa,
): Promise<boolean> {
  const chave = await importarChaveRsa(jwk);
  if (!chave) return false;
  const dados = new TextEncoder().encode(`${parte1}.${parte2}`);
  const sig = b64urlParaBytes(assinatura);
  try {
    const assinatura = new Uint8Array(sig);
    return crypto.subtle.verify(
      { name: "RSASSA-PKCS1-v1_5" },
      chave,
      assinatura,
      dados,
    );
  } catch {
    return false;
  }
}

function configuracaoJwtPresente(config: ConfigJwt): boolean {
  return (
    hostnameAccessValido(config.teamDomain) &&
    typeof config.aud === "string" &&
    config.aud.length > 0
  );
}

export async function verificarJwt(
  token: string | null | undefined,
  config: ConfigJwt,
  conjunto: ConjuntoChaves | null,
): Promise<ResultadoProva> {
  if (!configuracaoJwtPresente(config)) {
    return { ok: false, motivo: "generico" };
  }
  if (!token || typeof token !== "string") {
    return { ok: false, motivo: "generico" };
  }
  const partes = token.split(".");
  if (partes.length !== 3) return { ok: false, motivo: "generico" };

  const cab = b64urlParaJson<{ alg?: string; kid?: string }>(partes[0]!);
  const payload = b64urlParaJson<{
    iss?: string;
    aud?: string | string[];
    exp?: number;
    nbf?: number;
    type?: string;
    email?: string;
  }>(partes[1]!);

  if (!cab || !payload) return { ok: false, motivo: "generico" };
  if (cab.alg !== "RS256") return { ok: false, motivo: "generico" };
  if (!cab.kid || cab.kid.length === 0)
    return { ok: false, motivo: "generico" };
  if (!conjunto?.keys?.length) return { ok: false, motivo: "generico" };

  const chave = conjunto.keys.find(
    (k) =>
      k.kid === cab.kid && k.kty === "RSA" && (!k.alg || k.alg === "RS256"),
  );
  if (!chave) return { ok: false, motivo: "generico" };

  const issEsperado = `https://${config.teamDomain.trim().toLowerCase()}`;
  if (payload.iss !== issEsperado) return { ok: false, motivo: "generico" };
  if (payload.type !== "app") return { ok: false, motivo: "generico" };

  const aud = payload.aud;
  const audOk =
    typeof aud === "string"
      ? aud === config.aud
      : Array.isArray(aud) && aud.includes(config.aud);
  if (!audOk) return { ok: false, motivo: "generico" };

  if (typeof payload.exp !== "number" || typeof payload.nbf !== "number") {
    return { ok: false, motivo: "generico" };
  }
  const agora = config.agoraSeg;
  if (agora < payload.nbf - FOLGA_SEG || agora >= payload.exp + FOLGA_SEG) {
    return { ok: false, motivo: "generico" };
  }

  const okSig = await assinaturaValida(
    partes[0]!,
    partes[1]!,
    partes[2]!,
    chave,
  );
  if (!okSig) return { ok: false, motivo: "generico" };

  const emailBruto = payload.email;
  if (typeof emailBruto !== "string") return { ok: false, motivo: "generico" };
  const email = emailBruto.trim().toLowerCase();
  if (!emailProvaValido(email)) return { ok: false, motivo: "generico" };

  return { ok: true, email };
}

export async function obterConjuntoChaves(
  teamDomain: string,
  buscar: (url: string) => Promise<ConjuntoChaves | null>,
  agoraMs: number,
): Promise<ConjuntoChaves | null> {
  if (!hostnameAccessValido(teamDomain)) return null;

  const cacheValido = cacheJwks && agoraMs - cacheJwks.obtidoEm < CACHE_JWKS_MS;
  if (cacheValido) {
    return { keys: cacheJwks!.chaves };
  }

  const url = `https://${teamDomain.trim().toLowerCase()}/cdn-cgi/access/certs`;
  let obtido: ConjuntoChaves | null = null;
  try {
    obtido = await buscar(url);
  } catch {
    obtido = null;
  }

  if (obtido?.keys?.length) {
    cacheJwks = { chaves: obtido.keys, obtidoEm: agoraMs };
    return obtido;
  }

  if (
    cacheJwks &&
    agoraMs - cacheJwks.obtidoEm < CACHE_JWKS_MAX_MS &&
    cacheJwks.chaves.length > 0
  ) {
    return { keys: cacheJwks.chaves };
  }
  return null;
}

export async function provaParaEmail(
  ambiente: string,
  ignorarBypass: string | null | undefined,
  bypassEmail: string | undefined,
  tokenJwt: string | null | undefined,
  config: ConfigJwt,
  buscarChaves: (url: string) => Promise<ConjuntoChaves | null>,
  agoraMs: number,
): Promise<ResultadoProva> {
  const bypass = identidadeBypass(ambiente, ignorarBypass, bypassEmail);
  if (bypass) return { ok: true, email: bypass };

  let conjunto = cacheJwks ? { keys: cacheJwks.chaves } : null;
  if (config.teamDomain && config.aud) {
    conjunto = await obterConjuntoChaves(
      config.teamDomain,
      buscarChaves,
      agoraMs,
    );
    if (conjunto && tokenJwt) {
      const cab = b64urlParaJson<{ kid?: string }>(
        tokenJwt.split(".")[0] ?? "",
      );
      const kid = cab?.kid;
      if (kid && !conjunto.keys.some((k) => k.kid === kid)) {
        conjunto = await obterConjuntoChaves(
          config.teamDomain,
          async (url) => {
            cacheJwks = null;
            return buscarChaves(url);
          },
          agoraMs,
        );
      }
    }
  }

  return verificarJwt(tokenJwt, config, conjunto);
}

export type ResultadoMembro =
  { tipo: "ok" } | { tipo: "recusa"; motivo: MotivoRecusa };

export function avaliarMembro(
  prova: ResultadoProva,
  linha: { ativo: number } | null,
): ResultadoMembro {
  if (!prova.ok) return { tipo: "recusa", motivo: "generico" };
  if (!linha || linha.ativo !== 1) return { tipo: "recusa", motivo: "claro" };
  return { tipo: "ok" };
}

export function htmlRecusa(motivo: MotivoRecusa): string {
  const paragrafo = motivo === "claro" ? MSG_CLARA : MSG_GENERICA;
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Acesso negado — Cão Quixote</title>
    <meta name="description" content="Acesso da equipe ao painel do Cão Quixote." />
    <meta property="og:title" content="Acesso negado — Cão Quixote" />
    <meta property="og:description" content="Acesso da equipe ao painel do Cão Quixote." />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:image" content="/brand/og.webp" />
    <meta name="robots" content="noindex" />
    <link rel="stylesheet" href="/acesso-negado.css" />
  </head>
  <body>
    <main class="pagina-acesso pagina-login">
      <div class="acesso-cartao login-cartao">
        <img src="/brand/logo.webp" alt="" width="64" height="64" />
        <h1>${TITULO_RECUSA}</h1>
        <p>${paragrafo}</p>
        <a class="btn btn-fantasma btn-bloco" href="/">Voltar ao início</a>
      </div>
    </main>
  </body>
</html>`;
}

export function respostaRecusa(motivo: MotivoRecusa): Response {
  return new Response(htmlRecusa(motivo), {
    status: 403,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

export async function carregarAdminPorEmail(
  db: D1Database,
  email: string,
): Promise<{ id: string; email: string; nome: string; ativo: number } | null> {
  return db
    .prepare("SELECT id, email, nome, ativo FROM admins WHERE email = ?1")
    .bind(email)
    .first<{ id: string; email: string; nome: string; ativo: number }>();
}

export function resetCacheJwksTeste(): void {
  cacheJwks = null;
}
