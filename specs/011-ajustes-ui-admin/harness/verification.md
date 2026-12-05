# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | cookieCsrf sempre usa __Host-cq_csrf e Secure, sem ramo por ambiente | releitura de src/lib/auth/csrf.ts:1-18 e busca de outras emissões | verified | high | E001 | 2026-12-03 |
| V002 | O UPDATE de configurações tem maior índice 15 e 14 valores | contagem dos `?N` e dos argumentos de bind em configuracoes.astro:51-71 | verified | high | E002 | 2026-12-03 |
| V003 | Livros (13), cães (10) e equipe (2) já coincidem índice e valores | releitura dos UPDATEs e dos bind | verified | high | E003 | 2026-12-03 |
| V004 | O único Sair visível aponta para /cdn-cgi/access/logout | releitura de Admin.astro:39 e dos dois expects de href | verified | high | E004 | 2026-12-03 |
| V005 | wrangler dev sem env é local; preview e producao são os outros envs | releitura só das chaves AMBIENTE em wrangler.jsonc | verified | high | E005 | 2026-12-03 |
| V006 | identidadeBypass recusa preview e producao | releitura de acesso.ts:65-71 | verified | high | E006 | 2026-12-03 |
| V007 | Não existe checagem de Origin com host fixo para afrouxar ou apertar | busca em src; tentativa de achar allowlist não achou | verified | high | E007 | 2026-12-03 |
| V008 | Transparência já declara padding-block 48px inline, igual ao número de Como doar | releitura do style e de .pagina-doar-livros; o sintoma “colado” não é ausência desse número no fonte | verified | high | E008 | 2026-12-03 |
