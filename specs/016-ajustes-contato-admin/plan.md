# Implementation Plan: Ajustes de contato, admin e animais

**Branch**: `016-ajustes-contato-admin` | **Date**: 2026-12-19 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/016-ajustes-contato-admin/spec.md`

## Summary

Seis ajustes no site Cão Quixote: reserva e megafone passam ao Instagram; Contato e rodapé deixam de listar Endereço e Horário; o painel mostra erro ao cadastrar ou editar animal; rotas, tabela e textos de cães passam a animais, sem páginas legadas; o autor na ficha do livro aumenta; a transparência ganha Transporte e Hospedagem.

## Technical Context

**Language/Version**: TypeScript strict, Node v24.24.0 (mínimo do repo `>=20.19.0`)

**Primary Dependencies**: Astro 5 (`^5.18.2`), `@astrojs/cloudflare`, Wrangler 4. Sem pacote novo.

**Storage**: D1 (`DB`) + R2 (`MEDIA`). Migrations novas `0004_animais.sql` e `0005_transparencia_categorias.sql`. Sem migration remota.

**Testing**: Vitest (`npm test`), Playwright (`npm run test:e2e`), axe já no suite.

**Target Platform**: Cloudflare Workers; desenvolvimento local com `npm run dev:local` / wrangler na porta 4321.

**Project Type**: site SSR + painel admin no mesmo app Astro.

**Performance Goals**: sem JS novo; Lighthouse já no `test:e2e`. Sem regressão proposital.

**Constraints**: não mexer em `.github/workflows`, `wrangler.jsonc`, `.dev.vars`, `.env*`, preview 4400, CSS/layout do cabeçalho para a folga de 1024 px. Binding continua `MEDIA` / `gravarMedia` / `src/lib/media.ts`. `auditoria.entidade` continua `cao`.

**Scale/Scope**: lote CQ-020; um checkout; branch a partir de `015-preparo-deploy` (`4000c27`).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como esta feature cumpre |
| --- | --- |
| I Spec-driven | spec → clarify → plan → tasks antes do código de produção |
| II TypeScript strict | helper e páginas no padrão atual; sem `any` novo |
| III Testes | unitário do helper; e2e dos fluxos; testes de aceitação protegidos |
| IV Portões | scripts `lint`, `typecheck`, `test`, `build`, `test:e2e` já existem |
| V WCAG 2.2 AA | um h1, labels, aviso de saída do site, erros visíveis, axe |
| VI Performance e SEO | title/description/canonical acompanham `/animais`; sitemap atualizado |
| VII Segurança | validação de foto e tamanhos no servidor; categoria no POST; sem segredo novo |

Nenhuma violação. Branch criada a partir da 015 (não da `main`) por ordem explícita da tarefa CQ-020; a 015 não recebe commit.

## Project Structure

### Documentation (this feature)

```text
specs/016-ajustes-contato-admin/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── publico.md
│   └── admin.md
├── checklists/requirements.md
├── harness/
└── tasks.md
```

### Source Code (repository root)

```text
src/lib/instagram.ts                 # novo helper de URL
src/lib/caes.ts                      # queries em animais; resumos «Animal …»
src/lib/impacto.ts, admin/resumo.ts  # FROM animais
src/pages/animais/                   # lista e ficha públicas
src/pages/admin/animais/             # CRUD do painel
src/pages/caes/                      # apagar
src/pages/admin/caes/                # apagar
src/components/AnimalCard.astro      # antigo CaoCard
migrations/0004_animais.sql
migrations/0005_transparencia_categorias.sql
tests/unit/instagram-url.test.ts
tests/e2e/cq020-*.spec.ts            # aceitação protegida
```

**Structure Decision**: permanece o app Astro único. Sem pasta backend/frontend separada.

## Complexity Tracking

Nenhuma violação da constituição a justificar.

## Phase 0 / Phase 1

Pesquisa em [research.md](./research.md). Modelo em [data-model.md](./data-model.md). Contratos em [contracts/](./contracts/). Validação em [quickstart.md](./quickstart.md).

Pós-design: constitution check permanece verde. Helper único, migrations novas, 404 nas rotas antigas, WhatsApp só em contato e rodapé.
