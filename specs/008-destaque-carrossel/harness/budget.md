# Harness Budget Ledger

## Mission
1. Confirmar, contra o código e o schema atuais, que o destaque e os dois carrosséis da home cabem no Astro/CSS já existentes, sem biblioteca de carrossel, sem coluna nova em `caes` e sem violar a CSP (`style-src 'self'`, sem `data:`).

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 3 | 27 |
| inspections | 40 | 5 | 35 |
| verifications | 20 | 8 | 12 |

Context render cap: 4000 tokens per iteration.

## Stop conditions
- Budget exhausted in any resource required for the next action.
- Marginal gain: 3 consecutive actions
  produced no new curated evidence.
- Mission answered AND every `critical` claim has a `verified` record.

## Action log
| # | Action | Target | Cost | New evidence? |
|---|--------|--------|------|---------------|
| 1 | search | package.json por biblioteca de carrossel | searches 1 | sim (E002) |
| 2 | search | migrations por colunas inexistentes | searches 1 | sim (E001) |
| 3 | search | seeds pelos UPDATE da marca | searches 1 | sim (E007) |
| 4 | inspection | src/lib/impacto.ts | inspections 1 | sim (E003) |
| 5 | inspection | interface Clock do Playwright | inspections 1 | sim (E005) |
| 6 | inspection | src/middleware.ts csp | inspections 1 | sim (E004) |
| 7 | inspection | global.css cartão de livro | inspections 1 | sim (E006) |
| 8 | inspection | :root e razão de contraste | inspections 1 | sim (E008) |
| 9 | verify | V001–V008 contra a fonte primária | verifications 8 | não (confirma o curado) |
