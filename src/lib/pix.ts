export type PixCampos = {
  chave: string;
  nome: string;
  cidade: string;
};

function campo(id: string, valor: string): string {
  const tam = String(valor.length).padStart(2, "0");
  return `${id}${tam}${valor}`;
}

function contaRecebedor(chave: string): string {
  const gui = campo("00", "br.gov.bcb.pix");
  const ch = campo("01", chave);
  const inner = gui + ch;
  return campo("26", inner);
}

function crc16ccittFalse(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if (crc & 0x8000) {
        crc = (crc << 1) ^ 0x1021;
      } else {
        crc <<= 1;
      }
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export function removerAcentoAscii(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .slice(0, 25);
}

export function removerAcentoCidade(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .slice(0, 15);
}

export function montarPayload({ chave, nome, cidade }: PixCampos): string {
  const nomeAscii = removerAcentoAscii(nome).slice(0, 25);
  const cidadeAscii = removerAcentoCidade(cidade).slice(0, 15);
  const semCrc =
    campo("00", "01") +
    contaRecebedor(chave) +
    campo("52", "0000") +
    campo("53", "986") +
    campo("58", "BR") +
    campo("59", nomeAscii) +
    campo("60", cidadeAscii) +
    "6304";
  const crc = crc16ccittFalse(semCrc);
  return semCrc + crc;
}
