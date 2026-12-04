# Implementation Plan: Setas e loop contínuo dos carrosséis

**Branch**: `010-carrossel-setas-loop` | **Date**: 2026-12-01 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/010-carrossel-setas-loop/spec.md`

## Summary

A home deixa de paginar os carrosséis por folha. Cartaz, fileira de cães e estante andam um item por passo, com setas Anterior e Próximo ao lado do trilho, e a volta do último ao primeiro segue em frente por meio de clones e um reposicionamento sem transição. A estante passa a mostrar 3 livros inteiros a partir de 1024 px. A fileira de cães guarda as vagas da CQ-012. Não há biblioteca nova, nem botão Pausar, nem barra de rolagem.

## Technical Context

**Language/Version**: TypeScript strict (`"strict": true`), Node v24.22.1 na máquina, `engines.node` `>=20.19.0`.

**Primary Dependencies**: Astro ^5.18.2, `@astrojs/cloudflare` ^12.6.13, Vitest ^4.1.12, Playwright ^1.65.1, `@axe-core/playwright` ^4.14.0. Nenhuma dependência nova. Sem Swiper, Embla ou Keen.

**Storage**: D1 já existente. Sem migration. `SQL_ESTANTE_HOME` continua `LIMIT 8`. Seeds não mudam.

**Testing**: `npm run test` (Vitest, sem watch) e `npm run test:e2e` (Playwright em `http://127.0.0.1:4321` mais Lighthouse). E2e de carrossel com `CI=1`. Axe sem `serious`/`critical` na home e em `/adocao`.

**Target Platform**: Site Astro na Cloudflare (wrangler). O preview de teste é `npx wrangler dev --port 4321`. Não mexer em `wrangler.jsonc`.

**Project Type**: Site web já existente (páginas Astro, CSS global, um módulo de carrossel).

**Performance Goals**: Sem JS de terceiros. Transição de 400 ms. Lighthouse da home não regride nas metas que o harness já cobra (Performance, Accessibility, Best Practices e SEO).

**Constraints**: CSP `style-src 'self'` sem `unsafe-inline`. Posição só por `setProperty("--deslocamento", ...)`. Sem `style=`, sem `cssText`, sem SVG em `data:`, sem `innerHTML`. Setas ≥ 44 px, contraste da marca ≥ 3:1. Não alterar `.github/workflows`, `deploy.yml`, `ci.yml`, bindings de `wrangler.jsonc`, `core.hooksPath` nem segredos. Não imprimir `.dev.vars` nem o e-mail do bypass. Não reabrir autenticação, Gastos médicos, admin, `/adocao` nem quem entra no cartaz.

**Scale/Scope**: Três regiões na home. No máximo 8 livros no trilho da estante. Cães publicados da home (o seed de e2e tem 4).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Resultado |
| --- | --- |
| I. Spec-driven | Esta pasta é a spec antes do código. Premissas na spec e nas contracts. |
| II. TypeScript strict | O módulo novo segue o `tsconfig` já strict. Sem `any` e sem `@ts-ignore`. Funções puras em `src/lib/carrossel.ts`. |
| III. Testes | Vitest para o motor puro. Playwright para setas, vagas, loop medido, clones, pausa, reduced-motion, axe. Testes antigos são reescritos, não apagados para ficar verde. |
| IV. Portões | `lint`, `typecheck`, `test`, `build`, `test:e2e` já existem. Não criar script novo. Lockfile intocado (sem dependência nova). |
| V. WCAG 2.2 AA | Botões com nome, alvo 44 px, foco visível, Tab que sai da região. Clones `inert` e `aria-hidden`. Desvio já aceito: sem botão Pausar; a pausa é ponteiro, foco e toque, mais `prefers-reduced-motion`. |
| VI. Performance e SEO | Sem biblioteca. A home já tem title, description e um `h1`. Não mudar o head. |
| VII. Segurança | CSP intacta. Sem segredo. Sem `innerHTML`. |

Revisão pós-design: os gates continuam satisfeitos. A exceção de processo (branch a partir de `009-carrossel-refino` em `cf62603`, não da `main`) está em Complexity Tracking. Não é desvio de código.

## Project Structure

### Documentation (this feature)

```text
specs/010-carrossel-setas-loop/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── carrossel.md
│   ├── visual.md
│   └── home.md
├── checklists/requirements.md
├── harness/
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── components/Carrossel.astro
├── lib/carrossel.ts
├── pages/index.astro
├── scripts/carrossel.ts
└── styles/global.css
design/
├── design-spec.md          # emenda 2026-12-01
└── frontend.json           # refinoCarrossel
tests/
├── unit/carrossel.test.ts
├── e2e/carrossel-home.spec.ts
└── e2e/carrossel-loop.spec.ts
```

**Structure Decision**: Um site Astro só. O comportamento novo cabe no carrossel que a CQ-012 já deixou. Não há pacote, rota nem tabela novos.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --- | --- | --- |
| Branch criada de `009-carrossel-refino` (`cf62603`) e não da `main` | A CQ-012 está aprovada só nesse commit local. A `main` não tem o refino. | Partir da `main` reabriria a home inteira e contradiz o enunciado da CQ-013. |

## Phase 0 e Phase 1

Pesquisa em [research.md](./research.md). Modelo em [data-model.md](./data-model.md). Contratos em [contracts/](./contracts/). Roteiro de verificação em [quickstart.md](./quickstart.md).

Decisões que o implementador não reabre:

1. Clones nas pontas mais `setProperty("--deslocamento")`, nunca `scrollLeft` como motor e nunca `cssText`.
2. Estante 3 a partir de 1024 px; cães 3 só a partir de 1200 px; cartaz sempre 1.
3. Setas de 48 px sobre a borda, trilho na mesma largura de hoje, para o ± 1 px sobreviver quando uma região gira e a outra não.
4. Um ponto por item real. Arco mais curto; empate anda para a frente.
5. Sem JS: `overflow: hidden`, primeira janela, zero setas e zero pontos no DOM.
