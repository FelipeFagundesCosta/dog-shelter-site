# Harness Budget Ledger

## Mission
1. Confirmar, contra o código da CQ-012 no commit cf62603, o que o loop contínuo precisa mudar: paginação por folha, ausência de Anterior/Próximo, breakpoints (estante passa a 3 em 1024; cães permanecem 2 até 1199), CSP `style-src 'self'` diante de posicionamento por CSSOM, e se "Todos os cães ajudados" na home já é carrossel.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 3 | 27 |
| inspections | 40 | 8 | 32 |
| verifications | 20 | 9 | 11 |

Context render cap: 4000 tokens per iteration.

## Stop conditions
- Budget exhausted in any resource required for the next action.
- Marginal gain: 3 consecutive actions
  produced no new curated evidence.
- Mission answered AND every `critical` claim has a `verified` record.

## Action log
| # | Action | Target | Cost | New evidence? |
|---|--------|--------|------|---------------|
| 1 | inspect | src/pages/index.astro | inspections 1 | yes E001 |
| 2 | inspect | src/lib/carrossel.ts porPagina | inspections 1 | yes E002 |
| 3 | inspect | src/middleware.ts csp | inspections 1 | yes E003 |
| 4 | search | MDN style-src Violation cases | searches 1 | yes E004 |
| 5 | inspect | src/lib/impacto.ts SQL_ESTANTE_HOME | inspections 1 | yes E005 |
| 6 | search | package.json swiper embla keen | searches 1 | yes E006 |
| 7 | inspect | scripts/seed-e2e.sql | inspections 1 | yes E007 |
| 8 | inspect | scripts/seed-e2e.mjs e global-setup.ts | inspections 1 | yes E008 |
| 9 | inspect | migrations/0003_adocao.sql | inspections 1 | yes E009 |
| 10 | search | tsconfig strict | searches 1 | no (já era premissa) |
| 11 | inspect | specs/009 verification.md nota CSSOM | inspections 1 | yes E010 |
| 12 | verify | V001–V009 | verifications 9 | no (confirma o curado) |
