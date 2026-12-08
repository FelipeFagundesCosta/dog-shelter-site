# Cão Quixote — site v1

Sebo solidário em Astro 5 + Cloudflare Workers (D1, R2).

## Rodar localmente

```bash
npm ci
npx playwright install chromium
npm run dev:local
```

Abra http://localhost:4321

## Acesso ao painel (`/admin`)

O login do painel é feito pelo **Cloudflare Access**: não há senha própria do site. O Access identifica a pessoa, e o site só libera o painel se o e-mail estiver na tabela `admins` e ativo.

No computador de desenvolvimento, copie `.dev.vars.example` para `.dev.vars` (não commitar) e preencha `ACCESS_DEV_BYPASS_EMAIL` com o e-mail de exemplo. Esse atalho só vale com `AMBIENTE=local`; em preview e produção ele é ignorado. `ACCESS_TEAM_DOMAIN` e `ACCESS_AUD` identificam o time e a aplicação no Access e são configurados em preview e produção.

### Primeira pessoa da equipe (uma vez por ambiente)

As migrações não criam nenhum admin. A primeira pessoa entra por `scripts/seed-admin.sql`, que usa `INSERT OR IGNORE` e um e-mail de exemplo (`dev-admin@test.local`).

Local (o `npm run dev:local` já faz isso):

```bash
npx wrangler d1 migrations apply DB --local --persist-to .wrangler/state
npm run seed:admin:dev
```

Preview ou produção: use uma cópia do arquivo com o e-mail real da pessoa, sem commitar e-mail pessoal, por exemplo:

```bash
npx wrangler d1 execute DB --remote --env production --file <copia-do-seed-admin.sql>
```

Não há página `/admin/setup`. Depois da primeira pessoa, as demais podem ser adicionadas em `/admin/equipe`. Detalhes em `specs/003-login-cloudflare-access/quickstart.md`.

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
