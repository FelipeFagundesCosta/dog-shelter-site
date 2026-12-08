# Implementation Plan: Cores do cabeçalho e coração do dropdown

**Branch**: `013-cabecalho-cores-cq018` | **Date**: 2026-12-08 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/013-cabecalho-cores-cq018/spec.md`

## Summary

Três correções no cabeçalho público já entregue na Opção I. O título «Cão Quixote» está laranja `#B8460F` porque o miolo da marca reusa a classe do destaque pêssego; volta a `#0F2A48` direto na barra creme, sem essa tarja. Na faixa, «Quero doar livros» fica branco e «Doe via PIX» fica pêssego também com o link já visitado, no hover e no foco — hoje `a:visited` (especificidade 0,1,1) vence `.btn-faixa-*` (0,1,0) e pinta com `--boina`. O coração sai só do item «Doar livros» do painel. Não há asset novo, token novo nem mudança de layout.

## Technical Context

**Language/Version**: TypeScript 5.9 strict, Node v24.22.3 (engines `>=20.19.0`)

**Primary Dependencies**: Astro ^5.18.2, Vitest ^4.1.12, `@playwright/test` ^1.65.1, `@axe-core/playwright` ^4.14.0. Nenhuma dependência nova.

**Storage**: N/A. Sem migração, seed ou setting.

**Testing**: Vitest lê `src/styles/global.css` e `src/components/Cabecalho.astro` (o navegador não deixa o Playwright ler a cor real de `:visited`). Playwright confere a cor computada sem visita forçada, o hover de «Quero doar livros» e a ausência do coração no painel. Os arquivos `tests/unit/cabecalho-cores-cq018.test.ts` e `tests/e2e/cabecalho-cores-cq018.spec.ts` são do analista e não podem ser editados.

**Target Platform**: Site Astro já existente. Preview com `npm run dev:local`.

**Project Type**: Site web. Correção de CSS e de um ícone no markup.

**Performance Goals**: Zero JavaScript novo. Sem mudança de altura, imagem ou fonte.

**Constraints**: Não alterar valores em `:root`. Não trocar `/brand/logo.webp`. Não editar PNG, `design/frontend.json`, `figma-fonte/`, `src/scripts/menu.ts`, `src/scripts/cabecalho.ts`, workflows, package.json ou os testes de aceitação protegidos. Não mudar as expectativas pêssego de `tests/e2e/cabecalho-opcao-i.spec.ts`.

**Scale/Scope**: Duas regras novas e uma propriedade em `src/styles/global.css`, uma linha removida em `src/components/Cabecalho.astro`, uma emenda no fim de `design/design-spec.md`.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Resultado |
| --- | --- |
| I. Spec-driven | Passa. Spec, plano e contrato antes de código de produção. |
| II. TypeScript strict | Passa. Sem TypeScript novo. Sem `any`. |
| III. Testes | Passa. Testes de aceitação cobrem nome, faixa, PIX e coração. Os que já existem na Opção I continuam. |
| IV. Portões | Passa. `lint`, `typecheck`, `test`, `build`, `test:e2e` já estão no `package.json`. |
| V. WCAG 2.2 AA | Passa. Branco sobre `#D35013` a 19 px negrito = 4,26:1 (texto grande, mínimo 3:1). Marinho sobre creme = 12,12:1. Pêssego sobre marinho = 9,88:1. O estado visitado de hoje (boina sobre laranja) mede 2,05:1 e é o que esta correção elimina. Foco visível não muda. |
| VI. Performance e SEO | Passa. Sem JS, sem imagem nova, título e meta intactos. |
| VII. Segurança | Passa. Sem entrada nova, sem segredo, sem HTML dinâmico. |

Sem violação. Complexity Tracking vazio.

Revisão depois do desenho: o contrato só acrescenta seletores de cor e tira um ícone. Nenhuma rota, binding ou dependência. O gate continua passando.

## Project Structure

### Documentation (this feature)

```text
specs/013-cabecalho-cores-cq018/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/cabecalho-cores.md
├── tasks.md
└── checklists/requirements.md
```

### Source Code (repository root)

```text
src/styles/global.css
src/components/Cabecalho.astro
design/design-spec.md
tests/unit/cabecalho-cores-cq018.test.ts
tests/e2e/cabecalho-cores-cq018.spec.ts
```

**Structure Decision**: O site já é um único projeto Astro. Esta feature não cria pasta, script nem módulo. O CSS novo fica ao lado das regras do cabeçalho que já existem. O markup muda só dentro de `#painel-doar`.

## Complexity Tracking

Sem violações da constituição.

## Harness

Não há escolha de framework, integração ou API externa. A verificação das afirmações está em `research.md`, contra `src/styles/global.css`, `src/components/Cabecalho.astro` e `design/figma-fonte/opcao-a-home-desktop.txt`. O harness de pesquisa do Spec Kit fica de fora desta feature.
