# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | src/pages/index.astro | code | três carrosséis na home | curated:E001 | 2026-12-01 |
| C002 | src/lib/carrossel.ts | code | porPagina em 1024 | curated:E002 | 2026-12-01 |
| C003 | src/middleware.ts | code | CSP style-src | curated:E003 | 2026-12-01 |
| C004 | MDN style-src | doc | CSSOM vs cssText | curated:E004 | 2026-12-01 |
| C005 | src/lib/impacto.ts | code | LIMIT 8 | curated:E005 | 2026-12-01 |
| C006 | package.json | code | sem lib de carrossel | curated:E006 | 2026-12-01 |
| C007 | specs/009 harness verification | doc | CSSOM não medido na CQ-012 | curated:E007 | 2026-12-01 |
| C008 | scripts/seed-e2e.sql | code | 4 livros e Rex/Nina | inspected | 2026-12-01 |
| C009 | scripts/seed-e2e.mjs | code | só aplica o sql | inspected | 2026-12-01 |
