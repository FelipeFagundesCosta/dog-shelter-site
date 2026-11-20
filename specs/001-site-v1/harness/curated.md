# Curated Set

Cap: 25 entries. Importance: critical | high | medium | low.
When full, evict per `lowest-importance-first` and log the eviction in
observations.md. Findings are ≤ 2 sentences; details live behind the evidence link.

| ID | Importance | Finding | Source candidate | Evidence |
|----|------------|---------|------------------|----------|
| E001 | critical | Workers Free allows 100,000 requests/day and 10 ms CPU per invocation. Consistent overage is terminated with error 1102; infrequent overage has some flexibility. | C001 | E001 |
| E002 | critical | Requests to static assets are free and unlimited. Worker HTML invocations are not. | C002 | E002 |
| E003 | high | D1 Free: 5 million rows read/day, 100,000 rows written/day, 5 GB total, 10 databases, 500 MB each. | C003 | E003 |
| E004 | high | R2 Standard free tier is 10 GB-month, 1 million Class A, 10 million Class B, and egress is free. | C004 | E004 |
| E005 | critical | Astro 5 Cloudflare adapter exposes bindings at Astro.locals.runtime.env. Wrangler persist dir `X` matches adapter path `X/v3`. Workers need public/.assetsignore listing `_worker.js` and `_routes.json`. | C005 | E005 |
| E006 | critical | Astro 6 and 7 require Node.js 22.12 or newer. Astro 5 pairs with @astrojs/cloudflare 12. | C006 | E006 |
| E007 | critical | astro@5.18.2 engines accept Node ^20.3.0. @astrojs/cloudflare@12.6.13 peers astro ^5.7.0. | C007 | E007 |
| E008 | high | Vitest 5 and Lighthouse 13 need Node 22. Vitest 4.1.12 and lighthouse 12.8.2 still run on Node 20. ESLint 10 needs Node ^20.19.0. | C008 | E008 |
| E009 | high | Wrangler 4 removed `wrangler dev --local` because dev is already local. `d1 migrations apply --local --persist-to` remains the documented way to fill that directory. | C009 | E009 |
| E010 | medium | Independent write-ups say one PBKDF2 call above 100,000 iterations throws on production Workers and that 100,000 iterations cost about 20 ms. Not a Cloudflare doc. | C010 | E010 |
| E011 | high | Cache API entries stay in the datacenter that wrote them. TTL, not global purge, is what makes the 60 second budget. | C011 | E011 |
