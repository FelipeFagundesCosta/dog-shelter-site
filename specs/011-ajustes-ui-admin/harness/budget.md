# Harness Budget Ledger

## Mission
1. Confirmar no código de `010-carrossel-setas-loop` (HEAD de partida `fce5bec`) o cookie CSRF, o UPDATE de configurações, o destino de Sair, as bordas de `/doar-livros` e a folga de `/transparencia`, para o plano não inventar comportamento.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 3 | 27 |
| inspections | 40 | 12 | 28 |
| verifications | 20 | 8 | 12 |

Context render cap: 4000 tokens per iteration.

## Stop conditions
- Budget exhausted in any resource required for the next action.
- Marginal gain: 3 consecutive actions produced no new curated evidence.
- Mission answered AND every `critical` claim has a `verified` record.

## Action log
| # | Action | Target | Cost | New evidence? |
|---|--------|--------|------|---------------|
| 1 | search | cookie, logout, UPDATE site_settings | searches 1 | yes |
| 2 | inspect | csrf.ts, middleware.ts, configuracoes.astro, Admin.astro | inspections 4 | yes |
| 3 | inspect | livros.ts, caes.ts, equipe.ts, wrangler vars | inspections 4 | yes |
| 4 | inspect | global.css bordas, doar-livros, transparencia, nav-cta | inspections 4 | yes |
| 5 | search | __Host-cq_csrf nos testes | searches 1 | yes |
| 6 | search | Origin / sticky | searches 1 | yes |
| 7 | verify | V001–V008 | verifications 8 | yes |
