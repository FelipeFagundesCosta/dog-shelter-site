# Candidate Pool

Dedup key: source + topic. One row per candidate, append-only IDs (C001, C002…).
Status: `new` → `inspected` → `curated:<E-id>` | `discarded(<reason>)`.

| ID | Source | Type | Topic | Status | First seen |
|----|--------|------|-------|--------|------------|
| C001 | https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/ | doc | JWT header, certs URL, iss, aud, RS256, jose sample | curated:E001 | 2026-11-21 |
| C002 | https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/application-token/ | doc | Payload claims email, aud array, type app | curated:E005 | 2026-11-21 |
| C003 | https://developers.cloudflare.com/workers/platform/limits/ | doc | Free plan 10 ms CPU, I/O excluded | inspected | 2026-11-21 |
| C004 | https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/ | doc | Logout path /cdn-cgi/access/logout | inspected | 2026-11-21 |
| C005 | https://developers.cloudflare.com/workers/configuration/cloudflare-access/ | doc | ctx.access undefined behind static assets | inspected | 2026-11-21 |
| C006 | wrangler.jsonc assets binding | code | This Worker declares static assets | curated:E002 | 2026-11-21 |
| C007 | https://developers.cloudflare.com/reference-architecture/design-guides/identity-gated-edge/ | doc | Do not fetch keys from token iss; bounded clock tolerance | inspected | 2026-11-21 |
