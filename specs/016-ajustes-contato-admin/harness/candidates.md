# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | src/components/Cabecalho.astro:23-27 | code | helper Instagram duplicado | curated:E001 | 2026-12-19 |
| C002 | src/pages/contato.astro:12-15 | code | hrefInstagram incompleto | curated:E002 | 2026-12-19 |
| C003 | src/pages/catalogo/[codigo].astro:23-26 | code | reserva via WhatsApp | curated:E003 | 2026-12-19 |
| C004 | migrations/0001_init.sql:95-114 | schema | caes + CHECK transparencia | curated:E004 | 2026-12-19 |
| C005 | src/pages/admin/caes/novo.astro:31-71 | code | erros acumulados sem UI | curated:E005 | 2026-12-19 |
| C006 | scripts/seed-e2e.sql:5 | data | instagram_url NULL | curated:E006 | 2026-12-19 |
| C007 | src/components/BarrasMes.astro:16-23 | code | ordem sem transporte | curated:E007 | 2026-12-19 |
| C008 | src/pages/admin/livros/novo.astro | code | maxlength HTML sem teto no servidor | curated:E008 | 2026-12-19 |
