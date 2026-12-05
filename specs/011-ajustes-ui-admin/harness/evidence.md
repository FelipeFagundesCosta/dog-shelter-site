# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: cookieCsrf sempre emite __Host-cq_csrf com Secure.
- Source: src/lib/auth/csrf.ts:1 e src/lib/auth/csrf.ts:16-17
- Locator: COOKIE_CSRF e cookieCsrf
- Excerpt: "__Host-cq_csrf; HttpOnly; Secure; SameSite=Lax; Path=/"
- Supports: spec.md FR-017 / plan.md cookie / mission #1

## E002
- Claim: UPDATE site_settings vai de ?2 a ?15 com 14 argumentos em bind.
- Source: src/pages/admin/configuracoes.astro:51-71
- Locator: UPDATE site_settings SET
- Excerpt: "whatsapp_e164=?2 ... atualizado_em=?15 WHERE id=1"
- Supports: spec.md FR-020 / plan.md SQL / mission #1

## E003
- Claim: livros, cães e equipe já alinham o maior ?N com os valores.
- Source: src/lib/livros.ts:93-110; src/lib/caes.ts:81-94; src/lib/auth/equipe.ts:14-18 e 95
- Locator: atualizarLivro, atualizarCao, SQL_DESATIVAR
- Excerpt: "WHERE id=?1 e bind começa pelo id"
- Supports: spec.md FR-020 / plan.md SQL

## E004
- Claim: Sair do painel aponta para o logout do Access.
- Source: src/layouts/Admin.astro:39; tests/e2e/admin-sair.spec.ts:113; tests/e2e/admin-ux.spec.ts:312
- Locator: href="/cdn-cgi/access/logout"
- Excerpt: "btn btn-fantasma href /cdn-cgi/access/logout"
- Supports: spec.md FR-013 / plan.md sair

## E005
- Claim: AMBIENTE local no topo, preview no env preview, producao no env production.
- Source: wrangler.jsonc:29-31, wrangler.jsonc:34-36, wrangler.jsonc:54-56
- Locator: vars.AMBIENTE
- Excerpt: "local no dev; preview e producao nos envs"
- Supports: spec.md FR-014 FR-015 / plan.md ambientes

## E006
- Claim: bypass de desenvolvimento só existe com ambiente local.
- Source: src/lib/auth/acesso.ts:65-71; tests/unit/bypass.test.ts
- Locator: identidadeBypass
- Excerpt: "if (ambiente !== \"local\") return null"
- Supports: spec.md FR-016 / plan.md sair

## E007
- Claim: o app não compara Origin com um host fixo.
- Source: busca em src por Origin e Sec-Fetch, 2026-12-03
- Locator: ausência em src/lib e src/middleware.ts
- Excerpt: "nenhuma checagem de Origin no src"
- Supports: spec.md FR-019 / plan.md cookie

## E008
- Claim: Como doar e Transparência já declaram 48px; main.cheia zera o padding.
- Source: src/styles/global.css:173-180 e 2300-2302; src/pages/transparencia.astro:12; src/pages/doar-livros.astro:15
- Locator: .principal.cheia e .pagina-doar-livros
- Excerpt: "cheia padding 0; pagina-doar-livros padding-block 48px"
- Supports: spec.md FR-009 / plan.md transparência

## E009
- Claim: o e2e de livros exige cookie __Host- Secure no painel http.
- Source: tests/e2e/admin-livros.spec.ts:12-16
- Locator: test csrf no painel
- Excerpt: "name === __Host-cq_csrf e secure true"
- Supports: plan.md cookie / tasks T014
