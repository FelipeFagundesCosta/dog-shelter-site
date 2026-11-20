# Cão Quixote — site v1

Sebo solidário em Astro 5 + Cloudflare Workers (D1, R2).

## Rodar localmente

```bash
npm ci
npx playwright install chromium
npm run dev:local
```

Abra http://localhost:4321

Credencial de admin de exemplo: arquivo `.dev-admin.txt` (e-mail e senha), criado por `npm run seed:admin:dev`. O pepper fica em `.dev.vars` (copie de `.dev.vars.example`).

Para zerar o estado local: `rm -rf .wrangler/state`

Todo o conteúdo semeado por `seed:exemplo` é fictício (marcado com “exemplo”).

## Portões

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

## Spec

`specs/001-site-v1/`
