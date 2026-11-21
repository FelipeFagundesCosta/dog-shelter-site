# Compressed Observations

Append-only. Each entry ≤ 3 lines: what was done, what it yielded, what it
duplicates (if anything). Never paste raw tool output here.

- [O-001] (search + fetch validating-json, limits, logout, ctx.access) → header, certs, iss com https, 10 ms, logout path e ctx.access indisponível com assets; dup-of none.
- [O-002] (verify V001–V007 contra as docs e o wrangler.jsonc) → nenhuma refutação; WebCrypto cobre RSASSA-PKCS1-v1_5; pepper do d.ts vem do .dev.vars; dup-of O-001 nos claims de JWT.
