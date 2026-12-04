# Harness Budget Ledger

## Mission
1. Confirmar, em fonte primária, como o Cloudflare Access assina a prova (cabeçalho, URL das chaves, iss, aud, exp, nbf, rotação) e por que o atalho `ctx.access` não serve a este Worker com assets estáticos, para o plano da feature 003 não depender de biblioteca pesada nem estourar 10 ms de CPU no plano gratuito.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 3 | 27 |
| inspections | 40 | 6 | 34 |
| verifications | 20 | 7 | 13 |

Context render cap: 4000 tokens per iteration.

## Stop conditions
- Budget exhausted in any resource required for the next action.
- Marginal gain: 3 consecutive actions produced no new curated evidence.
- Mission answered AND every `critical` claim has a `verified` record.

## Action log
| # | Action | Target | Cost | New evidence? |
|---|--------|--------|------|---------------|
| 1 | search | Cloudflare Access JWT validation docs | searches 1 | yes |
| 2 | search | Workers Free CPU 10 ms | searches 1 | yes |
| 3 | search | Access logout path and ctx.access static assets | searches 1 | yes |
| 4 | inspection | validating-json doc (fetched) | inspections 1 | yes |
| 5 | inspection | Workers limits / pricing snippets | inspections 1 | yes |
| 6 | inspection | session-management logout snippet | inspections 1 | yes |
| 7 | inspection | ctx.access limitations snippet | inspections 1 | yes |
| 8 | inspection | workers/runtime-apis/web-crypto supported algorithms | inspections 1 | yes |
| 9 | inspection | wrangler.jsonc assets and .dev.vars key names | inspections 1 | yes |
| 10 | verify | V001 JWT header, certs, iss | verifications 1 | no (confirms E001) |
| 11 | verify | V002 ctx.access and assets binding | verifications 1 | no |
| 12 | verify | V003 CPU 10 ms | verifications 1 | no |
| 13 | verify | V004 logout path | verifications 1 | no |
| 14 | verify | V005 aud array and key URL | verifications 1 | no |
| 15 | verify | V006 WebCrypto RSASSA | verifications 1 | yes (E007) |
| 16 | verify | V007 pepper source is .dev.vars | verifications 1 | yes (E008) |
