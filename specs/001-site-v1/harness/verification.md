# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | Workers Free: 100,000 requests/day and 10 ms CPU, error 1102 when consistently over | Re-fetched https://developers.cloudflare.com/workers/platform/limits/ and read the Account plan, CPU time, and Daily requests sections | verified | high | E001 | 2026-11-20 |
| V002 | Static asset requests are free and unlimited | Read the Workers pricing table footnote 3 on the official pricing page returned in this session | verified | high | E002 | 2026-11-20 |
| V003 | D1 Free is 5 million row reads/day and 100,000 row writes/day | Read the official D1 pricing table in this session | verified | high | E003 | 2026-11-20 |
| V004 | R2 free tier is 10 GB-month with free egress | Read the official R2 pricing free-tier table in this session | verified | high | E004 | 2026-11-20 |
| V005 | Astro 5 adapter exposes Astro.locals.runtime.env, persist path adds /v3, and Workers need .assetsignore | Read https://v5.docs.astro.build/en/guides/integrations-guide/cloudflare/ sections Cloudflare runtime, platformProxy, Routing on Cloudflare Workers | verified | high | E005 | 2026-11-20 |
| V006 | Astro 6/7 require Node 22.12; Astro 5 is the Node 20 line | Read the Node.js requirements section of the Cloudflare Astro guide and npm engines for astro@5.18.2 | verified | high | E006 | 2026-11-20 |
| V007 | Vitest 4.1.12 and Lighthouse 12.8.2 run on Node 20; Vitest 5 and Lighthouse 13 do not; ESLint 10 needs 20.19 | npm view engines for those exact versions | verified | high | E008 | 2026-11-20 |
| V008 | `wrangler dev --local` is not the Wrangler 4 command | Read the deprecations page: `--local` on `wrangler dev` is unnecessary. Plan text that included the flag was corrected before tasks | verified | high | E009 | 2026-11-20 |
| V009 | A single PBKDF2 call cannot exceed 100,000 iterations on production Workers | No Cloudflare primary doc located; only secondary measurements. Design does not depend on this ceiling: 40,000 iterations is justified by the verified 10 ms CPU limit | unverifiable | medium | E010 | 2026-11-20 |
| V010 | Cache API entries do not replicate across datacenters | Read the Cache API background note on the official runtime docs | verified | high | E011 | 2026-11-20 |
| V011 | There is no existing application in the repo to extend | Repo listing and docs/contexto.md: project initialized, no production feature | verified | high | E012 | 2026-11-20 |
| V012 | ci.yml currently sets node-version 20 and runs scripts/gates.sh | Read .github/workflows/ci.yml in the repo | verified | high | E013 | 2026-11-20 |
