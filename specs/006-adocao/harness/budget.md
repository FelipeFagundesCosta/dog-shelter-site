# Harness Budget Ledger

## Mission
1. Confirmar, nas fontes do repositório, que a coluna de adoção já existe, que o texto de Sair perde na especificidade do CSS, que a folga de referência em Como doar livros é o colapso de 28 px, e que os seeds ainda não têm dois cães publicados disponíveis. Sem framework novo e sem migração.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 0 | 30 |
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
| 1 | inspect | migrations/0003_adocao.sql e 0001_init.sql | inspections 1 | yes |
| 2 | inspect | src/styles/global.css fantasma, any-link, barra admin | inspections 1 | yes |
| 3 | inspect | src/styles/global.css passo, par-caixas, cartao, megafone | inspections 1 | yes |
| 4 | inspect | scripts/seed-exemplo.sql | inspections 1 | yes |
| 5 | inspect | src/pages/sitemap.xml.ts | inspections 1 | yes |
| 6 | inspect | src/pages/index.astro rótulo | inspections 1 | yes |
| 7 | verify | contraste pêssego/marinho e pêssego/painel | verifications 1 | yes |
| 8 | verify | V001–V008 contra as leituras acima | verifications 7 | yes |
