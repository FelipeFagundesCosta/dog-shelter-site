# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | migrations/0001_init.sql | code | CHECK da categoria | curated:E001 | 2026-11-21 |
| C002 | sqlite3 3.45.1 :memory: | command | ALTER DROP CONSTRAINT | curated:E001 | 2026-11-21 |
| C003 | src/lib/text.ts + transparencia.ts + BarrasMes + admin | code | mapa único do rótulo | curated:E002 | 2026-11-21 |
| C004 | scripts/seed-e2e.sql + seed-exemplo.sql | code | descrições visíveis | curated:E003 | 2026-11-21 |
| C005 | unpkg lucide-static 0.544.0 cross.svg | url | path da cruz | curated:E004 | 2026-11-21 |
| C006 | scripts/dev-local.mjs + tests/e2e/global-setup.ts | code | qual seed cada modo usa | curated:E005 | 2026-11-21 |
| C007 | src/ grep castrações pagas | code | indicador já removido | curated:E006 | 2026-11-21 |
