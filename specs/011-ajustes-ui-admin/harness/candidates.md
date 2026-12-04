# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | src/lib/auth/csrf.ts | code | cookie sempre __Host- e Secure | curated:E001 | 2026-12-03 |
| C002 | src/pages/admin/configuracoes.astro | code | UPDATE ?2–?15 com 14 binds | curated:E002 | 2026-12-03 |
| C003 | src/lib/livros.ts, caes.ts, equipe.ts | code | outros UPDATEs já têm ?1 | curated:E003 | 2026-12-03 |
| C004 | src/layouts/Admin.astro | code | Sair aponta para Access | curated:E004 | 2026-12-03 |
| C005 | wrangler.jsonc vars | config | AMBIENTE local / preview / producao | curated:E005 | 2026-12-03 |
| C006 | src/lib/auth/acesso.ts | code | bypass só no local | curated:E006 | 2026-12-03 |
| C007 | src grep Origin | code | sem checagem de host fixo | curated:E007 | 2026-12-03 |
| C008 | global.css + páginas | code | bordas e padding 48px | curated:E008 | 2026-12-03 |
| C009 | tests/e2e/admin-livros.spec.ts | test | espera cookie __Host- e Secure | curated:E009 | 2026-12-03 |
| C010 | middleware.ts | code | reemite cookie se o request não trouxe | inspected | 2026-12-03 |
