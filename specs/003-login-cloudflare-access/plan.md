# Implementation Plan: Login do painel via Cloudflare Access

**Branch**: `003-login-cloudflare-access` | **Date**: 2026-11-21 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/003-login-cloudflare-access/spec.md`

## Summary

O painel deixa de ter senha, sessão e bloqueio por tentativas. Cada visita a `/admin/**` confere a prova do Cloudflare Access (JWT RS256 no cabeçalho `Cf-Access-Jwt-Assertion`, WebCrypto, sem biblioteca nova) e exige o e-mail ativo na tabela `admins`. Prova ruim responde 403 com a frase genérica. Prova boa de e-mail fora da equipe responde 403 com a frase clara. O botão Sair aponta para `/cdn-cgi/access/logout`. Gravações continuam exigindo CSRF, agora num cookie funcional, sem sessão. No ambiente local, `ACCESS_DEV_BYPASS_EMAIL` substitui a prova e os e2e usam isso. A spec 001 já foi emendada.

Pesquisa e fontes: [research.md](./research.md). Contrato: [contracts/acesso.md](./contracts/acesso.md).

## Technical Context

**Language/Version**: TypeScript 5.9.3, `strict`, Astro 5.18.2. Node do ambiente de desenvolvimento: v24.22.1. `engines` permanece `>=20.19.0`. Não subir dependência.

**Primary Dependencies**: as que já estão no `package.json`. Não adicionar `jose`, `jsonwebtoken` nem outra lib de JWT. Verificação com `crypto.subtle` (WebCrypto), já disponível no Worker.

**Storage**: D1. Migração nova `migrations/0002_acesso.sql` enxuga `admins` e apaga `sessoes`, `tentativas_login` e `tentativas_login_ip`. `auditoria` fica, com as linhas antigas.

**Testing**: Vitest (`npm test`) para JWT, bypass, frases e último admin. Playwright (`npm run test:e2e`) com bypass local, axe na tela de recusa e no painel, e o fluxo de equipe sem senha.

**Target Platform**: Cloudflare Workers + Static Assets, como a v1. Ambientes `local`, `preview`, `producao` já existentes em `wrangler.jsonc`.

**Performance Goals**: uma verificação RS256 e uma leitura D1 por visita ao painel. A espera do `fetch` das chaves e a espera do D1 não contam nos 10 ms de CPU. Sem PBKDF2. Sem teste de tempo frágil no Vitest.

**Constraints**: Workers Free, 10 ms de CPU por visita. Não escrever `limits.cpu_ms` (isso alteraria `wrangler.jsonc` e só vale no plano pago). Não editar `.github/workflows/*` nem os blocos `env`, bindings ou IDs de `wrangler.jsonc`. Não configurar Access no painel da Cloudflare. WCAG 2.2 AA na tela de recusa e no painel.

**Scale/Scope**: menos de 10 membros. Substitui o login; não redesenha o site público, salvo o texto de privacidade.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Resultado |
| --- | --- |
| I. Spec-driven | Plano da spec `003-login-cloudflare-access`. Stack já escolhida na v1; esta feature não troca de framework. |
| II. TypeScript strict | Continua `strict`. Sem `any` novo e sem `@ts-ignore`. As variáveis de Access entram na interseção escrita à mão em `src/env.d.ts`, não num cast solto espalhado. |
| III. Testes | Vitest cobre os casos do enunciado. Playwright cobre painel, CSRF, equipe, privacidade e a tela de recusa. Nenhum teste de senha é apagado sem o substituto desta feature. |
| IV. Portões | `lint`, `typecheck`, `test`, `build`, `test:e2e` já existem e continuam não interativos. Lockfile intacto. |
| V. WCAG 2.2 AA | A recusa reutiliza o cartão do login (um `h1`, `lang`, contraste da paleta, link com nome, foco visível). Sem campos, não há label de senha. |
| VI. Performance e SEO | Sem JS novo no cliente. A recusa tem `title`, description e `noindex`, como o login tinha. O painel continua fora do sitemap. |
| VII. Segurança | `ACCESS_TEAM_DOMAIN` e `ACCESS_AUD` não são segredos e vão para `.dev.vars.example`. O atalho fica em `.dev.vars`, gitignored. Falha fechada, sem ecoar erro criptográfico. Chaves buscadas só no hostname permitido do time, nunca no `iss` do token. CSRF permanece. |

Revisão depois do desenho: os mesmos itens seguem verdadeiros. `ctx.access` foi recusado com fonte primária (research.md): Worker com assets estáticos não recebe esse objeto, e `wrangler.jsonc` declara `assets`. Nenhuma violação a justificar. A branch nasceu de `002-fidelidade-figma` por decisão do enunciado; isso não muda um princípio.

## Project Structure

### Documentation (this feature)

```text
specs/003-login-cloudflare-access/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/acesso.md
├── checklists/requirements.md
├── harness/
└── tasks.md
```

### Source Code (repository root)

Arquivos que o implementador mexe. O resto do site fica.

```text
migrations/0002_acesso.sql
scripts/seed-admin.sql
scripts/seed-e2e-admin.sql
scripts/seed-admin.mjs          # apagar
scripts/seed-admin-dev.mjs      # apagar
src/env.d.ts
src/middleware.ts
src/lib/auth/acesso.ts          # novo: prova, bypass, páginas 403
src/lib/auth/csrf.ts            # cookie funcional + comparação já existente
src/lib/auth/equipe.ts          # desativar, remover, último ativo
src/lib/auth/password.ts        # apagar
src/lib/auth/session.ts         # apagar
src/lib/auth/rate-limit.ts      # apagar
src/lib/auth/login.ts           # apagar
src/lib/admin/csrf-post.ts
src/layouts/Admin.astro
src/pages/admin/login.astro     # apagar
src/pages/admin/senha.astro     # apagar
src/pages/admin/logout.ts       # apagar
src/pages/admin/equipe/index.astro
src/pages/admin/equipe/[id]/excluir.astro   # novo
src/pages/privacidade.astro
src/pages/admin/**              # trocar locals.sessao por locals.admin e locals.csrf
src/styles/global.css           # renomear o cartão, manter medidas
design/design-spec.md
design/frontend.json
.dev.vars.example
package.json                    # seed:admin:dev, dev:local, e typecheck/dev via scripts/gerar-tipos.mjs
scripts/gerar-tipos.mjs         # wrangler types sem ler .dev.vars; devolve o arquivo no finally
tests/unit/gerar-tipos.test.ts
tests/unit/acesso.test.ts
tests/unit/bypass.test.ts
tests/unit/ultimo-admin.test.ts
tests/unit/password.test.ts     # apagar
tests/unit/session.test.ts      # apagar
tests/e2e/global-setup.ts
tests/e2e/admin-livros.spec.ts
tests/e2e/equipe.spec.ts
tests/e2e/design-fidelity.spec.ts
tests/e2e/home-contato.spec.ts
worker-configuration.d.ts       # regenerar sem .dev.vars presente
```

**Structure Decision**: um único projeto Astro, como a v1. A lógica nova cabe em `src/lib/auth/`. Não há app separado.

## Complexity Tracking

Nenhuma violação da constituição. Sem linha nesta tabela.

## Decisões que o implementador não reabre

1. Validar o JWT na mão com WebCrypto. Não usar `ctx.access` e não instalar `jose`. Ver research.md.
2. `ACCESS_TEAM_DOMAIN` é só o hostname (`time.cloudflareaccess.com`). O código monta `https://` na URL das chaves e no `iss`. Se o valor tiver esquema, barra ou não terminar em `.cloudflareaccess.com`, tratar como configuração ausente (403 genérico) e não fazer `fetch`.
3. `aud` pode vir string ou lista. Aceitar se a tag `ACCESS_AUD` estiver contida. `type` tem de ser `app`. Folga de relógio: 60 segundos.
4. Cache em memória do isolate, 1 hora, índice por `kid` dentro de `keys`. `kid` desconhecido: buscar de novo uma vez. Falha de rede: usar cache com no máximo 7 dias; senão, 403 genérico. Nunca buscar a URL que vier dentro do token.
5. Bypass só com `AMBIENTE === "local"`. Fora isso, a variável é ignorada. Cabeçalho `x-cq-ignorar-bypass: 1` só é lido no local e só desliga o bypass. No local, bypass preenchido ganha de um JWT que também tenha vindo.
6. CSRF: cookie `__Host-cq_csrf` (HttpOnly, Secure, SameSite=Lax, Path=/, sem Domain). O formulário manda o mesmo valor no campo `csrf`. Comparação no tempo constante que já existe. Falha de CSRF continua `403` com corpo `Forbidden`, sem a página bonita. Não é sessão.
7. Sair é um `<a href="/cdn-cgi/access/logout">`, não um POST. Apagar a rota `/admin/logout`.
8. Não editar `wrangler.jsonc` nem workflows. `PASSWORD_PEPPER` sai do código e de `.dev.vars.example`. O `worker-configuration.d.ts` regenerado não pode depender das chaves do `.dev.vars` local: gerar com esse arquivo fora do caminho.
9. Frases literais da spec. Não traduzir de novo e não incluir o e-mail na recusa.
10. Reativar permanece. Remover ganha página de confirmação no padrão de excluir livro. Último ativo: a sentença SQL não altera a linha quando só há um ativo; `changes === 0` mostra a frase.
11. Correção ciclo 2: `htmlRecusa` é HTML estático e não carrega `global.css`. As faces do cartão de recusa (Lilita One 400, Alegreya 400, Nunito 800) ficam em `public/acesso-negado.css` com `@font-face` e `font-display: swap`, arquivos `.woff2` em `public/fonts/` (subconjuntos latin e latin-ext de `@fontsource`). URL estável `/fonts/…`. Não apontar para `/_astro/*.woff2` nem para fonte externa: a CSP é `font-src 'self'`. O `h1` usa `font-weight: 400`. O parágrafo usa Alegreya 17 px, line-height 1,45.
12. O mesmo CSS da recusa copia o fantasma do pôster: hover com fundo `--papel` `#F2DCB5`; foco `outline: 3px solid #0F2A48` e `outline-offset: 2px`.
13. Frontmatter de página Astro que precisa desenhar o template não pode `return` sem `Response`. Em `excluir.astro`, `ok: false` guarda `r.msg`, responde 400 e o template renderiza `.msg-erro`. Redirect 303 só quando `ok`.
14. A CSP `style-src 'self'` descarta atributo `style`. E-mail do topo, marca, padding do shell e o espaçamento dos botões da equipe vão para classes em `global.css`. E-mail: Nunito e `--pessego` `#F8CE99`. Foco dentro de `.admin-topo-marinho`: outline `--pessego`. Logo do admin: 44×44 em qualquer largura. A marca pública em ≥ 1024 px continua 64 px.
15. Filhos de `.admin-shell` com `min-width: 0`. Cada tabela do admin fica num bloco com `overflow-x: auto` e a tabela em `width: max-content; min-width: 100%`. O documento não ganha rolagem horizontal. `overflow-x: clip` do `html` permanece (as páginas públicas dependem dele).
16. No painel, o disclosure "Seções" e os links de `.admin-menu` (inclusive `aria-current="page"`) têm alvo ≥ 44 px. O item ativo deixa de ser `display: inline`.
17. `.msg-erro` e `.erros` mostram o ícone Lucide `x` (traço 2 px, 18 px, `--laranja-tinta`) além da borda e do texto que já existem.
18. O `worker-configuration.d.ts` commitado não contém `ACCESS_DEV_BYPASS_EMAIL`, `ACCESS_TEAM_DOMAIN` nem `ACCESS_AUD`. Não editar `wrangler.jsonc`. Tirar `.dev.vars` da raiz vale só para uma geração manual (T026, T032). Não vale para o `gates.sh` do orquestrador: ele roda `npm run typecheck` com `.dev.vars` no lugar. O que fazer nesse caso está na decisão 19.
19. Correção da retomada, ciclo 2 (harness). `npm run typecheck` hoje é `wrangler types && astro check`. No Wrangler 4.165, `generateEnvTypes` chama `getVarsForDev` e, sem bloco `secrets` no `wrangler.jsonc`, copia todas as chaves de `.dev.vars` para a interface `Env`. Com `ACCESS_DEV_BYPASS_EMAIL` no arquivo, o comando reescreve `worker-configuration.d.ts` (linhas da interface e o `Pick` de `ProcessEnv`) e o hash do cabeçalho muda. O arquivo está no git (o `.gitignore` não esconde modificação de arquivo já versionado), então `git status` fica sujo depois dos gates. Mover `.dev.vars` só na sessão do implementador não serve: o orquestrador roda `gates.sh` de novo, com o arquivo presente, e em seguida exige árvore limpa. `scripts/gerar-tipos.mjs` é o que `typecheck` e `dev` chamam no lugar de `wrangler types` cru. O script renomeia `.dev.vars` para `.wrangler/dev-vars.types.bak` (pasta gitignored; sem `--env` o Wrangler só lê o caminho `.dev.vars` exato), define `CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV=false` no processo filho (o default é true e cairia num `.env` se o `.dev.vars` sumisse; `CLOUDFLARE_INCLUDE_PROCESS_ENV` continua false), roda `npx wrangler types` e, no `finally`, devolve `.dev.vars` com os mesmos bytes, mesmo se o Wrangler falhar. Não sobrescrever um backup que já exista: abortar. Ao final, `git diff -- worker-configuration.d.ts` vazio e o conteúdo de `.dev.vars` igual ao de antes. O harness desta retomada também exige ao menos um commit depois de `a27a7cd` (`BASE_SHA`). Não commitar a cópia do `.d.ts` que contém a chave do `.dev.vars`.

## Constitution Check (depois do desenho)

Os oito princípios continuam atendidos. O cookie `__Host-cq_csrf` é funcional, não de rastreamento, e está nomeado em FR-015. Nenhum segredo novo entra no git.
