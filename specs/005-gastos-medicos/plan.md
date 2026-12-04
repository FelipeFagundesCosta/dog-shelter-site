# Implementation Plan: Categoria de gasto Gastos médicos

**Branch**: `005-gastos-medicos` | **Date**: 2026-11-21 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/005-gastos-medicos/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

O nome visível da categoria de gasto deixa de ser "Castração" e passa a ser "Gastos médicos". O código gravado continua `castracao`: o `CHECK` de `transparencia_itens.categoria` em `migrations/0001_init.sql` só aceita esse token, o SQLite 3.45.1 local recusa `ALTER TABLE ... DROP CONSTRAINT`, e recriar a tabela (com o índice `idx_transparencia_mes`) arriscaria os lançamentos. Não há migração nova.

O mapa `CATEGORIA_LABEL` em `src/lib/text.ts` é a única fonte do rótulo. O painel reexporta esse mapa em `src/lib/transparencia.ts` e o seletor usa `Object.entries`. As barras em `src/components/BarrasMes.astro` leem o mesmo mapa. Trocar o valor da chave `castracao` atualiza home, `/doar`, `/transparencia` e o `<select>` sem editar essas páginas.

O ícone dessa barra deixa de ser `scissors` e passa a ser `cross`, o path da cruz médica do Lucide 0.544.0, desenhado no mesmo `<svg>` de `src/components/Icone.astro` (traço, sem `data:`). A descrição da suíte `Castração (exemplo)` em `scripts/seed-e2e.sql` vira `Gastos médicos (exemplo)`. Marca-texto, rodapé e "Castração e vacinas (exemplo)" não mudam.

Stack inalterada: Astro 5.18, TypeScript estrito, D1, Vitest 4, Playwright 1.65, axe. Node do ambiente: v24.22.1. Nenhuma dependência nova.

## Technical Context

**Language/Version**: TypeScript 5.9 estrito, Node v24.22.1 (o projeto declara `engines.node` `>=20.19.0`)

**Primary Dependencies**: Astro ^5.18.2, @astrojs/cloudflare ^12.6.13, Wrangler ^4.165.0, Vitest ^4.1.12, Playwright ^1.65.1, @axe-core/playwright ^4.14.0. Não adicionar pacote. O path da cruz é copiado para `Icone.astro`; não se instala `lucide`.

**Storage**: Cloudflare D1 (SQLite). Nenhuma migração. `0001_init.sql`, `0002_acesso.sql` e `0003_adocao.sql` ficam intocados. Seeds continuam inserindo `'castracao'`.

**Testing**: Vitest (`npm run test`) e Playwright (`npm run test:e2e`, Wrangler em `127.0.0.1:4321`, `tests/e2e/global-setup.ts` aplica `scripts/seed-e2e.sql`). Axe já roda na suíte. Não apagar teste.

**Target Platform**: Site Astro na Cloudflare (D1 + R2 + Access). Desenvolvimento local com `npm run dev:local`. A suíte não reutiliza um `dev` já aberto na 4321 quando `CI=1`.

**Project Type**: Site web existente (páginas Astro, um CSS global, painel no mesmo app).

**Performance Goals**: Não acrescentar JavaScript, fonte nem imagem. Lighthouse das páginas já medidas (`/`, `/catalogo`, `/contato`) permanece ≥ 90 nas quatro categorias, no mesmo `npm run test:e2e`.

**Constraints**: Sem `style=` novo. Sem SVG em `data:`. Sem mexer em `.github/workflows`, nos blocos de ambiente/bindings/IDs de `wrangler.jsonc`, em `core.hooksPath`, em segredos ou no acesso da CQ-005. CSP estrita permanece. Não reabrir as correções visuais nem a etiqueta da feature 004. Não imprimir `.dev.vars`.

**Scale/Scope**: Um rótulo, um ícone, uma descrição de seed, testes e uma emenda em `design/design-spec.md`. Cinco categorias, os mesmos valores em centavos.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como esta feature cumpre |
| --- | --- |
| I. Spec-driven | Spec, plano, research, data-model, contrato e tasks nesta pasta antes de código de produção. A decisão da chave está na spec. |
| II. TypeScript estrito | Sem `any` novo. A chave continua `string` do mapa já tipado. O nome `cross` entra na união que `BarrasMes.astro` já declara. |
| III. Testes | Unitário do mapa de rótulos. E2e da transparência troca a asserção, não some. E2e do seletor grava um lançamento novo e confere a barra. Hero continua exigindo "castração". |
| IV. Portões | Scripts `lint`, `typecheck`, `test`, `build` e `test:e2e` já existem e continuam não interativos. Lockfile intocado. Sem `.gates` novo. |
| V. WCAG 2.2 AA | O nome fica em texto ao lado do ícone, que continua `aria-hidden`. O `<select>` já tem `<label for="categoria">`. Um `h1` por página não muda. Axe sem serious/critical novo. |
| VI. Performance e SEO | Sem JS novo, sem fonte nova, sem imagem nova. Título e descrição das páginas não mudam. |
| VII. Segurança | Sem segredo. Sem HTML novo com dado de formulário. O ícone é path fixo no componente, no mesmo `set:html` já usado para os outros desenhos. Sem `data:`. |

Revisão pós-desenho: os mesmos sete itens seguem sem violação. Não há linha na tabela de complexidade.

## Project Structure

### Documentation (this feature)

```text
specs/005-gastos-medicos/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── categoria.md
├── tasks.md
└── harness/
```

Emendas já feitas pelo analista, que o implementador não reverte:

- `specs/001-site-v1/spec.md` (FR-017, FR-041) e `data-model.md` (rótulos)
- `specs/002-fidelidade-figma/spec.md` (FR-012) e `data-model.md` (ordem e porcentagens)
- `specs/004-ajustes-visuais-adocao/spec.md` (FR-013, FR-019, SC-008), `data-model.md`, `quickstart.md`, `contracts/adocao.md` e `contracts/visual.md` — só o rótulo; o resto da 004 fica fechado

### Source Code (repository root)

```text
src/lib/text.ts                         # CATEGORIA_LABEL.castracao = "Gastos médicos"
src/components/Icone.astro              # chave cross, path Lucide, sem data:
src/components/BarrasMes.astro          # icones.castracao = "cross"
scripts/seed-e2e.sql                    # descrição t2
design/design-spec.md                   # emenda do rótulo e do ícone
tests/unit/categoria-gastos-medicos.test.ts
tests/e2e/transparencia.spec.ts         # texto exato novo
tests/e2e/admin-categoria.spec.ts       # seletor e lançamento novo
```

Não editar: `src/pages/index.astro` (marca-texto), `src/components/Rodape.astro`, `src/pages/transparencia.astro`, `src/pages/admin/transparencia/index.astro`, `src/lib/transparencia.ts`, `scripts/seed-exemplo.sql`, `migrations/`, `package.json`, `playwright.config.ts`, `.github/`, `wrangler.jsonc`.

**Structure Decision**: O site já existe num único app Astro. Esta feature só troca o valor do mapa, o ícone da barra e uma descrição de seed. Páginas que já consomem `CATEGORIA_LABEL` não são reescritas.

## Complexity Tracking

Nenhuma violação da constituição. Tabela vazia de propósito.

## Post-design re-check

O desenho não introduz dependência, migração, rota, coluna nem script. O contrato `contracts/categoria.md` lista as superfícies, o path da cruz e a emenda da design-spec. `quickstart.md` é o roteiro de verificação, sem corpo de teste nem SQL de migração.
