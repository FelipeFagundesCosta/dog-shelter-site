# Harness Budget Ledger

## Mission
1. Confirmar no cabeçalho atual como «Ir para a estante» pode compartilhar o visual de «Quero doar livros» sem quebrar os seletores exigidos pelos testes da CQ-018, e como um único link fica na coluna direita no computador e em primeiro no menu do celular.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 2 | 28 |
| inspections | 40 | 6 | 34 |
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
| 1 | SEARCH | class="btn-faixa-livros" in CQ-018 unit test | searches 1 | yes |
| 2 | SEARCH | nav-livros-mobile vs doar-ancora slice | searches 1 | yes |
| 3 | INSPECT | botoes-contraste regex against grouped CSS | inspections 1 | yes |
| 4 | INSPECT | faixa-nav.test.ts grid string | inspections 1 | yes |
| 5 | INSPECT | global.css faixa button and compact Doar | inspections 1 | yes |
| 6 | INSPECT | Cabecalho.astro ativo() | inspections 1 | yes |
| 7 | INSPECT | WCAG luminance of #D35013 | inspections 1 | yes |
| 8 | INSPECT | overflow-x in global.css | inspections 1 | yes |
| 9 | VERIFY | V001–V008 | verifications 8 | yes |
