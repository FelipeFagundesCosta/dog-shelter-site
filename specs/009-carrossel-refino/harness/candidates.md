# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | src/styles/global.css | code | flex 30/46/85 e grito 22 px | curated:E001 | 2026-11-22 |
| C002 | src/components/Carrossel.astro | code | botões Anterior, Próximo, Pausar | curated:E002 | 2026-11-22 |
| C003 | src/pages/index.astro | code | filtro do cartaz | curated:E003 | 2026-11-22 |
| C004 | src/middleware.ts | code | CSP style-src | curated:E004 | 2026-11-22 |
| C005 | scripts/seed-e2e.sql | code | quantos livros e cães o e2e mostra | curated:E005 | 2026-11-22 |
| C006 | playwright-core types Clock | code | fastForward dispara o timer uma vez | curated:E006 | 2026-11-22 |
| C007 | package.json | code | sem biblioteca de carrossel | curated:E007 | 2026-11-22 |
| C008 | src/lib/carrossel.ts | code | INTERVALO_MS 5000 | curated:E008 | 2026-11-22 |
