# Contrato do payload PIX

Doação sem valor: a tag 54 não existe. O QR codifica esta string, nada mais.

## Campos, nesta ordem

Cada campo é `ID` (2 dígitos) + tamanho (2 dígitos) + valor.

1. `00` = `01` (formato)
2. `26` = conta do recebedor, contendo na ordem:
   - `00` = `br.gov.bcb.pix`
   - `01` = chave, já validada
3. `52` = `0000`
4. `53` = `986`
5. `58` = `BR`
6. `59` = nome, ASCII maiúsculo, sem acento, no máximo 25
7. `60` = cidade, ASCII maiúsculo, sem acento, no máximo 15
8. `63` = CRC de 4 hex maiúsculos. Para calcular, concatenar `6304` e então o CRC do texto inteiro até esse `6304` inclusive

CRC16/CCITT-FALSE: inicial `0xFFFF`, polinômio `0x1021`, sem XOR final. Um byte por vez, bit 15 testado antes do shift.

## Vetor

Entrada: chave `teste@example.com`, nome `CAO QUIXOTE`, cidade `SAO PAULO`.

Saída exata, uma linha:

```text
00020126390014br.gov.bcb.pix0117teste@example.com5204000053039865802BR5911CAO QUIXOTE6009SAO PAULO63040813
```

O teste de unidade em `tests/unit/pix.test.ts` compara essa string. Também afirma que a tag `54` não aparece.

## QR e cópia

- SVG gerado por `uqr` `renderSVG` dessa string, com `role="img"` e `aria-label="QR Code PIX da doação"`.
- A chave aparece num campo somente leitura.
- O botão "Copiar chave" copia `pix_chave`. Se o script não carregar, o campo continua selecionável.
