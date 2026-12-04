# Data model: Site v1 do Cão Quixote

**Emenda 2026-11-21:** as seções `admins`, `sessoes`, `tentativas_login` e `tentativas_login_ip` abaixo descrevem o modelo antigo. O modelo vigente da equipe está em `specs/003-login-cloudflare-access/data-model.md`. A tabela `auditoria` permanece; a autoria nova é o e-mail da conta Google. Não apagar o histórico.

Banco: Cloudflare D1 (SQLite). Horários em texto ISO-8601 UTC (`YYYY-MM-DDTHH:MM:SSZ`). Exibição em `America/Sao_Paulo`. Dinheiro em centavos inteiros. A migração `migrations/0001_init.sql` deve criar exatamente estas tabelas. Textos de visitante são texto puro; a página escapa na renderização e usa `white-space: pre-line`. Proibido `set:html` com dado do banco.

## site_settings

Uma linha, `id = 1`, criada na migração.

| Campo | Regra |
| --- | --- |
| id | inteiro, sempre 1 |
| whatsapp_e164 | só dígitos, com DDI, ou NULL. Ex.: `5511999999999` |
| instagram_url | URL https ou NULL |
| email_publico | e-mail ou NULL |
| endereco | texto livre ou NULL |
| horario | texto livre ou NULL |
| pix_tipo | `cpf`, `email`, `telefone`, `aleatoria` ou NULL |
| pix_chave | coerente com o tipo, ou NULL. Os quatro campos PIX são todos NULL ou todos preenchidos |
| pix_nome | ASCII, sem acento, no máximo 25, ou NULL |
| pix_cidade | ASCII, sem acento, no máximo 15, ou NULL |
| doacao_passos | texto ou NULL |
| doacao_aceitos | texto ou NULL |
| doacao_recusados | texto ou NULL |
| doacao_entrega | texto ou NULL |
| atualizado_em | obrigatório |

NULL significa "não informado". A página não inventa valor.

## admins

| Campo | Regra |
| --- | --- |
| id | texto, UUID |
| nome | 2 a 80 caracteres |
| email | único, guardado em minúsculas, formato de e-mail |
| senha_hash | `pbkdf2-sha256$40000$<sal>$<hash>`, nunca a senha |
| ativo | 0 ou 1 |
| troca_obrigatoria | 0 ou 1 |
| temporaria_expira_em | ISO UTC ou NULL. Obrigatório quando `troca_obrigatoria = 1` |
| criado_em, atualizado_em | ISO UTC |

Não existe coluna de senha legível. Desativar o último `ativo = 1` é recusado pela própria sentença SQL (ver `contracts/auth.md`).

## sessoes

| Campo | Regra |
| --- | --- |
| id_hash | SHA-256 hex do id cru do cookie. Chave primária. O id cru não é gravado |
| admin_id | FK admins |
| csrf_token | 32 bytes em base64url |
| expira_em | agora + 12 horas no login e em cada renovação |
| ultimo_toque_em | ISO UTC. Só atualiza `expira_em` se este campo tiver mais de 1 hora |
| criado_em | ISO UTC |

## tentativas_login

Chave: `email` (minúsculas). Campos: `falhas` (inteiro), `janela_inicio` (ISO UTC), `bloqueado_ate` (ISO UTC ou NULL).

Cinco falhas com `janela_inicio` nos últimos 15 minutos gravam `bloqueado_ate = agora + 15 minutos` e zeram o processo na janela seguinte, depois do bloqueio. Sucesso zera a linha.

## tentativas_login_ip

Chave: `ip_hash` = SHA-256 hex de `ip + PASSWORD_PEPPER`. Não guardar IP cru (FR-030). Mesma janela, teto de 20 falhas em 15 minutos, bloqueio de 15 minutos. Defesa extra; a spec exige o limite por e-mail.

## sequencias

| nome | valor |
| --- | --- |
| livro | inteiro, começa em 0 |

O próximo código é `UPDATE sequencias SET valor = valor + 1 WHERE nome = 'livro' RETURNING valor` dentro do `batch` que insere o livro. Código visível: `CQ-` + número com pelo menos 4 dígitos (`padStart(4, "0")`). Número excluído não volta.

## livros

| Campo | Regra |
| --- | --- |
| id | UUID |
| codigo | único, `CQ-0001` |
| numero | único, inteiro da sequência |
| titulo, autor, genero | 1–160, 1–160 e 1–40 caracteres |
| titulo_norm, autor_norm, genero_norm | `norm()` aplicado na gravação |
| conservacao | `otimo`, `bom`, `regular`, `gasto` |
| preco_centavos | inteiro de 100 a 999999 |
| status | `disponivel`, `reservado`, `vendido` |
| publicado | 0 rascunho, 1 visível |
| capa_chave | chave R2 ou NULL |
| criado_em, atualizado_em | ISO UTC |

Índices: `(publicado, status, preco_centavos)` e `(publicado, genero_norm)`.

Alternativa da capa, quando não houver imagem: o título, num bloco visual. Não há coluna de alt separada: o alt é `Capa do livro {titulo}`.

## caes

| Campo | Regra |
| --- | --- |
| id | UUID |
| slug | único. `norm` do nome, hífens, mais os 8 primeiros caracteres do id |
| nome | 1–80 |
| historia | 1–5000 |
| custeado | 1–2000. O que a renda pagou |
| foto_chave | chave R2 ou NULL. Alt: `Foto de {nome}` |
| publicado | 0 ou 1 |
| disponivel_para_adocao | 0 ou 1, padrão 0. Emenda 2026-11-21: a coluna entra na migração `0003`, não nas migrações já aplicadas. Só o cão publicado com o valor 1 entra na conta "animais para adoção" e mostra a etiqueta. |
| ordem | inteiro, menor primeiro; empate por nome |
| criado_em, atualizado_em | ISO UTC |

## transparencia_itens

| Campo | Regra |
| --- | --- |
| id | UUID |
| ano | inteiro 2020–2100 |
| mes | inteiro 1–12 |
| categoria | `alimentacao`, `castracao`, `medicamentos`, `cuidados`, `outros` |
| descricao | 1–300 |
| valor_centavos | inteiro ≥ 1 |
| criado_em, atualizado_em | ISO UTC |

Não há tabela de mês. O mês existe se tiver ao menos um item. O total é `SUM(valor_centavos)` daquele ano+mês. Índice `(ano, mes)`.

Rótulos públicos: Alimentação, Gastos médicos, Medicamentos, Cuidados básicos, Outros. Emenda 2026-11-21 (005): o rótulo deixou de ser Castração. O código gravado dessa categoria continua `castracao`. A lista de códigos da coluna não muda.

## auditoria

| Campo | Regra |
| --- | --- |
| id | UUID |
| admin_id | UUID ou NULL se a conta sumiu |
| admin_email | e-mail no momento da ação |
| acao | `criar`, `editar`, `excluir`, `status`, `publicar`, `ocultar`, `login`, `logout`, `senha`, `equipe` |
| entidade | `livro`, `cao`, `transparencia`, `settings`, `admin`, `sessao` |
| entidade_id | id afetado ou NULL |
| resumo | até 300 caracteres, sem senha, sem hash, sem pepper, sem token |
| criado_em | ISO UTC |

Retenção: a leitura do painel mostra 24 meses. Um cron não cabe no plano (e não é obrigatório apagar no segundo 24). A query de leitura filtra `criado_em >= agora - 24 meses`. Limpeza física pode ser um comando documentado no quickstart, fora do pedido web.

Toda mutação de livro, cão, item, settings e equipe grava auditoria no mesmo `db.batch` da mudança.

## Transições do livro

```text
rascunho (publicado=0) → publicado
publicado → oculto (publicado=0) e de volta
disponivel → reservado → vendido
vendido → disponivel
reservado → disponivel
```

Status de venda e visibilidade são eixos separados. Reservar no site público não escreve nesta tabela.

## Relacionamentos

- sessão pertence a um admin
- auditoria aponta para um admin (e-mail copiado)
- livro, cão e item não referenciam pessoa visitante
- settings é singleton

## Volume

Até 500 livros, 100 cães, 36 meses com dezenas de itens, menos de 10 admins. Sem partição.
