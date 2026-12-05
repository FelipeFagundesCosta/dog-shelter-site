# Implementation Plan: Ajustes de UI e do painel

**Branch**: `011-ajustes-ui-admin` | **Date**: 2026-12-03 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/011-ajustes-ui-admin/spec.md`

**Note**: Plano preenchido pelo comando de planejamento. A base é `010-carrossel-setas-loop` em `fce5bec`, não a `main`.

## Summary

Seis correções no site que já existe (Astro 5, Cloudflare, painel com CSRF). O cabeçalho público gruda no topo a partir de 1024 px e "Doe via PIX" vira botão primário ao lado de "Quero doar livros". Em `/doar-livros` os cinco cards passam a usar o token `--borda-card` de 2 px. `/transparencia` usa a mesma classe de folga de Como doar. Equipe e Transparência do painel reutilizam a régua das seções de Configurações. Sair vai para `/admin/sair`, que no local e no preview limpa o cookie e volta para `/`, e em produção redireciona ao logout do Access. O cookie CSRF em http local perde `__Host-` e `Secure` para o navegador guardá-lo fora de localhost; https e produção não mudam. O UPDATE de `site_settings` passa a `?1`…`?14`. Confirmação inválida devolve 403 em HTML no visual do painel.

## Technical Context

**Language/Version**: TypeScript strict, Node v24.22.3 (engines `>=20.19.0`). Sem código novo em JavaScript solto.

**Primary Dependencies**: Astro `^5.18.2`, `@astrojs/cloudflare` `^12.6.13`, Wrangler `^4.165.0`. Já instaladas. Não acrescentar pacote.

**Storage**: D1 já existente (`site_settings`, `admins`, livros, cães, transparência). Sem migração.

**Testing**: Vitest (`npm run test`) e Playwright (`npm run test:e2e`, que também roda Lighthouse). axe já está no e2e do painel.

**Target Platform**: Cloudflare Workers via Astro. Preview local: `wrangler dev` com `AMBIENTE=local`. E2E sobe em `http://127.0.0.1:4321`.

**Project Type**: Site com páginas públicas e painel no mesmo repositório.

**Performance Goals**: Sem JavaScript novo. O menu que já existe (`src/scripts/menu.ts`) não muda de comportamento. Lighthouse das páginas atuais permanece ≥ 90, porque `test:e2e` chama `scripts/lighthouse.mjs`.

**Constraints**: Não editar `package.json`, lockfile, `.github/workflows/`, `deploy.yml`, `ci.yml`, nem `wrangler.jsonc` (ambientes, bindings, ids, segredos). Não imprimir `.dev.vars`, senha nem e-mail de bypass. Não fazer push, PR, merge nem commit na `main`. Não usar git worktree.

**Scale/Scope**: Seis ajustes pontuais. Carrossel (CQ-013/014/015) fica intacto.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Resultado |
|-----------|-----------|
| I. Spec-driven | Passa. Spec, clarificações e este plano existem antes de código de produção. |
| II. TypeScript strict | Passa. Funções novas em `src/lib` sem `any` e sem `@ts-ignore`. |
| III. Testes | Passa. Unidade para cookie, destino e SQL; e2e para cada história; teste de regressão do 403 e do href de Sair. |
| IV. Portões | Passa. `lint`, `typecheck`, `test`, `build`, `test:e2e` já existem. Não se criam scripts. |
| V. WCAG 2.2 AA | Passa. 403 com `lang`, um `h1`, link com nome, foco visível. Cabeçalho não cobre o alvo do skip. axe sem serious/critical nas páginas novas. |
| VI. Performance e SEO | Passa. CSS e uma rota de redirect. Páginas públicas já têm title e description. |
| VII. Segurança | Passa com a folga explícita do FR-017: `__Host-` + `Secure` continuam em https e em produção. Http local é o único caso sem isso, porque o navegador descarta `Secure` em http que não seja localhost. HttpOnly, SameSite=Lax e Path=/ ficam. Sem segredo novo. |

**Re-check pós-design**: os contratos não introduzem dependência, migração nem enfraquecimento em produção. O gate continua passando.

## Project Structure

### Documentation (this feature)

```text
specs/011-ajustes-ui-admin/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── publico.md
│   └── admin.md
├── tasks.md
├── checklists/requirements.md
└── harness/
```

### Source Code (repository root)

```text
src/
├── components/Cabecalho.astro          # Pix sai da faixa; botão no menu
├── layouts/Admin.astro                 # href de Sair
├── layouts/Publico.astro               # sem mudança estrutural
├── pages/admin/sair.ts                 # rota nova
├── pages/admin/configuracoes.astro     # SQL ?1–?14
├── pages/admin/equipe/index.astro      # classe na seção
├── pages/admin/transparencia/index.astro
├── pages/admin/transparencia/[id]/excluir.ts
├── pages/transparencia.astro           # classe no lugar do style
├── styles/global.css                   # sticky, token, régua
├── lib/auth/csrf.ts                    # política do cookie
├── lib/auth/sair.ts                    # destino por ambiente
├── lib/admin/csrf-post.ts              # 403 amigável
├── lib/admin/proibido.ts               # HTML do 403
├── middleware.ts                       # lê/grava o nome certo; não reemite em /admin/sair
public/admin-proibido.css               # visual do 403 (CSP sem style inline)
design/design-spec.md                   # emenda de texto
tests/unit/csrf.test.ts
tests/unit/sair.test.ts
tests/unit/sql-settings.test.ts
tests/e2e/cq016-publico.spec.ts
tests/e2e/cq016-admin.spec.ts
tests/e2e/admin-sair.spec.ts            # href e clique
tests/e2e/admin-ux.spec.ts              # href
tests/e2e/admin-livros.spec.ts          # nome e secure do cookie
```

**Structure Decision**: um único projeto Astro. Nada de pacote novo, nada de pasta `frontend/` separada.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Constituição pede branch a partir da `main`. Esta branch nasce de `010-carrossel-setas-loop`. | O PR #1 do carrossel ainda não mergeou. O Felipe pediu empilhar para não misturar este lote naquele PR. A `main` não tem o cabeçalho e o carrossel atuais. | Rebase em `main` perderia o código que esta tarefa não pode regressar e sujaria o PR #1. Não é emenda da constituição; vale só neste ciclo. |
| AGENTS.md pede PNG e `frontend.json` no mesmo commit de mudança visual. | As emendas já versionadas em `design/design-spec.md` prevalecem sobre o cartaz e dizem que PNG e `frontend.json` não mudam. O pedido é correção pontual, não um quadro novo. | Redesenhar os PNG da Opção A atrasaria o lote e o Tester de Front-end já aceita emenda escrita. A emenda nova segue esse precedente. |

## Phase 0 e Phase 1

Pesquisa em [research.md](./research.md). Modelo em [data-model.md](./data-model.md). Contratos em [contracts/publico.md](./contracts/publico.md) e [contracts/admin.md](./contracts/admin.md). Roteiro em [quickstart.md](./quickstart.md). Afirmações críticas conferidas no harness (`harness/verification.md`, V001–V008, todas `verified`).
