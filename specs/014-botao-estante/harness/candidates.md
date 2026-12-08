# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | tests/unit/cabecalho-cores-cq018.test.ts | test | exact class string of the faixa button | curated:E001 | 2026-12-08 |
| C002 | tests/unit/cabecalho-cores-cq018.test.ts | test | source order of mobile heart vs doar anchor | curated:E002 | 2026-12-08 |
| C003 | tests/unit/botoes-contraste.test.ts | test | regex allows grouped .btn-faixa-livros | curated:E003 | 2026-12-08 |
| C004 | tests/unit/faixa-nav.test.ts | test | 1fr auto 1fr grid string | curated:E004 | 2026-12-08 |
| C005 | src/styles/global.css | code | 36px / 19px shared by faixa and Doar | curated:E005 | 2026-12-08 |
| C006 | src/components/Cabecalho.astro | code | ativo() prefix match | curated:E006 | 2026-12-08 |
| C007 | WCAG sRGB math | calc | contrast 4.26:1 | curated:E007 | 2026-12-08 |
| C008 | src/styles/global.css | code | overflow-x not on html/body | curated:E008 | 2026-12-08 |
