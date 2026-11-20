# Harness Budget Ledger

## Mission
1. Conferir, contra o código e a pasta design/ desta branch, as afirmações que mudariam o plano da fidelidade visual: tokens e fontes já instaladas, parâmetros do catálogo, ausência de coluna para os indicadores, CSP que exige script externo, dados de exemplo e rótulos que os testes atuais procuram.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 0 | 30 |
| inspections | 40 | 8 | 32 |
| verifications | 20 | 10 | 10 |

Context render cap: 4000 tokens per iteration.

## Stop conditions
- Budget exhausted in any resource required for the next action.
- Marginal gain: 3 consecutive actions
  produced no new curated evidence.
- Mission answered AND every `critical` claim has a `verified` record.

## Action log
| # | Action | Target | Cost | New evidence? |
|---|--------|--------|------|---------------|
| 1 | inspect | node_modules/@fontsource/nunito/800.css | inspections 1 | yes |
| 2 | inspect | node_modules/@fontsource/alegreya/400-italic.css | inspections 1 | yes |
| 3 | inspect | src/lib/catalogo.ts | inspections 1 | yes |
| 4 | inspect | src/middleware.ts | inspections 1 | yes |
| 5 | inspect | scripts/seed-exemplo.sql | inspections 1 | yes |
| 6 | inspect | src/layouts/Admin.astro | inspections 1 | yes |
| 7 | inspect | src/pages/admin/equipe/index.astro | inspections 1 | yes |
| 8 | inspect | specs/001-site-v1/data-model.md caes | inspections 1 | yes |
| 9 | verify | V001–V010 nas fontes acima e node -v | verifications 10 | yes |
