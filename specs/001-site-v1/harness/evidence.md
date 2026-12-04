# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: Workers Free is 100,000 requests/day and 10 ms CPU.
- Source: https://developers.cloudflare.com/workers/platform/limits/
- Locator: Account plan limits table; CPU time table; Daily requests
- Excerpt: "CPU time per HTTP request | 10 ms" and "100,000 requests, resetting at midnight UTC"
- Supports: plan.md Constraints; mission 1

## E002
- Claim: Static asset requests are free and unlimited.
- Source: https://developers.cloudflare.com/workers/platform/pricing/
- Locator: Workers table footnote 3
- Excerpt: "Requests to static assets are free and unlimited."
- Supports: plan.md Architecture

## E003
- Claim: D1 Free daily quotas are 5 million reads and 100,000 writes.
- Source: https://developers.cloudflare.com/d1/platform/pricing/
- Locator: Billing metrics table, Workers Free column
- Excerpt: "Rows read 5 million / day; Rows written 100,000 / day"
- Supports: plan.md Storage

## E004
- Claim: R2 includes 10 GB-month and does not charge egress.
- Source: https://developers.cloudflare.com/r2/pricing/
- Locator: Free tier table
- Excerpt: "Storage 10 GB-month / month" and "Egress ... Free"
- Supports: plan.md Storage

## E005
- Claim: Astro 5 reads bindings from Astro.locals.runtime and documents the persist v3 suffix.
- Source: https://v5.docs.astro.build/en/guides/integrations-guide/cloudflare/
- Locator: Cloudflare runtime; platformProxy persist; Routing on Cloudflare Workers
- Excerpt: "const { env } = Astro.locals.runtime" and ".assetsignore _worker.js _routes.json"
- Supports: plan.md Architecture

## E006
- Claim: Astro 6.x and 7.x require Node.js 22.12.0 or later.
- Source: https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/
- Locator: Node.js requirements
- Excerpt: "Astro 6.x and 7.x require Node.js 22.12.0 or later."
- Supports: research.md item 1

## E007
- Claim: astro@5.18.2 accepts Node 20.3 and newer 20.x.
- Source: npm registry `npm view astro@5.18.2 engines`
- Locator: engines.node
- Excerpt: "18.20.8 || ^20.3.0 || >=22.0.0"
- Supports: plan.md Language/Version

## E008
- Claim: Current Vitest 5 and Lighthouse 13 do not run on Node 20; the pinned older majors do.
- Source: npm registry engines for vitest@4.1.12, vitest@5.1.1, lighthouse@12.8.2, lighthouse@13.6.0, eslint@10.15.0
- Locator: engines.node
- Excerpt: "lighthouse@13.6.0 engines.node >=22.19"; "lighthouse@12.8.2 >=18.16"
- Supports: research.md item 1 and 8

## E009
- Claim: wrangler dev --local is deprecated because dev is local by default.
- Source: https://developers.cloudflare.com/workers/wrangler/deprecations/
- Locator: Deprecated options --local
- Excerpt: "wrangler dev in v3 is local by default so this option is no longer necessary."
- Supports: plan.md Testing

## E010
- Claim: Production Workers reject a single PBKDF2 call above 100,000 iterations.
- Source: secondary (Mailda receipt 2026-08-04; PaceStreak measurements)
- Locator: iteration table and CPU timings
- Excerpt: "iteration counts above 100000 are not supported"; sign-in about 20 ms
- Supports: research.md item 3

## E011
- Claim: Cache API data does not replicate outside the originating datacenter.
- Source: https://developers.cloudflare.com/workers/runtime-apis/cache/
- Locator: Background note
- Excerpt: "contents of the cache do not replicate outside of the originating data center"
- Supports: plan.md Risks

## E012
- Claim: The repository has no application code yet.
- Source: docs/contexto.md
- Locator: Status
- Excerpt: "projeto inicializado; nenhuma feature em produção ainda."
- Supports: research.md item 9

## E013
- Claim: CI uses Node 20 and bash scripts/gates.sh.
- Source: .github/workflows/ci.yml
- Locator: setup-node and Portões de qualidade
- Excerpt: "node-version: 20" and "bash scripts/gates.sh . gates-out"
- Supports: plan.md Deploy
