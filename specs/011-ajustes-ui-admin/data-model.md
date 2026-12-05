# Data Model: CQ-016

Não há entidade nova nem migração. O que muda é política, uma régua visual e a numeração de um UPDATE já existente.

## Política do cookie de confirmação

| Ambiente | Esquema | Nome | Secure | Prefixo __Host- |
|----------|---------|------|--------|-----------------|
| local | http: | `cq_csrf` | não | não |
| local | https: | `__Host-cq_csrf` | sim | sim |
| preview | http: ou https: | `__Host-cq_csrf` | sim | sim |
| producao | https: | `__Host-cq_csrf` | sim | sim |

Atributos fixos: `HttpOnly`, `SameSite=Lax`, `Path=/`, `Max-Age=43200`. Sem `Domain`.

Leitura: o nome da linha correspondente ao ambiente e ao esquema da requisição. Limpeza (Sair): `Max-Age=0` nos dois nomes. O cookie `__Host-` limpo continua com `Secure` e `Path=/`.

## Destino de Sair

| Ambiente | Location do 303 |
|----------|-----------------|
| local | `/` |
| preview | `/` |
| producao | `/cdn-cgi/access/logout` |
| qualquer outro | `/` |

O atalho `identidadeBypass` não muda de regra: só devolve e-mail quando o ambiente é `local`, o header de ignorar não é `1` e o e-mail de bypass é válido. Não há tabela de sessão nova.

## Token de borda

| Token | Valor | Onde vale |
|-------|-------|-----------|
| `--borda-card` | `2px` | Só os cinco cards dentro de `.pagina-doar-livros` |

Fora dessa página, `.megafone-box`, `.passo-card`, `.caixa-aceita`, `.caixa-recusa` e `.cartao` permanecem como estão.

## Régua de seção

| Campo | Valor |
|-------|-------|
| margin-top | 32px |
| padding-top | 16px |
| border-top | 1px solid `var(--marinho)` (`#0f2a48`) |

Uma regra CSS para `.secao-seguinte` e para `form.config-secoes > h2:not(:first-of-type)`.

## Gravação de site_settings

Um único registro `id = 1`. O UPDATE nomeia 14 parâmetros contíguos, nesta ordem:

1. whatsapp_e164
2. instagram_url
3. email_publico
4. endereco
5. horario
6. pix_tipo
7. pix_chave
8. pix_nome
9. pix_cidade
10. doacao_passos
11. doacao_aceitos
12. doacao_recusados
13. doacao_entrega
14. atualizado_em

`id` não é parâmetro. Nenhum campo novo.

## Página de recusa do formulário

Não é registro. É uma resposta 403 com título, parágrafo e um link. O href do link é o pathname do envio quando ele começa com `/admin` e não é `/admin/sair`; caso contrário é `/admin`.
