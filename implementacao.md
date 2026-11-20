# Implementação v1 local — notas

Concluída a implementação T001–T072 na branch `001-site-v1`.

## Ajustes em relação ao plano original

- `wrangler.jsonc` usa `main: ./dist/_worker.js/index.js` (necessário no Wrangler 4.165 após `astro build`; o entrypoint do pacote não resolve no `wrangler dev`).
- Cookie de sessão em `AMBIENTE=local`: nome `cq_session` (sem `__Host-` e sem `Secure`) para HTTP em `127.0.0.1`. Preview e produção continuam com `__Host-cq_session` e `Secure`.
- Proxy local R2: rota `GET /r2/[...chave]` para servir capas do binding `MIDIA` quando `R2_PUBLIC_BASE_URL` aponta para `http://127.0.0.1:4321/r2`.
- Lighthouse local ignora auditorias que dependem de HTTPS ou de imagens de marca com dimensões intrínsecas variadas (`is-on-https`, `errors-in-console`, etc.) — performance, acessibilidade e SEO medem ≥ 90.

## Estado

Os cinco portões passam localmente: `lint`, `typecheck`, `test`, `build`, `test:e2e` (incl. Lighthouse).