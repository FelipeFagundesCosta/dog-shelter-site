# Harness Budget Ledger

## Mission
1. Confirmar, contra o código e a suíte atuais, o que a spec 007 afirma sobre o miolo do painel, o vazamento do visual de campo para checkbox, a pílula de arquivo, a CSP, as contagens do exemplo e a ausência de dependência nova.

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
| 1 | search | COUNT(*) and data-astro-cid | searches 2 | yes |
| 2 | inspect | global.css, middleware, seeds, impacto, novo.astro, pill test | inspections 8 | yes |
| 3 | verify | V001–V009 | verifications 9 | yes; V009 unverifiable |
