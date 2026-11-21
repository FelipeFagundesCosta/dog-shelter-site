# Implementation Plan: Ajustes visuais e animais para adoção

**Branch**: `004-ajustes-visuais-adocao` | **Date**: 2026-11-21 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/004-ajustes-visuais-adocao/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Corrigir oito falhas visuais da Opção A e trocar o quarto indicador da home. O texto azul dos botões é a regra `a:visited { color: var(--boina) }`, que vence `.btn-prim` e `.btn-marinho` na especificidade. As caixas de doação diferem porque `.caixa-aceita` tem margem vertical e `/doar-livros` nem usa a grade `.par-caixas`. O fio do preço desce com o título porque o miolo do cartão não estica. O fio do hero cola no texto porque a primeira coluna pode encolher e o painel azul cresce por cima do vão. A faixa desalinha o ícone porque o link do Instagram não é flex. A navegação cola na marca porque o CTA usa `margin-left: auto` e os links começam no início da barra.

O quarto cartão deixa de contar lançamentos `castracao` e passa a contar cães publicados com `disponivel_para_adocao = 1`. A coluna entra só em `migrations/0003_adocao.sql`. A categoria de gasto Castração não sai.

Stack inalterada: Astro 5.18, TypeScript estrito, D1, Vitest 4, Playwright 1.65, axe. Node do ambiente: v24.22.1. Nenhuma dependência nova.

## Technical Context

**Language/Version**: TypeScript 5.9 estrito, Node v24.22.1 (o projeto já declara compatibilidade com Node 18+)

**Primary Dependencies**: Astro ^5.18.2, @astrojs/cloudflare ^12.6.13, Wrangler ^4.165.0, Vitest ^4.1.12, Playwright ^1.65.1, @axe-core/playwright ^4.14.0. Não adicionar pacote.

**Storage**: Cloudflare D1. Migração nova `migrations/0003_adocao.sql`. Não editar `0001_init.sql` nem `0002_acesso.sql`.

**Testing**: Vitest (`npm run test`) e Playwright (`npm run test:e2e`, sobe Wrangler em `127.0.0.1:4321`). Axe já roda em `tests/e2e/home-contato.spec.ts`.

**Target Platform**: Site Astro na Cloudflare (D1 + R2 + Access). Desenvolvimento local com `npm run dev:local` e suíte com o `webServer` do Playwright.

**Project Type**: Site web existente (páginas Astro, um CSS global, painel no mesmo app).

**Performance Goals**: Não acrescentar JavaScript. Lighthouse das páginas já medidas (`/`, `/catalogo`, `/contato`) permanece ≥ 90 nas quatro categorias, no mesmo `npm run test:e2e`.

**Constraints**: Sem estilo inline (`style=`). Sem ícone `data:` novo. Sem mexer em `.github/workflows`, nos blocos de ambiente/bindings/IDs de `wrangler.jsonc`, em `core.hooksPath`, em segredos ou no modelo de JWT/bypass da CQ-005. CSP estrita permanece. Contraste: branco em `#D35013` = 4,26:1 (só no primário de 19 px); branco em `#0F2A48` = 14,53:1; boina em `#D35013` = 2,05:1 e em `#0F2A48` = 1,66:1 (proibido em botão).

**Scale/Scope**: Oito correções de CSS, uma coluna, etiqueta, quatro arquivos de página de cão, seeds e testes. Até 100 cães, sem índice novo.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como esta feature cumpre |
| --- | --- |
| I. Spec-driven | Spec, plano, research, data-model, contratos e tasks nesta pasta antes de código de produção. |
| II. TypeScript estrito | Sem `any` novo. A marca é `0 \| 1`, igual a `publicado`. |
| III. Testes | Unitário da regra CSS e do SQL; e2e de caixas, fileira, botões, fio, adoção e a frase "Castração" que já existe. Nada de apagar teste para ficar verde: `home-contato.spec.ts` troca a asserção, não some. |
| IV. Portões | Scripts `lint`, `typecheck`, `test`, `build`, `test:e2e` já existem e continuam não interativos. Lockfile intocado. |
| V. WCAG 2.2 AA | Texto de botão deixa de cair para boina. Anel de foco: marinho no laranja/fantasma, pêssego no marinho. Etiqueta pêssego/marinho a 9,88:1. Um `h1` por página não muda. Axe sem serious/critical novo. |
| VI. Performance e SEO | Sem JS novo, sem fonte nova, sem imagem nova. Título e descrição das páginas de cão permanecem. |
| VII. Segurança | Sem segredo. A marca é 0 ou 1 vinda do checkbox, no mesmo POST com CSRF que já grava o cão. Sem HTML injetado. |

Revisão pós-desenho: os mesmos sete itens seguem sem violação. Não há linha na tabela de complexidade.

## Project Structure

### Documentation (this feature)

```text
specs/004-ajustes-visuais-adocao/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── visual.md
│   └── adocao.md
├── tasks.md
└── harness/
```

Emendas já feitas pelo analista, que o implementador não reverte:

- `specs/001-site-v1/spec.md` (FR-041) e `data-model.md` (coluna)
- `specs/002-fidelidade-figma/spec.md`, `data-model.md`, `quickstart.md` e o aviso no topo de `tasks.md`

### Source Code (repository root)

```text
src/styles/global.css              # botões, caixas, cartão, hero, faixa, navegação, etiqueta
src/pages/doar-livros.astro        # embrulhar as duas caixas em .par-caixas
src/pages/index.astro              # quarto cartão; passar a marca ao CaoCard; SELECT da home
src/components/CaoCard.astro       # etiqueta
src/components/LivroCard.astro     # sem mudança de markup se o CSS bastar
src/components/Cabecalho.astro     # sem mudança de markup se o CSS bastar
src/pages/caes/index.astro
src/pages/caes/[slug].astro
src/pages/admin/caes/index.astro
src/pages/admin/caes/novo.astro
src/pages/admin/caes/[id].astro
src/lib/caes.ts
src/lib/impacto.ts
migrations/0003_adocao.sql
scripts/seed-exemplo.sql
scripts/seed-e2e.sql
design/design-spec.md              # emenda escrita; PNGs intactos
tests/unit/botoes-contraste.test.ts
tests/unit/impacto-adocao.test.ts
tests/e2e/botoes-contraste.spec.ts
tests/e2e/doar-caixas.spec.ts
tests/e2e/livro-fileira.spec.ts
tests/e2e/hero-fio.spec.ts
tests/e2e/adocao.spec.ts
tests/e2e/home-contato.spec.ts     # trocar a asserção "castrações pagas"
```

**Structure Decision**: Um único app Astro na raiz. Não criar `frontend/` nem `backend/`. CSS novo entra em `src/styles/global.css`. Blocos `<style>` já existentes no Astro podem permanecer; não acrescentar `style=""`.

## Complexity Tracking

> Sem violação da constituição. Tabela vazia de propósito.
