# Harness Budget Ledger

## Mission
1. Conferir, contra o código e a pasta design/ desta branch, as afirmações que mudariam o plano da fidelidade visual: tokens e fontes já instaladas, parâmetros do catálogo, ausência de coluna para os indicadores, CSP que exige script externo, dados de exemplo e rótulos que os testes atuais procuram.
2. CQ-004: decidir o contraste do autor nas capas laranja, o tamanho usado do cão-leitor e o miolo da capa mobile contra a paleta, o axe instalado, o CSS e os scripts do Figma — sem cor nova e sem trocar o arquivo da ilustração.
3. CQ-006: conferir, na fonte, por que a pílula de `/admin/livros/novo` fica `display: block` e por que o texto visível das quatro rotas sai em caixa-alta — sem trocar a pilha.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 0 | 30 |
| inspections | 40 | 8 | 32 |
| verifications | 20 | 20 | 0 |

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
| 10 | verify | V011 webp 314×400 | verifications 1 | yes |
| 11 | verify | V012 CSS do hero com width auto | verifications 1 | yes |
| 12 | verify | V013 nenhuma cor da paleta atinge 4,5:1 sobre #D35013 | verifications 1 | yes |
| 13 | verify | V014 axe 19px negrito é texto grande; 18px negrito não | verifications 1 | yes |
| 14 | verify | V015 login sem description | verifications 1 | yes |
| 15 | verify | V016 CQ-0002 é #D35013 sem foto | verifications 1 | yes |
| 16 | verify | V017 capa mobile não reduz padding nem esconde o autor | verifications 1 | yes |
| 17 | verify | V018 título da ficha sem Lilita | verifications 1 | yes |
| 18 | verify | V019 especificidade do CSS com escopo em novo.astro | verifications 1 | yes |
| 19 | verify | V020 text-transform da pílula vem de label | verifications 1 | yes |
