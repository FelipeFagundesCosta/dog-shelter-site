# Harness Budget Ledger

## Mission
1. Decide catalog freshness, admin authentication, and free-tier Cloudflare hosting for Cão Quixote v1 so a reserved book shows within 60 seconds, Lighthouse stays ≥ 90, and monthly cost stays at the domain only.

## Budget
| Resource | Budget | Spent | Remaining |
|----------|-------:|------:|----------:|
| searches | 30 | 10 | 20 |
| inspections | 40 | 8 | 32 |
| verifications | 20 | 12 | 8 |

Context render cap: 4000 tokens per iteration.

## Stop conditions
- Budget exhausted in any resource required for the next action.
- Marginal gain: 3 consecutive actions produced no new curated evidence.
- Mission answered AND every `critical` claim has a `verified` record.

## Action log
| # | Action | Target | Cost | New evidence? |
|---|--------|--------|------|---------------|
| 1 | SEARCH | Workers free CPU and requests | searches 1 | yes |
| 2 | SEARCH | D1 free quotas | searches 1 | yes |
| 3 | SEARCH | R2 free storage and egress | searches 1 | yes |
| 4 | SEARCH | Astro Cloudflare on-demand and Node | searches 1 | yes |
| 5 | SEARCH | GitHub Actions private minutes | searches 1 | yes |
| 6 | SEARCH | npm engines Astro 5 and adapter 12 | searches 1 | yes |
| 7 | SEARCH | PBKDF2 cost on Workers | searches 1 | yes |
| 8 | SEARCH | Cache API vs static asset billing | searches 1 | yes |
| 9 | INSPECT | v5 Astro Cloudflare docs (runtime, persist, assetsignore) | inspections 1 | yes |
| 10 | INSPECT | npm view vitest, eslint, lighthouse, uqr engines | inspections 1 | yes |
| 11 | SEARCH | wrangler 4 --local deprecation | searches 1 | yes |
| 12 | INSPECT | Workers limits page (primary refetch) | inspections 1 | yes |
