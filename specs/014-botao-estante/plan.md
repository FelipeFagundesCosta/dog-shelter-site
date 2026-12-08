# Implementation Plan: Botão «Ir para a estante»

**Branch**: `014-botao-estante` | **Date**: 2026-12-08 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/014-botao-estante/spec.md`

## Summary

«A estante» deixa de ser um link de texto com ícone à esquerda. Um único `<a href="/catalogo">` com o rótulo «Ir para a estante» e o SVG `livro-aberto` depois do texto ocupa a coluna direita da grade `1fr auto 1fr` no topo, fica imediatamente à esquerda de «Doar» na barra rolada e é o primeiro item do menu abaixo de 1024 px. A pílula no computador copia, por classe compartilhada, a caixa de `.btn-faixa-livros` (36 px, 19 px, peso 800, `#D35013`, texto branco). A página atual, no botão e nos quatro links, passa a ser um risco de 2 px em `#0F2A48`. As cores da CQ-018 e os seletores que os testes dela exigem permanecem.

## Technical Context

**Language/Version**: TypeScript strict, Node v24.22.3 (já instalado; o projeto exige Node 18+)

**Primary Dependencies**: Astro 5, o CSS de `src/styles/global.css`, Playwright e Vitest já presentes. Nenhuma dependência nova.

**Storage**: N/A (só marcação e CSS do cabeçalho)

**Testing**: Vitest (`npm test`) e Playwright (`npx playwright test tests/e2e/botao-estante-cq019.spec.ts`). O arquivo de aceitação é protegido.

**Target Platform**: Site público Astro já publicado pelo worker existente. Viewports 390, 1024, 1100, 1280 e 1440.

**Project Type**: Site web (Astro) com cabeçalho compartilhado em `src/components/Cabecalho.astro`

**Performance Goals**: Sem JavaScript novo. A barra rolada continua com o mesmo script (`src/scripts/cabecalho.ts`). CLS do espaçador permanece ≤ 1 px. Sem `overflow-x` em `html` ou `body`.

**Constraints**: Não alterar cores da CQ-018, alturas 146/130/56/52, histerese (80 / 24), dropdown «Doar», testes `cabecalho-cores-cq018` e o bloco CSS que `botoes-contraste.test.ts` e `faixa-nav.test.ts` procuram por texto. Contraste branco/`#D35013` = 4,26:1; manter 19 px e peso 800 (texto grande).

**Scale/Scope**: Um componente, uma folha CSS, uma emenda em `design/design-spec.md` e a atualização dos testes antigos que ainda citam «A estante» como link.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Resultado |
| --- | --- |
| I. Spec-driven | Spec em `specs/014-botao-estante/` antes de código de produção. |
| II. TypeScript strict | Sem código novo de script. O markup Astro existente continua tipado. Sem `any`. |
| III. Testes | Aceitação Playwright protegida mais atualização dos e2e que citam o menu antigo. Vitest da CQ-018 não é afrouxado. |
| IV. Portões | `lint`, `typecheck`, `test`, `build`, `test:e2e` já existem. Nada de workflow novo. |
| V. WCAG 2.2 AA | Um link, nome acessível «Ir para a estante», SVG `aria-hidden`, `aria-current="page"`, foco com o outline marinho de 3 px já global. Contraste de texto grande registrado, cor mantida. |
| VI. Performance e SEO | Sem JS, fonte ou rota nova. Título das páginas não muda. |
| VII. Segurança | Sem segredo, sem entrada nova, sem `innerHTML` novo. |

Sem violação. Complexity Tracking vazio.

## Project Structure

### Documentation (this feature)

```text
specs/014-botao-estante/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/cabecalho-estante.md
├── tasks.md
├── checklists/requirements.md
└── harness/
```

### Source Code (repository root)

```text
src/components/Cabecalho.astro    # único link e ordem do menu
src/components/Icone.astro        # só consumo de livro-aberto; não editar o mapa
src/styles/global.css             # classe compartilhada, posição, indicador
src/scripts/cabecalho.ts          # não editar histerese nem dropdown
design/design-spec.md             # emenda CQ-019
tests/e2e/botao-estante-cq019.spec.ts   # protegido; não editar
tests/e2e/cabecalho-opcao-i.spec.ts     # atualizar expectativas do menu antigo
tests/e2e/design-fidelity.spec.ts       # trocar «A estante» pelo botão novo
```

**Structure Decision**: Projeto único já existente. A mudança cabe no cabeçalho e no CSS global. Não há pasta nova de código.

## Phase 0: Research

Resolvido em [research.md](./research.md). Não restou `NEEDS CLARIFICATION`.

## Phase 1: Design

- Modelo visual: [data-model.md](./data-model.md)
- Contrato de markup e CSS: [contracts/cabecalho-estante.md](./contracts/cabecalho-estante.md)
- Como provar: [quickstart.md](./quickstart.md)

### Constitution Check (depois do desenho)

Os artefatos não introduzem dependência, script, rota nem cor nova. O gate continua passando.

## Complexity Tracking

> Nenhuma violação da constituição.
