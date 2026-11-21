# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | migrations/0003_adocao.sql | file | coluna disponivel_para_adocao | curated:E001 | 2026-11-21 |
| C002 | src/styles/global.css:299-310 e :2342-2349 | file | especificidade do Sair | curated:E002 | 2026-11-21 |
| C003 | src/styles/global.css passo, par-caixas, cartao, megafone | file | folga de 28 px | curated:E003 | 2026-11-21 |
| C004 | scripts/seed-exemplo.sql:67 | file | só Mel e Bidu com marca | curated:E004 | 2026-11-21 |
| C005 | src/pages/sitemap.xml.ts | file | /adocao ausente | curated:E005 | 2026-11-21 |
| C006 | src/pages/index.astro:140 | file | rótulo animais atendidos | curated:E006 | 2026-11-21 |
| C007 | cálculo WCAG local | command | razões de contraste | curated:E007 | 2026-11-21 |
| C008 | src/components/CaoCard.astro | file | cartão já mostra foto, nome, história e etiqueta | curated:E008 | 2026-11-21 |
