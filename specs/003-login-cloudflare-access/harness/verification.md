# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | O cabeçalho da prova é `Cf-Access-Jwt-Assertion`, as chaves estão em `/cdn-cgi/access/certs` e o `iss` é `https://<time>.cloudflareaccess.com`. | Releitura da doc validating-json (seções signing keys, verify manually, required env). Tentei refutar com o exemplo que usa `TEAM_DOMAIN` já com `https://`: isso confirma o `iss`, não o contradiz. O hostname sem esquema é decisão do plano para casar com o enunciado. | verified | high | E001 | 2026-11-21 |
| V002 | Worker com Static Assets não recebe `ctx.access`. Este repo declara `assets` e `ASSETS`. | Releitura da doc workers/configuration/cloudflare-access, seção limitations. Conferido `wrangler.jsonc`: contém `assets` e `ASSETS`, não contém `PASSWORD_PEPPER`. | verified | high | E002 | 2026-11-21 |
| V003 | Plano Free: 10 ms de CPU por visita HTTP; espera de rede e de banco não conta. | Releitura da tabela em workers/platform/limits. A frase de folga do isolate não muda o limite de estouro consistente. | verified | high | E003 | 2026-11-21 |
| V004 | Logout no domínio da aplicação é `/cdn-cgi/access/logout`. | Releitura da doc session-management, seção Log out as a user. | verified | high | E004 | 2026-11-21 |
| V005 | Payload de aplicação traz `aud` como lista, `email`, `exp`, `nbf`, `type: app`. Não buscar chaves a partir do `iss` do token. | Releitura do exemplo em application-token e da tabela Key rotation na arquitetura identity-gated-edge. | verified | high | E005 | 2026-11-21 |
| V006 | WebCrypto do Worker implementa verify e importKey de RSASSA-PKCS1-v1_5 e digest SHA-256. | Releitura da tabela Supported algorithms em workers/runtime-apis/web-crypto. Tentei achar um x na linha RSASSA PKCS1 v1.5: verify e importKey estão marcados. | verified | high | E007 | 2026-11-21 |
| V007 | `PASSWORD_PEPPER` no `worker-configuration.d.ts` não vem do `wrangler.jsonc`; `.dev.vars` local tem essa chave e só essa. | `wrangler.jsonc` não contém o nome. Lista de chaves de `.dev.vars` (sem valores) contém só `PASSWORD_PEPPER`. | verified | high | E008 | 2026-11-21 |
