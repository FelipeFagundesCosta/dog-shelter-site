# Contrato admin — CQ-020

Login e2e: bypass `ACCESS_DEV_BYPASS_EMAIL` já usado pelo suite (`/admin` mostra `.admin-corpo`).

## Rotas

| Rota | Esperado |
| --- | --- |
| `/admin/animais` | 200; h1 «Animais»; menu «Animais» |
| `/admin/animais/novo` | 200; h1 «Novo animal» |
| `/admin/animais/c1` | 200; título de edição de animal |
| `/admin/caes`, `/admin/caes/novo`, `/admin/caes/c1` | 404 |
| `/admin` | legenda «animais cadastrados»; «Painel» / marca Cão Quixote intactos |
| `/admin/configuracoes` | campos `#endereco` e `#horario` visíveis |

## Novo animal — erros

POST `/admin/animais/novo` (CSRF válido da sessão):

1. Campos válidos + arquivo `foto.gif` ou `.txt` → status 400; `.erros` visível com mensagem de foto; animal não aparece na lista.
2. Nome com 81 caracteres, demais válidos, sem foto → 400; mensagem visível; não 500.
3. `accept` do `#foto` = `image/jpeg,image/png,image/webp`.
4. Texto de limite «5 MB» visível no formulário.
5. Após erro, `#nome` conserva o valor enviado.

Edição `/admin/animais/c1`: foto inválida → 400, `.erros` visível, foto anterior não é apagada pelo envio recusado.

## Transparência

- `#categoria` contém `option[value="transporte"]` «Transporte» e `option[value="hospedagem"]` «Hospedagem».
- POST com categoria `invalida` → 400; item não gravado.
