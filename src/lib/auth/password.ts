export const PBKDF2_ITERATIONS = 40_000;
export const PBKDF2_HASH = "SHA-256";
export const PBKDF2_BITS = 256;
export const SALT_BYTES = 16;
export const FORMATO_PREFIXO = `pbkdf2-sha256$${PBKDF2_ITERATIONS}$`;

const POLITICA_MIN = 12;
const LIXO_SALT = new Uint8Array(16);
/** Hash fictício para equalizar tempo quando o e-mail não existe (sal de lixo, senha vazia). */
export const HASH_LIXO_DUMMY =
  "pbkdf2-sha256$40000$00000000000000000000000000000000$0000000000000000000000000000000000000000000000000000000000000000";

function bytesParaHex(bytes: Uint8Array): string {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function entradaKdf(pepper: string, senha: string): Uint8Array {
  const enc = new TextEncoder();
  const p = enc.encode(pepper);
  const s = enc.encode(senha);
  const out = new Uint8Array(p.length + s.length);
  out.set(p, 0);
  out.set(s, p.length);
  return out;
}

async function derivar(
  pepper: string,
  senha: string,
  sal: Uint8Array,
): Promise<ArrayBuffer> {
  const entrada = entradaKdf(pepper, senha);
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    entrada.buffer.slice(
      entrada.byteOffset,
      entrada.byteOffset + entrada.byteLength,
    ) as ArrayBuffer,
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const salBuf = sal.buffer.slice(
    sal.byteOffset,
    sal.byteOffset + sal.byteLength,
  ) as ArrayBuffer;
  return crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salBuf,
      iterations: PBKDF2_ITERATIONS,
      hash: PBKDF2_HASH,
    },
    keyMaterial,
    PBKDF2_BITS,
  );
}

function hexParaBytes(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function validarPolitica(senha: string): boolean {
  if (senha.length < POLITICA_MIN) return false;
  if (!/\p{L}/u.test(senha)) return false;
  if (!/\p{N}/u.test(senha)) return false;
  return true;
}

export async function hashSenha(
  pepper: string,
  senha: string,
): Promise<string> {
  const sal = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const bits = await derivar(pepper, senha, sal);
  const hashHex = bytesParaHex(new Uint8Array(bits));
  return `${FORMATO_PREFIXO}${bytesParaHex(sal)}$${hashHex}`;
}

export async function hashSenhaLixo(
  pepper: string,
  senha: string,
): Promise<string> {
  const bits = await derivar(pepper, senha, LIXO_SALT);
  const hashHex = bytesParaHex(new Uint8Array(bits));
  return `${FORMATO_PREFIXO}${bytesParaHex(LIXO_SALT)}$${hashHex}`;
}

export async function verificarSenha(
  pepper: string,
  senha: string,
  gravado: string,
): Promise<boolean> {
  const partes = gravado.split("$");
  if (partes.length !== 4) return false;
  const sal = hexParaBytes(partes[2]);
  const esperado = partes[3];
  const bits = await derivar(pepper, senha, sal);
  const obtido = bytesParaHex(new Uint8Array(bits));
  if (obtido.length !== esperado.length) return false;
  let diff = 0;
  for (let i = 0; i < obtido.length; i++) {
    diff |= obtido.charCodeAt(i) ^ esperado.charCodeAt(i);
  }
  return diff === 0;
}

const ALFABETO_TEMP = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function gerarSenhaTemporaria(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  let s = "";
  for (let i = 0; i < 16; i++) {
    s += ALFABETO_TEMP[bytes[i]! % ALFABETO_TEMP.length];
  }
  return s;
}
