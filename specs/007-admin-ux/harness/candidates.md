# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | src/styles/global.css | code | campo leaks onto checkbox | curated:E002 | 2026-11-21 |
| C002 | src/pages/admin/livros/novo.astro | code | scoped width 100% | curated:E003 | 2026-11-21 |
| C003 | src/middleware.ts | code | CSP blocks new data SVG | curated:E004 | 2026-11-21 |
| C004 | tests/e2e/design-fidelity.spec.ts | test | pill contract | curated:E005 | 2026-11-21 |
| C005 | scripts/seed-e2e.sql | data | suite counts | curated:E006 | 2026-11-21 |
| C006 | src/lib/impacto.ts | code | COUNT as n | curated:E007 | 2026-11-21 |
| C007 | node_modules/astro | code | scoped specificity | curated:E009 | 2026-11-21 |
| C008 | src/pages/admin/index.astro | code | duplicate menu | curated:E001 | 2026-11-21 |
