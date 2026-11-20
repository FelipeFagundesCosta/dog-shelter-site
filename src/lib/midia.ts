const MAX_BYTES = 5_242_880;

export function validarImagem(bytes: Uint8Array): boolean {
  if (bytes.length > MAX_BYTES) return false;
  if (
    bytes.length >= 3 &&
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff
  )
    return true;
  if (
    bytes.length >= 4 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  )
    return true;
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  )
    return true;
  return false;
}

export function urlPublica(base: string, chave: string): string {
  const b = base.replace(/\/$/, "");
  return `${b}/${chave}`;
}

export async function gravarMidia(
  bucket: R2Bucket,
  chave: string,
  bytes: Uint8Array,
  tipo: string,
): Promise<void> {
  await bucket.put(chave, bytes, { httpMetadata: { contentType: tipo } });
}
