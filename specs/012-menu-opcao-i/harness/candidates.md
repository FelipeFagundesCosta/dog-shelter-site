# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | src/layouts/Publico.astro | code | quem importa Cabecalho | curated:E001 | 2026-12-08 |
| C002 | src/styles/global.css | code | overflow-x e scroll-padding | curated:E002 | 2026-12-08 |
| C003 | public/menu-sem-js.css | code | fallback sem JS | curated:E003 | 2026-12-08 |
| C004 | scripts/seed-e2e.sql | code | instagram nulo no e2e | curated:E004 | 2026-12-08 |
| C005 | tests/e2e/cabecalho.spec.ts | test | vão de 56 px | curated:E005 | 2026-12-08 |
| C006 | tests/e2e/cq016-publico.spec.ts | test | Pix no menu depois de rolar | curated:E006 | 2026-12-08 |
| C007 | tests/e2e/design-fidelity.spec.ts | test | padding 15px 26px | curated:E007 | 2026-12-08 |
| C008 | tests/unit/faixa-nav.test.ts | test | margin-left 44px | curated:E008 | 2026-12-08 |
| C009 | src/layouts/Admin.astro | code | admin não usa o cabeçalho público | curated:E009 | 2026-12-08 |
| C010 | src/components/Icone.astro | code | path book diferente do mockup | curated:E010 | 2026-12-08 |
