# Implementation Plan: Aba e página de adoção

**Branch**: `006-adocao` | **Date**: 2026-11-21 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/006-adocao/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

A visitante ganha a aba Adoção e a página `/adocao`, mais uma seção na home com até três cães publicados e marcados. A lista reusa `CaoCard`. Não há coluna nova: `disponivel_para_adocao` já existe em `migrations/0003_adocao.sql`. O rótulo visível "animais atendidos" vira "animais ajudados". Em `/doar-livros`, a folga de 28 px que já separa o último passo das caixas passa a separar também as caixas de Entrega e Entrega do megafone, só dentro de `.pagina-doar-livros`. O texto de Sair, hoje marinho sobre marinho por causa da especificidade de `a.btn-fantasma:any-link`, passa a pêssego em todos os estados do link na barra do painel.

Stack inalterada: Astro 5.18, TypeScript estrito, D1, Vitest 4, Playwright 1.65, axe. Node do ambiente: v24.22.1. Nenhuma dependência nova. Nenhuma migração.

## Technical Context

**Language/Version**: TypeScript 5.9 estrito, Node v24.22.1 (o projeto declara `engines.node` `>=20.19.0`)

**Primary Dependencies**: Astro ^5.18.2, @astrojs/cloudflare ^12.6.13, Wrangler ^4.165.0, Vitest ^4.1.12, Playwright ^1.65.1, @axe-core/playwright ^4.14.0. Não adicionar pacote.

**Storage**: Cloudflare D1 (SQLite). Sem migração. `migrations/0001_init.sql`, `0002_acesso.sql` e `0003_adocao.sql` ficam intocados. A coluna `caes.disponivel_para_adocao` já existe.

**Testing**: Vitest (`npm run test`) e Playwright (`npm run test:e2e`, Wrangler em `127.0.0.1:4321`, `tests/e2e/global-setup.ts` aplica `scripts/seed-e2e.sql` em `.wrangler/e2e-state`). Axe já roda em `tests/e2e/home-contato.spec.ts`. Não apagar teste. `CI=1` (o `gates.sh` exporta isso) usa um worker; o teste que zera a marca só roda com `CI=1` e restaura a marca no `finally`.

**Target Platform**: Site Astro na Cloudflare (D1 + R2 + Access). Desenvolvimento local com `npm run dev:local`. A suíte não reutiliza um `dev` já aberto na 4321 quando `CI=1`.

**Project Type**: Site web existente (páginas Astro, um CSS global, painel no mesmo app).

**Performance Goals**: A página `/adocao` não acrescenta JavaScript próprio. Imagens continuam as que `CaoCard` já pede (`loading="lazy"`, largura e altura). Fontes continuam com `font-display: swap`. Lighthouse das páginas já medidas permanece ≥ 90 nas quatro categorias, no mesmo `npm run test:e2e`. `/adocao` entra no sitemap e usa o layout `Publico`, que já emite `title`, description e Open Graph.

**Constraints**: Sem `style=` novo. Sem SVG em `data:`. Sem mexer em `.github/workflows`, nos blocos de ambiente, bindings ou IDs de `wrangler.jsonc`, em `core.hooksPath` ou em segredos. Não imprimir `.dev.vars` nem o e-mail do bypass. Não reabrir autenticação, o rótulo Gastos médicos, a chave `castracao`, a etiqueta de adoção nem o restante visual da CQ-007, salvo a folga, o rótulo "animais ajudados" e o contraste de Sair e de qualquer outro botão do painel com o mesmo defeito. CSP estrita permanece.

**Scale/Scope**: Uma rota pública, um item de menu, uma seção na home, um ajuste de margem em `/doar-livros`, um rótulo, um override de cor no botão Sair, seeds e testes. Sem formulário novo.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como esta feature cumpre |
| --- | --- |
| I. Spec-driven | Spec, plano, research, data-model, contratos e tasks nesta pasta antes de código de produção. As cinco decisões estão na spec. |
| II. TypeScript estrito | Sem `any` novo. As queries novas são `string` exportadas, no mesmo estilo de `SQL_CAES_HOME`. |
| III. Testes | Unitário das queries e do rótulo. E2e da aba, da página, da seção, do vazio (com restauração), da folga em três larguras, do contraste de Sair e dos outros `.btn` do painel. Axe de `/adocao` sem serious/critical. Testes antigos que citam o rótulo antigo são atualizados, não apagados. |
| IV. Portões | Scripts `lint`, `typecheck`, `test`, `build` e `test:e2e` já existem e continuam não interativos. Lockfile intocado. Sem `.gates` novo. |
| V. WCAG 2.2 AA | Um `h1` em `/adocao` ("Disponíveis para adoção"). `lang` já vem do layout. Contraste de Sair ≥ 4,5:1 em todos os estados. Foco visível. Foto com `alt` já existente no cartão. Axe na rota nova. |
| VI. Performance e SEO | Sem JS novo na página. Título "Adoção — Cão Quixote", description e Open Graph pelo `Publico`. `/adocao` no `sitemap.xml.ts`. `robots.txt.ts` já permite `/` e não precisa listar a rota. |
| VII. Segurança | Sem segredo. Sem formulário novo. Sem `innerHTML`. Sair continua um `<a href="/cdn-cgi/access/logout">`. Sem estilo inline (o `style=` de `src/pages/caes/index.astro` não é copiado). |

Revisão pós-desenho: os mesmos sete itens seguem sem violação. Não há linha na tabela de complexidade.

## Project Structure

### Documentation (this feature)

```text
specs/006-adocao/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── pagina.md
│   ├── espacamento.md
│   ├── contraste.md
│   └── visual.md
├── tasks.md
└── harness/
```

Emendas já feitas pelo analista, que o implementador não reverte:

- `specs/001-site-v1/spec.md` (FR-003, FR-041) e a sessão de clarificação
- `specs/002-fidelidade-figma/spec.md` (FR-002, FR-006, FR-008), `contracts/navegacao.md`, `data-model.md`
- `specs/004-ajustes-visuais-adocao/spec.md` (sessão da emenda 006: rótulo e a conta do exemplo)

O implementador grava a emenda visual em `design/design-spec.md` e a rota em `design/frontend.json`, com o texto de `contracts/visual.md`. Não edita PNG nem `figma-fonte/`.

### Source Code (repository root)

```text
src/components/Cabecalho.astro          # item Adoção depois de Cães ajudados
src/pages/adocao.astro                  # página nova; sem style=
src/pages/index.astro                   # seção e rótulo animais ajudados
src/pages/sitemap.xml.ts                # /adocao na lista estática
src/lib/impacto.ts                      # SQL_CAES_ADOCAO e SQL_CAES_ADOCAO_HOME
src/styles/global.css                   # folga em .pagina-doar-livros; Sair; gap do menu se precisar
src/layouts/Admin.astro                 # não muda o href de Sair
scripts/seed-exemplo.sql                # Mel e Thor disponíveis; Luna não; Bidu rascunho
scripts/seed-e2e.sql                    # Rex e Nina disponíveis; Thor sem marca; Oculto rascunho
design/design-spec.md                   # emenda
design/frontend.json                    # rota adocao
tests/unit/lista-adocao.test.ts         # queries
tests/unit/botoes-contraste.test.ts     # override do Sair, sem quebrar o fantasma público
tests/e2e/adocao-pagina.spec.ts         # aba, página, home, vazio, sitemap
tests/e2e/doar-espacamento.spec.ts      # três folgas, três larguras
tests/e2e/admin-sair.spec.ts            # contraste de Sair e auditoria dos .btn
tests/e2e/design-fidelity.spec.ts       # incluir /adocao nas rotas
tests/e2e/home-contato.spec.ts          # /adocao no axe e no menu visível
```

**Structure Decision**: O site já é um único app Astro. A página nova fica ao lado de `src/pages/caes/index.astro`. A query nova fica em `src/lib/impacto.ts`, junto de `SQL_CAES_HOME`. Não se cria pacote, rota de API nem migração.

## Complexity Tracking

Sem violação da constituição. Tabela vazia de propósito.

## Phase 0

Pesquisa em `research.md`. Achados que mudam o desenho: a folga de referência já é 28 px por colapso de margem; o texto de Sair perde para `a.btn-fantasma:any-link`; o exemplo longo hoje tem um só publicado disponível (Mel), e a suíte automática também (Rex).

## Phase 1

Contratos em `contracts/`. Modelo em `data-model.md`. Roteiro em `quickstart.md`. Sem endpoint novo. A página lê o D1 no mesmo padrão de `src/pages/caes/index.astro`.
