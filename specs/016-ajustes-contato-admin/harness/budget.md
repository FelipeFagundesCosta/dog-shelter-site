# Harness Budget Ledger

## Mission
1. Confirmar no código e no schema atuais como montar a URL do Instagram, como a tabela `caes` e o CHECK de `transparencia_itens` estão definidos, e quais CTAs ainda apontam para `wa.me`.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 8 | 22 |
| inspections | 40 | 18 | 22 |
| verifications | 20 | 12 | 8 |

Context render cap: 4000 tokens per iteration.

## Stop conditions
- Budget exhausted in any resource required for the next action.
- Marginal gain: 3 consecutive actions produced no new curated evidence.
- Mission answered AND every `critical` claim has a `verified` record.

## Action log
| # | Action | Target | Cost | New evidence? |
|---|--------|--------|------|---------------|
| 1 | inspect | Cabecalho/Rodape/contato Instagram helpers | 1 inspection | yes |
| 2 | inspect | catalogo ficha, LivroCard, ComoComprar, megafone | 1 inspection | yes |
| 3 | inspect | migrations 0001 e 0003 | 1 inspection | yes |
| 4 | inspect | admin caes novo/editar | 1 inspection | yes |
| 5 | search | FROM caes / wa.me / instagramHref | 1 search | yes |
| 6 | inspect | seed-e2e.sql instagram NULL | 1 inspection | yes |
| 7 | inspect | BarrasMes ordem categorias | 1 inspection | yes |
| 8 | inspect | livros novo maxlength vs servidor | 1 inspection | yes |
| 9 | verify | V-001..V-012 contra fonte primária | 12 verifications | yes |

