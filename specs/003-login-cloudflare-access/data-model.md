# Data model: acesso da equipe

Substitui, para membros e sessão, o que `specs/001-site-v1/data-model.md` descrevia. O restante (livros, cães, transparência, settings) não muda. Horários continuam ISO-8601 UTC.

Migração: `migrations/0002_acesso.sql`. Não editar `migrations/0001_init.sql` (ambientes já aplicados).

## admins

| Campo | Regra |
| --- | --- |
| id | texto, UUID |
| nome | 2 a 80 caracteres |
| email | único, guardado em minúsculas, com `@` e um ponto no domínio, no máximo 254 caracteres |
| ativo | 0 ou 1 |
| criado_em, atualizado_em | ISO UTC |

Não existem mais `senha_hash`, `troca_obrigatoria` nem `temporaria_expira_em`.

Desativar o último `ativo = 1` não pode mudar a linha. A sentença é uma só:

```sql
UPDATE admins
SET ativo = 0, atualizado_em = ?2
WHERE id = ?1
  AND ativo = 1
  AND (SELECT COUNT(*) FROM admins WHERE ativo = 1) > 1;
```

Remover o último ativo também não pode apagar. Pessoa inativa pode ser removida mesmo que só haja uma ativa.

```sql
DELETE FROM admins
WHERE id = ?1
  AND (
    ativo = 0
    OR (SELECT COUNT(*) FROM admins WHERE ativo = 1) > 1
  );
```

Se `meta.changes` voltar 0, nada mudou: mostrar a frase da spec e não gravar auditoria de sucesso.

Reativar:

```sql
UPDATE admins
SET ativo = 1, atualizado_em = ?2
WHERE id = ?1 AND ativo = 0;
```

E-mail duplicado na inclusão: o `UNIQUE` falha; a página diz "Já existe uma pessoa com esse e-mail."

## Tabelas que a migração apaga

- `sessoes`
- `tentativas_login`
- `tentativas_login_ip`

Apagar `sessoes` antes de recriar `admins`, por causa da chave estrangeira.

## auditoria

A tabela e o `CHECK` de `acao` e `entidade` ficam como estão, para as linhas antigas (`login`, `logout`, `senha`, `sessao`) continuarem válidas. Código novo não insere `acao` `senha` nem `entidade` `sessao`, e não insere `login` nem `logout`.

| Campo | Regra nova |
| --- | --- |
| admin_id | id do membro que agiu |
| admin_email | e-mail da prova (ou do bypass local), já em minúsculas, igual ao e-mail da linha `admins` |
| acao | as mesmas de antes, menos as que o código novo não produz |
| resumo | até 300 caracteres, sem token, sem cabeçalho, sem e-mail de terceiro além do alvo da ação de equipe |

## O que não é tabela

- **Prova**: JWT conferido na visita. Não é persistido.
- **Cache de chaves**: memória do isolate. Não é D1 nem KV. O binding `SESSION` do KV permanece no `wrangler.jsonc` e continua sem uso; não remover o binding.
- **Cookie `__Host-cq_csrf`**: não é identidade e não tem linha no banco.

## Setup

Uma linha inicial por ambiente, via `wrangler d1 execute` com `scripts/seed-admin.sql` (local de desenvolvimento) ou `scripts/seed-e2e-admin.sql` (e2e). `INSERT OR IGNORE` no e-mail único. Não reativa quem já existe inativo. Não há página `/admin/setup`.
