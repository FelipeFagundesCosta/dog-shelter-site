import { describe, expect, it, beforeEach } from "vitest";
import {
  MSG_GENERICA,
  avaliarMembro,
  resetCacheJwksTeste,
  verificarJwt,
} from "../../src/lib/auth/acesso";

function bytesParaB64url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function jsonParaB64url(obj: unknown): string {
  const texto = JSON.stringify(obj);
  return bytesParaB64url(new TextEncoder().encode(texto));
}

async function gerarParChaves(): Promise<{
  privada: CryptoKey;
  publica: JsonWebKey & { kid: string };
}> {
  const par = await crypto.subtle.generateKey(
    {
      name: "RSASSA-PKCS1-v1_5",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["sign", "verify"],
  );
  const publica = (await crypto.subtle.exportKey(
    "jwk",
    par.publicKey,
  )) as JsonWebKey;
  const kid = "test-kid-1";
  return {
    privada: par.privateKey,
    publica: { ...publica, kid, alg: "RS256", use: "sig" },
  };
}

async function montarToken(
  privada: CryptoKey,
  kid: string,
  payload: Record<string, unknown>,
  alg = "RS256",
): Promise<string> {
  const header = jsonParaB64url({ alg, kid });
  const corpo = jsonParaB64url(payload);
  const dados = new TextEncoder().encode(`${header}.${corpo}`);
  const assinatura = await crypto.subtle.sign(
    { name: "RSASSA-PKCS1-v1_5" },
    privada,
    dados,
  );
  const sig = bytesParaB64url(new Uint8Array(assinatura));
  return `${header}.${corpo}.${sig}`;
}

const DOMINIO = "time-teste.cloudflareaccess.com";
const AUD = "aud-tag-xyz";
const AGORA = 1_700_000_000;

describe("JWT Access", () => {
  beforeEach(() => {
    resetCacheJwksTeste();
  });

  it("token válido devolve e-mail em minúsculas", async () => {
    const { privada, publica } = await gerarParChaves();
    const token = await montarToken(privada, publica.kid, {
      iss: `https://${DOMINIO}`,
      aud: [AUD, "outro"],
      exp: AGORA + 3600,
      nbf: AGORA - 60,
      type: "app",
      email: "Pessoa@Test.Local",
    });
    const r = await verificarJwt(
      token,
      { teamDomain: DOMINIO, aud: AUD, agoraSeg: AGORA },
      { keys: [publica] },
    );
    expect(r).toEqual({ ok: true, email: "pessoa@test.local" });
  });

  it("assinatura de outra chave recusa", async () => {
    const a = await gerarParChaves();
    const b = await gerarParChaves();
    const token = await montarToken(a.privada, a.publica.kid, {
      iss: `https://${DOMINIO}`,
      aud: AUD,
      exp: AGORA + 3600,
      nbf: AGORA - 120,
      type: "app",
      email: "x@test.local",
    });
    const r = await verificarJwt(
      token,
      { teamDomain: DOMINIO, aud: AUD, agoraSeg: AGORA },
      { keys: [b.publica] },
    );
    expect(r).toEqual({ ok: false, motivo: "generico" });
  });

  it("aud errado", async () => {
    const { privada, publica } = await gerarParChaves();
    const token = await montarToken(privada, publica.kid, {
      iss: `https://${DOMINIO}`,
      aud: "outra",
      exp: AGORA + 3600,
      nbf: AGORA - 60,
      type: "app",
      email: "x@test.local",
    });
    const r = await verificarJwt(
      token,
      { teamDomain: DOMINIO, aud: AUD, agoraSeg: AGORA },
      { keys: [publica] },
    );
    expect(r.ok).toBe(false);
  });

  it("expirado há mais de 60 s", async () => {
    const { privada, publica } = await gerarParChaves();
    const token = await montarToken(privada, publica.kid, {
      iss: `https://${DOMINIO}`,
      aud: AUD,
      exp: AGORA - 61,
      nbf: AGORA - 5000,
      type: "app",
      email: "x@test.local",
    });
    const r = await verificarJwt(
      token,
      { teamDomain: DOMINIO, aud: AUD, agoraSeg: AGORA },
      { keys: [publica] },
    );
    expect(r.ok).toBe(false);
  });

  it("token ausente", async () => {
    const r = await verificarJwt(
      "",
      { teamDomain: DOMINIO, aud: AUD, agoraSeg: AGORA },
      { keys: [] },
    );
    expect(r).toEqual({ ok: false, motivo: "generico" });
  });

  it("alg none", async () => {
    const { privada, publica } = await gerarParChaves();
    const token = await montarToken(
      privada,
      publica.kid,
      {
        iss: `https://${DOMINIO}`,
        aud: AUD,
        exp: AGORA + 3600,
        nbf: AGORA - 60,
        type: "app",
        email: "x@test.local",
      },
      "none",
    );
    const r = await verificarJwt(
      token,
      { teamDomain: DOMINIO, aud: AUD, agoraSeg: AGORA },
      { keys: [publica] },
    );
    expect(r.ok).toBe(false);
  });

  it("iss errado", async () => {
    const { privada, publica } = await gerarParChaves();
    const token = await montarToken(privada, publica.kid, {
      iss: "https://outro.cloudflareaccess.com",
      aud: AUD,
      exp: AGORA + 3600,
      nbf: AGORA - 60,
      type: "app",
      email: "x@test.local",
    });
    const r = await verificarJwt(
      token,
      { teamDomain: DOMINIO, aud: AUD, agoraSeg: AGORA },
      { keys: [publica] },
    );
    expect(r.ok).toBe(false);
  });

  it("type diferente de app", async () => {
    const { privada, publica } = await gerarParChaves();
    const token = await montarToken(privada, publica.kid, {
      iss: `https://${DOMINIO}`,
      aud: AUD,
      exp: AGORA + 3600,
      nbf: AGORA - 60,
      type: "org",
      email: "x@test.local",
    });
    const r = await verificarJwt(
      token,
      { teamDomain: DOMINIO, aud: AUD, agoraSeg: AGORA },
      { keys: [publica] },
    );
    expect(r.ok).toBe(false);
  });
});

describe("membro após prova", () => {
  it("prova inválida é genérica", () => {
    expect(avaliarMembro({ ok: false, motivo: "generico" }, null)).toEqual({
      tipo: "recusa",
      motivo: "generico",
    });
  });

  it("prova válida e inativo é clara", () => {
    expect(
      avaliarMembro({ ok: true, email: "a@test.local" }, { ativo: 0 }),
    ).toEqual({
      tipo: "recusa",
      motivo: "claro",
    });
  });

  it("prova válida sem linha é clara", () => {
    expect(avaliarMembro({ ok: true, email: "a@test.local" }, null)).toEqual({
      tipo: "recusa",
      motivo: "claro",
    });
  });

  it("frase genérica literal", () => {
    expect(MSG_GENERICA).toBe("Não foi possível confirmar o seu acesso.");
  });
});
