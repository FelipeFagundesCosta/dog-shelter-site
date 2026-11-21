# Curated Set

Cap: 25 entries. Importance: critical | high | medium | low.
When full, evict per `lowest-importance-first` and log the eviction in
observations.md. Findings are ≤ 2 sentences; details live behind the evidence link.

| ID | Importance | Finding | Source candidate | Evidence |
|----|------------|---------|------------------|----------|
| E001 | critical | A prova chega no cabeçalho `Cf-Access-Jwt-Assertion`. As chaves JWKS ficam em `https://<time>.cloudflareaccess.com/cdn-cgi/access/certs`, no array `keys`, com `kid`. O `iss` é `https://<time>.cloudflareaccess.com`. | C001 | E001 |
| E002 | critical | Workers com assets estáticos não recebem `ctx.access`. Este repo declara `assets` em `wrangler.jsonc`. A validação manual do JWT é obrigatória. | C005 | E002 |
| E003 | critical | No plano Free, cada visita tem 10 ms de CPU. Espera de rede e de banco não conta. A amostra oficial usa a biblioteca `jose`; esta feature não a adota. | C003 | E003 |
| E004 | high | O logout do usuário no domínio da aplicação é `<origem>/cdn-cgi/access/logout`. | C004 | E004 |
| E005 | high | O exemplo de payload traz `aud` como lista, `email`, `exp`, `nbf` e `type: app`. A doc manda conferir se `aud` contém a tag AUD. Não buscar chaves a partir do `iss` do token. | C002 | E005 |
| E006 | medium | A rotação padrão da chave é a cada 6 semanas; a chave anterior vale mais 7 dias. Não usar só `public_cert`. | C001 | E006 |
