# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | migrations/0001_init.sql, migrations/0003_adocao.sql | schema | colunas de caes | curated:E001 | 2026-11-22 |
| C002 | package.json | manifest | biblioteca de carrossel | curated:E002 | 2026-11-22 |
| C003 | src/lib/impacto.ts | code | limites SQL da home | curated:E003 | 2026-11-22 |
| C004 | src/middleware.ts | code | CSP | curated:E004 | 2026-11-22 |
| C005 | node_modules/playwright-core/types/types.d.ts | types | page.clock | curated:E005 | 2026-11-22 |
| C006 | src/styles/global.css | code | cartão de livro em linha | curated:E006 | 2026-11-22 |
| C007 | scripts/seed-exemplo.sql, scripts/seed-e2e.sql | fixture | marcas de adoção | curated:E007 | 2026-11-22 |
| C008 | src/styles/global.css :root | token | contraste | curated:E008 | 2026-11-22 |
