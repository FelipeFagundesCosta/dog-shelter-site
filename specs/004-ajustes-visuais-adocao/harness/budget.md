# Harness Budget Ledger

## Mission
1. Confirmar, contra o código e a paleta, a causa do texto ilegível dos botões, o desalinhamento das caixas e do fio do hero, e se a coluna nova de adoção cabe numa migração D1 sem reescrever as anteriores.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 1 | 29 |
| inspections | 40 | 8 | 32 |
| verifications | 20 | 8 | 12 |

Context render cap: 4000 tokens per iteration.

## Stop conditions
- Budget exhausted in any resource required for the next action.
- Marginal gain: 3 consecutive actions
  produced no new curated evidence.
- Mission answered AND every `critical` claim has a `verified` record.

Critical claims E001, E002, E004 and E005 have verified records V001, V002, V004 and V005. Mission answered for planning. Stop.

## Action log
| # | Action | Target | Cost | New evidence? |
|---|--------|--------|------|---------------|
| 1 | inspect | global.css button and layout rules | inspection | yes |
| 2 | inspect | doar-livros.astro, index.astro, LivroCard, Cabecalho | inspection | yes |
| 3 | inspect | impacto.ts, caes.ts, admin caes forms | inspection | yes |
| 4 | inspect | migrations/0001 and 0002 | inspection | yes |
| 5 | inspect | seed-exemplo.sql, seed-e2e.sql | inspection | yes |
| 6 | inspect | home-contato.spec.ts, transparencia.spec.ts | inspection | yes |
| 7 | search | sqlite.org/lang_altertable.html | search | yes |
| 8 | verify | V001–V008 against those primary sources | verification × 8 | yes |
