# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: A home monta três carrosséis, e "Todos os cães ajudados" é um deles.
- Source: src/pages/index.astro
- Locator: Carrossel class carrossel-estante, carrossel-destaque, carrossel-caes
- Excerpt: "Todos os cães ajudados" then Carrossel modo faixa carrossel-caes
- Supports: spec.md FR-001 / mission #1

## E002
- Claim: porPagina devolve 2 em 1024 px e 3 só a partir de 1200.
- Source: src/lib/carrossel.ts
- Locator: function porPagina
- Excerpt: "if (largura < 1200) return 2; return 3"
- Supports: plan.md vagas dos cães / mission #1

## E003
- Claim: A CSP é style-src 'self', sem unsafe-inline.
- Source: src/middleware.ts
- Locator: function csp
- Excerpt: "style-src 'self'"
- Supports: plan.md Constraints / mission #1

## E004
- Claim: Atribuir uma propriedade em element.style não é bloqueado; cssText e setAttribute("style") são.
- Source: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/style-src
- Locator: section Violation cases
- Excerpt: "set directly on the element's style property will not be blocked"
- Supports: research.md decisão 5 / plan.md setProperty

## E005
- Claim: A estante da home lista no máximo 8 livros disponíveis.
- Source: src/lib/impacto.ts
- Locator: SQL_ESTANTE_HOME
- Excerpt: "status = 'disponivel' ORDER BY numero DESC LIMIT 8"
- Supports: spec.md Assumptions / data-model.md

## E006
- Claim: Não há Swiper, Embla nem Keen nas dependências.
- Source: package.json
- Locator: dependencies e devDependencies
- Excerpt: "astro, vitest, @playwright/test; nenhuma lib de carrossel"
- Supports: plan.md Primary Dependencies

## E007
- Claim: O seed de e2e deixa 4 livros disponíveis e o cartaz com Rex e Nina.
- Source: scripts/seed-e2e.sql
- Locator: INSERT livros e UPDATE caes disponivel c1 e c3
- Excerpt: "Quixote disponivel; O Cortiço reservado; c1 e c3 adocao"
- Supports: contracts/home.md ordem do seed

## E008
- Claim: O script de e2e só aplica seed-e2e.sql, sem um segundo lote de livros.
- Source: scripts/seed-e2e.mjs
- Locator: execSync wrangler --file scripts/seed-e2e.sql
- Excerpt: "wrangler d1 execute DB --file scripts/seed-e2e.sql"
- Supports: contracts/home.md

## E009
- Claim: A coluna disponivel_para_adocao nasce 0.
- Source: migrations/0003_adocao.sql
- Locator: ADD COLUMN
- Excerpt: "INTEGER NOT NULL DEFAULT 0"
- Supports: data-model.md cartaz Rex e Nina

## E010
- Claim: A pesquisa da CQ-012 evitou element.style sem testar o CSSOM.
- Source: specs/009-carrossel-refino/harness/verification.md
- Locator: nota após a tabela
- Excerpt: "Não se depende de um teste de CSSOM"
- Supports: research.md decisão 5
