# Harness Budget Ledger

## Mission
1. Confirmar, contra o código da CQ-011 no commit 9976da0, o que o refino precisa mudar: barra nativa, botões Anterior/Próximo/Pausar, fatia de cartão, intervalo único de 5 s, e o grito do megafone a 22 px em 390 px. Confirmar que a CSP bloqueia estilo inline e que o caso de zero adotáveis não desenha o cartaz.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 2 | 28 |
| inspections | 40 | 6 | 34 |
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
| 1 | search | package.json por Swiper/Embla/Keen | searches 1 | sim (E007) |
| 2 | search | seed-e2e.sql por status disponivel | searches 1 | sim (E005) |
| 3 | inspection | global.css faixa e grito | inspections 1 | sim (E001) |
| 4 | inspection | Carrossel.astro barra | inspections 1 | sim (E002) |
| 5 | inspection | index.astro filtro do cartaz | inspections 1 | sim (E003) |
| 6 | inspection | middleware.ts csp | inspections 1 | sim (E004) |
| 7 | inspection | Clock.fastForward | inspections 1 | sim (E006) |
| 8 | inspection | INTERVALO_MS | inspections 1 | sim (E008) |
| 9 | verify | V001–V009 | verifications 9 | sim (V005 refutou a conta de 8 livros) |
