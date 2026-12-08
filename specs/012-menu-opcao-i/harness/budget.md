# Harness Budget Ledger

## Mission
1. Conferir no checkout `012-menu-opcao-i` (base `fe2bb09`) os fatos que mudam o desenho do cabeçalho: onde o cabeçalho público mora, por que `overflow-x` em `html`/`body` quebra o grude, o fallback sem JavaScript, o seed e2e do Instagram, os testes que ainda exigem o menu da CQ-016 e o isolamento do admin.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 4 | 26 |
| inspections | 40 | 8 | 32 |
| verifications | 20 | 12 | 8 |

Context render cap: 4000 tokens per iteration.

## Stop conditions
- Budget exhausted in any resource required for the next action.
- Marginal gain: 3 consecutive actions produced no new curated evidence.
- Mission answered AND every `critical` claim has a `verified` record.

## Action log
| # | Action | Target | Cost | New evidence? |
|---|--------|--------|------|---------------|
| 1 | search | import Cabecalho, overflow-x, README, frontend.json | searches 4 | yes |
| 2 | inspect | Publico, Admin, global.css, menu-sem-js, seed-e2e, Icone, menu.ts | inspections 8 | yes |
| 3 | verify | V001–V012 contra o arquivo, tentando achar um segundo import ou overflow em html | verifications 12 | yes |
