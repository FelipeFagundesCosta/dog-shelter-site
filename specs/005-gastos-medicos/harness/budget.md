# Harness Budget Ledger

## Mission
1. Decidir se a categoria de gasto troca só o rótulo visível ou também a chave interna, e qual ícone acompanha o nome Gastos médicos, sem recriar a tabela de lançamentos.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 3 | 27 |
| inspections | 40 | 5 | 35 |
| verifications | 20 | 7 | 13 |

Context render cap: 4000 tokens per iteration.

## Stop conditions
- Budget exhausted in any resource required for the next action.
- Marginal gain: 3 consecutive actions
  produced no new curated evidence.
- Mission answered AND every `critical` claim has a `verified` record.

Critical claims E001 and E002 have verified records V001 and V002. Mission answered: keep the key `castracao`, change the visible label, use the Lucide cross path. Stop.

## Action log
| # | Action | Target | Cost | New evidence? |
|---|--------|--------|------|---------------|
| 1 | inspect | migrations/0001_init.sql CHECK and index | inspection | yes |
| 2 | search | sqlite3 3.45.1 DROP CONSTRAINT | search | yes |
| 3 | inspect | text.ts, transparencia.ts, BarrasMes, admin select | inspection | yes |
| 4 | inspect | seed-e2e.sql and seed-exemplo.sql | inspection | yes |
| 5 | search | unpkg lucide-static 0.544.0 cross.svg | search | yes |
| 6 | inspect | dev-local.mjs, seed-exemplo.mjs, global-setup.ts, seed-e2e.mjs | inspection | yes |
| 7 | inspect | Icone.astro shell and transparencia.spec.ts | inspection | yes |
| 8 | search | rg castrações pagas in src | search | yes |
| 9 | verify | V001–V007 against those primary sources | verification × 7 | yes |
