# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | CHECK lists castracao and SQLite 3.45.1 rejects ALTER TABLE DROP CONSTRAINT, so a key rename is a table rebuild | re-read migrations/0001_init.sql:108-121 and ran sqlite3 :memory: ALTER TABLE ... DROP CONSTRAINT | verified | high | E001 | 2026-11-21 |
| V002 | Visible label is only CATEGORIA_LABEL.castracao, re-exported by transparencia.ts and used by BarrasMes and the admin select | re-read text.ts:41-47, transparencia.ts:1-43, BarrasMes.astro:16-50, admin transparencia/index.astro:61-66 | verified | high | E002 | 2026-11-21 |
| V003 | e2e row t2 is category castracao, description Castração (exemplo), 30000 cents; Mel's custeado is Castração e vacinas (exemplo) and must stay | re-read scripts/seed-e2e.sql:31-35 and scripts/seed-exemplo.sql:61-78 | verified | high | E003 | 2026-11-21 |
| V004 | Lucide 0.544.0 cross path in the plan matches the fetched SVG and is a stroke path, not a data URI | fetched https://unpkg.com/lucide-static@0.544.0/icons/cross.svg and compared the d attribute to contracts/categoria.md | verified | high | E004 | 2026-11-21 |
| V005 | dev:local runs seed:exemplo against .wrangler/state; Playwright global setup migrates .wrangler/e2e-state then runs seed-e2e.mjs | re-read scripts/dev-local.mjs:14-21, scripts/seed-exemplo.mjs:7-9, tests/e2e/global-setup.ts:20-31, scripts/seed-e2e.mjs:8-15 | verified | high | E005 | 2026-11-21 |
| V006 | src no longer contains the paid-castration indicator | ripgrep castrações pagas and castracoesPagas under src/ returned no matches | verified | high | E006 | 2026-11-21 |
| V007 | Node is v24.22.1 and package.json already exposes lint, typecheck, test, build, test:e2e | node -v and re-read package.json scripts | verified | high | E005 | 2026-11-21 |
