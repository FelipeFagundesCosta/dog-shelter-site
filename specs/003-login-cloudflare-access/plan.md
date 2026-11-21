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
package.json                    # só o script seed:admin:dev e o que dev:local chama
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

## Constitution Check (depois do desenho)

Os oito princípios continuam atendidos. O cookie `__Host-cq_csrf` é funcional, não de rastreamento, e está nomeado em FR-015. Nenhum segredo novo entra no git.
