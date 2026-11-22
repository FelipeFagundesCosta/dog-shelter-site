# Implementation Plan: Destaque para adoção e carrossel na home

**Branch**: `008-destaque-carrossel` | **Date**: 2026-11-22 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/008-destaque-carrossel/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

A home deixa de ter a seção clara "Disponíveis para adoção". Dentro do painel "Cães que estamos ajudando" entra um cartaz (Opção 3) que só mostra cão publicado com `disponivel_para_adocao = 1`. Se houver vários, o mesmo cartaz desliza para o lado a cada 5 segundos. Embaixo, "Todos os cães ajudados" lista todos os publicados, disponíveis primeiro, no `CaoCard` atual. "Na estante agora" usa o mesmo carrossel. Sem biblioteca nova: CSS `scroll-snap` e um script curto com `setInterval`. Sem migração. Sem chips inventados. Sem adotável publicado, o cartaz não é desenhado.

Stack inalterada: Astro 5.18, TypeScript estrito, D1, Vitest 4, Playwright 1.65 (com `page.clock`), axe. Node do ambiente: v24.22.1. Nenhuma dependência nova.

## Technical Context

**Language/Version**: TypeScript 5.9 estrito, Node v24.22.1 (o projeto declara `engines.node` `>=20.19.0`)

**Primary Dependencies**: Astro ^5.18.2, @astrojs/cloudflare ^12.6.13, Wrangler ^4.165.0, Vitest ^4.1.12, Playwright ^1.65.1 (`page.clock.install` / `fastForward` já existem em `playwright-core`), @axe-core/playwright ^4.14.0. Não adicionar pacote. Proibido Swiper, Embla, Keen Slider e similares.

**Storage**: Cloudflare D1 (SQLite). Sem migração. `caes` continua com nome, história, custeado, foto, publicado, `disponivel_para_adocao` e ordem. `migrations/` fica intocado. Seeds de exemplo ganham linhas, não colunas.

**Testing**: Vitest (`npm run test`) para ordenação, trecho, rótulo e a decisão de automatizar. Playwright (`npm run test:e2e`, que também roda Lighthouse) com relógio falso instalado antes do `goto`. Axe sem `serious`/`critical` na home e em `/adocao`. Atualizar `tests/e2e/adocao-pagina.spec.ts` e `tests/e2e/livro-fileira.spec.ts`. Não apagar teste: reescrever o que ainda espera a seção antiga ou a grade `home-quatro`.

**Target Platform**: Site Astro na Cloudflare (D1 + R2 + Access). Desenvolvimento local com `npm run dev:local`. A suíte e2e sobe o próprio servidor quando `CI=1` e usa `.wrangler/e2e-state`.

**Project Type**: Site web existente (páginas Astro, um CSS global, script de página no mesmo app).

**Performance Goals**: Um script só onde o componente de carrossel entra (a home). Sem JS de terceiros. Imagens de cão e livro continuam as que já existem (`loading="lazy"`, dimensões no `CaoCard`). Fontes continuam com `font-display: swap` via Fontsource. Lighthouse das páginas já medidas permanece ≥ 90. Nenhuma rota nova.

**Constraints**: CSP em `src/middleware.ts`: `style-src 'self'`, `script-src 'self'`, `img-src` sem `data:`. Sem `style=`, sem `<style is:inline>`, sem SVG em `data:`. Script no padrão de `src/components/Cabecalho.astro` (`<script>` que importa um módulo, sem `is:inline`). Sem `innerHTML`. Sem mexer em `.github/workflows`, nos blocos de ambiente, bindings ou IDs de `wrangler.jsonc`, em `core.hooksPath` ou em segredos. Não imprimir `.dev.vars` nem o e-mail do bypass. Não reabrir autenticação, Gastos médicos, a UX do admin da CQ-010, a aba `/adocao`, a etiqueta, os indicadores nem o contraste do primário e do Sair.

**Scale/Scope**: Três regiões na home (cartaz, cães, livros). A fileira de cães lista todos os publicados. A estante da home passa de `LIMIT 4` para `LIMIT 8`. O catálogo não muda.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como esta feature cumpre |
| --- | --- |
| I. Spec-driven | Spec, plano, research, data-model, contratos e tasks nesta pasta antes de código de produção. As cinco decisões estão na spec. |
| II. TypeScript estrito | Funções puras em `src/lib/carrossel.ts` e o script do DOM sem `any`. Sem `@ts-ignore`. |
| III. Testes | Unitários das funções puras e do SQL da home. E2e novo para cartaz, ordem, relógio, pausa, teclado, menos movimento, livros e home sem a seção antiga. Axe na home e em `/adocao`. Testes antigos são reescritos, não apagados. |
| IV. Portões | Scripts `lint`, `typecheck`, `test`, `build` e `test:e2e` já existem e continuam não interativos. Lockfile intocado. Sem `.gates` novo. |
| V. WCAG 2.2 AA | Um `h1` já existente no hero. Cartaz usa `h3` para o nome. Região com `aria-roledescription="carousel"`. Botões com nome em português. Foco visível: no painel marinho o anel é `--pessego`, porque `--marinho` sobre `--painel` some. Pausa explícita (2.2.2), além de hover e foco. Tab não fica preso. Sem movimento quando `prefers-reduced-motion: reduce`. Contraste medido nos tokens atuais (ver `contracts/visual.md`). |
| VI. Performance e SEO | Um módulo na home. Sem página nova, sem mudança de `<title>` ou sitemap. `/adocao` continua no sitemap. |
| VII. Segurança | Sem segredo. Sem `innerHTML`. Sem estilo inline. Sem `data:` novo. Seeds continuam de exemplo. |

Revisão pós-desenho: os mesmos sete itens seguem sem violação. Não há linha na tabela de complexidade.

## Project Structure

### Documentation (this feature)

```text
specs/008-destaque-carrossel/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── home.md
│   ├── carrossel.md
│   └── visual.md
├── tasks.md
└── harness/
```

### Source Code (repository root)

```text
src/lib/carrossel.ts                 # funções puras: ordem, trecho, rótulo, deveAutomatizar
src/lib/impacto.ts                   # SQL_CAES_HOME sem LIMIT; SQL_ESTANTE_HOME LIMIT 8; some SQL_CAES_ADOCAO_HOME
src/scripts/carrossel.ts             # setInterval, scrollTo, pausa, pontos; sem innerHTML
src/components/Carrossel.astro       # uma região reutilizada três vezes
src/components/CaoCard.astro         # não muda o contrato; a fileira continua usando
src/components/LivroCard.astro       # não muda
src/pages/index.astro                # some a seção; entram cartaz e dois carrosséis
src/pages/adocao.astro               # não muda
src/styles/global.css                # cartaz, trilho, setas, pontos; estende o cartão de livro no carrossel
scripts/seed-exemplo.sql             # Nino publicado sem a marca
scripts/seed-e2e.sql                 # Luna publicada sem a marca e um livro disponível
design/design-spec.md                # emenda 2026-11-22
design/frontend.json                 # referências op3 da home
design/referencias/op3-home-desktop.png
design/referencias/op3-home-mobile.png
tests/unit/carrossel.test.ts
tests/unit/lista-adocao.test.ts      # deixa de exigir LIMIT 3
tests/e2e/carrossel-home.spec.ts
tests/e2e/adocao-pagina.spec.ts      # a home não tem mais a seção
tests/e2e/livro-fileira.spec.ts      # seletor novo; alinhamento permanece
```

**Structure Decision**: Tudo fica no app Astro que já existe. O carrossel é um componente com slot e um script. O cartaz, a fileira de cães e a fileira de livros são três usos desse componente, não três implementações.

## Complexity Tracking

> Nenhuma violação da constituição. Tabela vazia de propósito.
