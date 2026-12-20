# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V-001 | Três helpers locais de Instagram; contato devolve valor cru sem @ | Re-read Cabecalho.astro:23-27, Rodape.astro:13-17, contato.astro:12-15 | verified | high | E001 E002 | 2026-12-19 |
| V-002 | Ficha reserva com whatsapp_e164 e urlReserva | Re-read catalogo/[codigo].astro:23-26 | verified | high | E003 | 2026-12-19 |
| V-003 | caes UNIQUE slug + CHECK tamanhos; transparencia CHECK sem transporte | Re-read migrations/0001_init.sql:95-114 | verified | high | E004 | 2026-12-19 |
| V-004 | Sem FK nem cao_id apontando para caes | rg REFERENCES caes / cao_id no repo | verified | high | E004 | 2026-12-19 |
| V-005 | Novo animal empurra erro e não renderiza div.erros | Re-read admin/caes/novo.astro:31-71 | verified | high | E005 | 2026-12-19 |
| V-006 | Edição ignora foto inválida (sem else) | Re-read admin/caes/[id].astro:22-28 | verified | high | E005 | 2026-12-19 |
| V-007 | Seed e2e instagram_url NULL | Re-read scripts/seed-e2e.sql:5 | verified | high | E006 | 2026-12-19 |
| V-008 | Barras ordem com 5 categorias | Re-read BarrasMes.astro:16 | verified | high | E007 | 2026-12-19 |
| V-009 | Livro novo POST não valida teto de tamanho | Re-read livros/novo.astro:28-29 | verified | high | E008 | 2026-12-19 |
| V-010 | POST transparencia não valida categoria contra a lista | Re-read admin/transparencia/index.astro:20-25 | verified | high | E007 | 2026-12-19 |
| V-011 | .autor-ficha está em 1.25rem | Re-read global.css:2318-2323 | verified | high | plan autor | 2026-12-19 |
| V-012 | wa.me no megafone home, doar-livros, contato e rodapé | rg wa.me em src/ | verified | high | E003 | 2026-12-19 |
