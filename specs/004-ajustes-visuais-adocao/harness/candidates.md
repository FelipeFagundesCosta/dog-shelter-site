# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | src/styles/global.css | code | a:visited vs botão | curated:E001 | 2026-11-21 |
| C002 | src/styles/global.css :root | code | contraste dos tokens | curated:E002 | 2026-11-21 |
| C003 | doar-livros.astro + global.css | code | caixas sem grade | curated:E003 | 2026-11-21 |
| C004 | src/lib/impacto.ts | code | SQL castrações | curated:E004 | 2026-11-21 |
| C005 | migrations/0001_init.sql | code | caes sem a coluna | curated:E005 | 2026-11-21 |
| C006 | sqlite.org/lang_altertable.html | doc | ADD COLUMN CHECK | curated:E006 | 2026-11-21 |
| C007 | global.css nav + hero + card | code | causas do layout | curated:E007 | 2026-11-21 |
| C008 | scripts/seed-*.sql + testes | code | seeds e Castração | curated:E008 | 2026-11-21 |
