# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | node_modules/@fontsource/nunito/800.css | file | fonte 800 | curated:E001 | 2026-11-20 |
| C002 | node_modules/@fontsource/alegreya/400-italic.css | file | itálico | curated:E002 | 2026-11-20 |
| C003 | src/lib/catalogo.ts | file | parâmetros e ORDER BY | curated:E003 | 2026-11-20 |
| C004 | src/middleware.ts | file | CSP | curated:E004 | 2026-11-20 |
| C005 | scripts/seed-exemplo.sql | file | números de exemplo | curated:E005 | 2026-11-20 |
| C006 | src/layouts/Admin.astro | file | h1 duplicado | curated:E006 | 2026-11-20 |
| C007 | src/pages/admin/equipe/index.astro | file | botões sem classe | curated:E007 | 2026-11-20 |
| C008 | specs/001-site-v1/data-model.md | file | caes.custeado texto | curated:E008 | 2026-11-20 |
| C009 | design/design-spec.md | file | contraste sobre #D35013 | curated:E011 | 2026-11-20 |
| C010 | public/brand/cao-lendo.webp | file | bitmap 314×400 | curated:E009 | 2026-11-20 |
| C011 | node_modules/axe-core/axe.js | file | limiar de texto grande | curated:E012 | 2026-11-20 |
| C012 | dist/_astro/novo.CYaDvddN.css | file | especificidade da pílula | curated:E014 | 2026-11-21 |
| C013 | src/styles/global.css | file | text-transform de label | curated:E015 | 2026-11-21 |
