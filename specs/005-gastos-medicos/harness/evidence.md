# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: The ledger CHECK allows castracao and SQLite 3.45.1 cannot drop that constraint in place.
- Source: migrations/0001_init.sql:112-121; command sqlite3 3.45.1
- Locator: CREATE TABLE transparencia_itens categoria IN
- Excerpt: "categoria IN alimentacao castracao medicamentos cuidados outros; DROP CONSTRAINT syntax error"
- Supports: spec.md FR-005 / plan.md Decision chave / mission #1

## E002
- Claim: The visible category name is only CATEGORIA_LABEL.castracao, re-exported and rendered by bars and the admin select.
- Source: src/lib/text.ts:41-47; src/lib/transparencia.ts:43; src/components/BarrasMes.astro:16-19; src/pages/admin/transparencia/index.astro:62-65
- Locator: CATEGORIA_LABEL castracao Castração; Object.entries option
- Excerpt: "castracao Castração; barras ordem castracao scissors; select maps entries"
- Supports: plan.md Summary / spec.md FR-001

## E003
- Claim: Suite line t2 shows Castração (exemplo) at 30000 cents; Mel's funded-care text is a different sentence.
- Source: scripts/seed-e2e.sql:34; scripts/seed-exemplo.sql:62
- Locator: INSERT t2; Mel custeado
- Excerpt: "t2 castracao Castração exemplo 30000; Mel Castração e vacinas"
- Supports: spec.md FR-007 FR-008

## E004
- Claim: Lucide static 0.544.0 cross icon is one stroke path that fits the existing 24px icon shell.
- Source: https://unpkg.com/lucide-static@0.544.0/icons/cross.svg
- Locator: svg.lucide-cross path d
- Excerpt: "M4 9a2 2 0 0 0-2 2v2 viewBox 0 0 24 24 stroke-width 2"
- Supports: contracts/categoria.md Ícone / plan.md Decision cruz

## E005
- Claim: dev:local seeds the long example; Playwright seeds the suite database after migrations.
- Source: scripts/dev-local.mjs:14-15; tests/e2e/global-setup.ts:20-31; scripts/seed-e2e.mjs:8-11
- Locator: npm run seed:exemplo; node scripts/seed-e2e.mjs
- Excerpt: "dev-local seed:exemplo; global-setup migrations then seed-e2e.mjs"
- Supports: quickstart.md exemplo longo

## E006
- Claim: The paid-castration indicator string is already gone from src.
- Source: ripgrep src/ pattern castrações pagas and castracoesPagas
- Locator: src/ no matches
- Excerpt: "no matches in src for castrações pagas"
- Supports: spec.md FR-009
