# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | https://developers.cloudflare.com/workers/platform/limits/ | doc | Workers free CPU and requests | curated:E001 | 2026-11-20 |
| C002 | https://developers.cloudflare.com/workers/platform/pricing/ | doc | static assets unbilled | curated:E002 | 2026-11-20 |
| C003 | https://developers.cloudflare.com/d1/platform/pricing/ | doc | D1 free quotas | curated:E003 | 2026-11-20 |
| C004 | https://developers.cloudflare.com/r2/pricing/ | doc | R2 free tier | curated:E004 | 2026-11-20 |
| C005 | https://v5.docs.astro.build/en/guides/integrations-guide/cloudflare/ | doc | Astro 5 runtime API | curated:E005 | 2026-11-20 |
| C006 | https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/ | doc | Astro major vs Node | curated:E006 | 2026-11-20 |
| C007 | npm registry astro@5.18.2 engines | registry | Node 20 support | curated:E007 | 2026-11-20 |
| C008 | npm registry vitest eslint lighthouse | registry | tool Node floors | curated:E008 | 2026-11-20 |
| C009 | https://developers.cloudflare.com/workers/wrangler/deprecations/ | doc | wrangler dev --local | curated:E009 | 2026-11-20 |
| C010 | secondary blogs on PBKDF2 100k ceiling | blog | iteration ceiling | curated:E010 | 2026-11-20 |
| C011 | https://developers.cloudflare.com/workers/runtime-apis/cache/ | doc | Cache API locality | curated:E011 | 2026-11-20 |
| C012 | https://docs.github.com/en/billing/reference/product-usage-included | doc | Actions allowance | discarded(not load-bearing after rejecting rebuild-on-edit) | 2026-11-20 |
