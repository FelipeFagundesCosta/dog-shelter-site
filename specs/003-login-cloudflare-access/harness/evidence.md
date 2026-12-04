# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: Header Cf-Access-Jwt-Assertion; certs at team /cdn-cgi/access/certs; iss is https://team.cloudflareaccess.com.
- Source: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
- Locator: sections Access signing keys, Verify the JWT manually, Required environment variables
- Excerpt: "validate the Cf-Access-Jwt-Assertion header instead of the CF_Authorization cookie"
- Supports: plan.md decisão JWT / mission #1

## E002
- Claim: Static Assets workers do not receive ctx.access; this repo sets assets.binding ASSETS.
- Source: https://developers.cloudflare.com/workers/configuration/cloudflare-access/ and wrangler.jsonc
- Locator: heading ctx.access limitations; wrangler.jsonc assets
- Excerpt: "the router does not pass ctx.access to the user Worker"
- Supports: plan.md rejeição de ctx.access / mission #1

## E003
- Claim: Workers Free CPU time per HTTP request is 10 ms and excludes network and D1 wait. Official sample imports jose.
- Source: https://developers.cloudflare.com/workers/platform/limits/
- Locator: Account plan limits table; CPU time section
- Excerpt: "CPU time per HTTP request | 10 ms" and waiting on fetch does not count
- Supports: plan.md restrição de CPU / mission #1

## E004
- Claim: Application-domain logout URL is /cdn-cgi/access/logout.
- Source: https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/
- Locator: section Log out as a user
- Excerpt: "visit either of the following URLs: <domain>/cdn-cgi/access/logout"
- Supports: spec.md FR-011

## E005
- Claim: Example application token has aud as an array, email, exp, nbf, iss and type app. Do not fetch keys from the token issuer.
- Source: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/application-token/ and https://developers.cloudflare.com/reference-architecture/design-guides/identity-gated-edge/
- Locator: Identity-based authentication payload; validator table Key rotation
- Excerpt: "aud": ["32eafc..."] and "Do not fetch verification keys from an issuer chosen by an incoming token"
- Supports: plan.md checagens de claims

## E006
- Claim: Signing keys rotate about every 6 weeks; previous key stays valid 7 days. Prefer keys/kid over public_cert alone.
- Source: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
- Locator: Access signing keys and Avoid key rotation issues
- Excerpt: "rotates the signing key every 6 weeks" and "Previous keys remain valid for 7 days"
- Supports: plan.md cache de JWKS

## E007
- Claim: Workers WebCrypto verifies RSASSA-PKCS1-v1_5 and imports that key type; SHA-256 digest exists.
- Source: https://developers.cloudflare.com/workers/runtime-apis/web-crypto/
- Locator: table Supported algorithms, rows RSASSA PKCS1 v1.5 and SHA-256
- Excerpt: "RSASSA PKCS1 v1.5 | sign() verify() ✓ | importKey() ✓"
- Supports: plan.md WebCrypto sem jose

## E008
- Claim: wrangler.jsonc has assets and ASSETS and no PASSWORD_PEPPER; local .dev.vars key list is only PASSWORD_PEPPER.
- Source: wrangler.jsonc; .dev.vars key names only
- Locator: assets.binding ASSETS; awk key print of .dev.vars
- Excerpt: "assets True, PASSWORD_PEPPER in wrangler.jsonc False"
- Supports: plan.md não gerar types com .dev.vars presente
