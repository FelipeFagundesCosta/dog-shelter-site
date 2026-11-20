# Compressed Observations

Append-only. Each entry ≤ 3 lines: what was done, what it yielded, what it
duplicates (if anything). Never paste raw tool output here.

- [O-001] Searched Workers, D1, R2, Astro and Actions quotas → free tier can host SSR HTML if images stay on R2 and assets stay static.
- [O-002] Inspected Astro 5 Cloudflare docs → bindings via Astro.locals.runtime.env; do not follow Astro 6 cloudflare:workers snippets.
- [O-003] npm engines check → Astro 6, Vitest 5 and Lighthouse 13 miss Node 20; pinned Astro 5.18.2, Vitest 4.1.12, Lighthouse 12.8.2.
- [O-004] PBKDF2 notes are secondary → 40,000 iterations chosen from the verified 10 ms CPU cap, not from the unverified 100,000 ceiling.
- [O-005] Refetch of Workers limits confirmed 10 ms and 1102. Also showed wrangler dev --local must leave the e2e command; plan corrected.
- [O-006] Mission answered: on-demand HTML, 30 s cache only in AMBIENTE=producao, D1 sessions, R2 public images, Astro 5 on Node 20.19.
