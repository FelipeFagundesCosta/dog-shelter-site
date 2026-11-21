# Contrato de autenticação

**Substituído em 2026-11-21** por `specs/003-login-cloudflare-access/contracts/acesso.md`. O texto abaixo é histórico da v1 (PBKDF2, sessão, bloqueio e senha temporária) e não deve ser implementado. A emenda da spec está em `specs/001-site-v1/spec.md` (sessão 2026-11-21) e em `specs/003-login-cloudflare-access/spec.md`.

Complementa `contracts/http.md`. Constantes que o código e o `scripts/seed-admin.mjs` devem compartilhar (importar o mesmo módulo, não copiar o número em dois lugares sem teste):

| Constante | Valor |
| --- | --- |
| iterações PBKDF2 | 40000 |
| hash | SHA-256 |
| bits derivados | 256 (`deriveBits`, não `deriveKey`) |
| sal | 16 bytes de `crypto.getRandomValues` |
| pepper | variável `PASSWORD_PEPPER`, mínimo 32 caracteres. Entrada do KDF: pepper UTF-8 concatenado com a senha UTF-8 |
| formato gravado | `pbkdf2-sha256$40000$<sal hex>$<hash hex>` |
| id de sessão | 32 bytes, base64url |
| guarda no D1 | SHA-256 hex do id |
| CSRF | 32 bytes, base64url, coluna `sessoes.csrf_token` |
| vida da sessão | 12 horas sem atividade |
| falhas por e-mail | 5 em 15 minutos, pausa de 15 minutos |
| falhas por IP (extra) | 20 em 15 minutos, pausa de 15 minutos |
| senha temporária | 16 caracteres de um alfabeto sem ambíguos (`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`), mostrada uma vez, expira em 72 horas |
| política | ≥ 12 caracteres, ao menos uma letra (`\p{L}`) e um número (`\p{N}`) |

## Login

1. Normalizar e-mail (trim + minúsculas).
2. Se o e-mail ou o `ip_hash` estiver em `bloqueado_ate` no futuro, responder a frase genérica e não calcular hash.
3. Buscar admin ativo. Se não houver, calcular mesmo assim um hash com sal fixo de lixo (`00` × 16) para não entregar tempo diferente, e responder a frase genérica.
4. Se a senha não confere, incrementar falha e responder a frase genérica.
5. Se `troca_obrigatoria=1` e `temporaria_expira_em` já passou, responder a frase genérica (a temporária morreu; outro admin ou o script emitem outra).
6. Sucesso: zerar tentativas do e-mail, criar sessão, cookie, auditoria `login`.

Frase única de falha: `E-mail ou senha inválidos.`

Comparar hash com XOR acumulado, sem `===` precoce e sem vazar qual campo falhou.

## Último admin

Desativar é uma sentença só:

```sql
UPDATE admins
SET ativo = 0, atualizado_em = ?2
WHERE id = ?1
  AND ativo = 1
  AND (SELECT COUNT(*) FROM admins WHERE ativo = 1) > 1;
```

Se `changes` voltar 0, a operação é recusada com "Não é possível desativar o último acesso ativo." e nada mais muda. Vale também quando a pessoa tenta desativar a si mesma sendo a única ativa.

## Setup

`node scripts/seed-admin.mjs --email a@b.br --nome "Nome" --senha "..."` 

- Lê `PASSWORD_PEPPER` do ambiente ou de `.dev.vars`.
- Recusa senha fora da política.
- Recusa se já existir linha em `admins` com `ativo = 1`, a menos que venha `--redefinir-email a@b.br` (só troca o hash daquele e-mail, liga `troca_obrigatoria` e não cria conta nova).
- Aplica via `wrangler d1 execute DB --local --persist-to .wrangler/state` ou `--remote` no ambiente escolhido (`--env preview|production`).
- Não imprime o hash completo no log; imprime só o e-mail e "ok".
- Não há página `/admin/setup`.

O comando de redefinição é a recuperação da única pessoa, no computador de quem administra o site, com `wrangler` já autenticado.
