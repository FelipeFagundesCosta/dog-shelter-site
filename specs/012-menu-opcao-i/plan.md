# Implementation Plan: Cabeçalho Opção I

**Branch**: `012-menu-opcao-i` | **Date**: 2026-12-08 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/012-menu-opcao-i/spec.md`

## Summary

O cabeçalho público passa a ser o mockup Opção I. No desktop, sem rolagem, a faixa marinho traz a frase, o Instagram (só o ícone, se houver URL) e os dois botões de doar; o menu creme centraliza os cinco links, com «A estante» sempre em destaque. Depois de 80 px de rolagem a faixa some e uma barra fixa de 56 px (1440) ou 52 px (1024) fica no topo, com um botão «Doar» que abre o dropdown. Um espaçador guarda a altura do topo no fluxo, então o conteúdo não pula e encolher não muda a altura rolável. Abaixo de 1024 px o hambúrguer continua como está, só com a lista nova. Admin, carrossel, Pix, bordas e miolo das páginas não mudam.

A stack não muda: Astro 5, TypeScript strict, Vitest, Playwright. Nenhuma dependência nova.

## Technical Context

**Language/Version**: TypeScript 5.9 strict, Node v24.22.3 (engines `>=20.19.0`)

**Primary Dependencies**: Astro ^5.18.2, `@astrojs/cloudflare` ^12.6.13, Vitest ^4.1.12, `@playwright/test` ^1.65.1, `@axe-core/playwright` ^4.14.0. Sem biblioteca nova.

**Storage**: D1 já existente (`site_settings.instagram_url`). Esta tarefa não cria tabela nem migração.

**Testing**: Vitest (`npm test`) para a função de histerese e o rótulo do Instagram. Playwright para alturas, dropdown, CLS, menos movimento, celular e regressões. O seed e2e deixa `instagram_url` nulo (`scripts/seed-e2e.sql`); o ícone não aparece nesse banco.

**Target Platform**: Site Astro na Cloudflare (Workers). Preview local com `npm run dev:local`.

**Project Type**: Site web (frontend Astro com rotas de servidor já existentes).

**Performance Goals**: Um script pequeno no cabeçalho, sem ler layout no handler de scroll. Transição de cerca de 200 ms, zero com `prefers-reduced-motion`. Sem CLS no conteúdo (tolerância 1 px).

**Constraints**: Não pôr `overflow-x` em `html` nem `body`. Não editar carrossel, admin, workflows, wrangler, segredos. Sem push. Contraste AA com os tokens já existentes. Cabeçalho reserva 146 px (a partir de 1440) ou 130 px (1024–1439) no fluxo.

**Scale/Scope**: Um componente público (`Cabecalho.astro`), CSS em `global.css`, dois módulos pequenos, testes e uma emenda em `design/design-spec.md`.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Resultado |
| --- | --- |
| I. Spec-driven | Passa. Spec em `specs/012-menu-opcao-i/` antes de código. |
| II. TypeScript strict | Passa. Funções novas sem `any`. Sem dependência nova. |
| III. Testes | Passa. Unitários da histerese e do rótulo; e2e dos fluxos novos e atualização dos que citam o menu antigo. |
| IV. Portões | Passa. `lint`, `typecheck`, `test`, `build`, `test:e2e` já existem. Não criar script nem mexer em `.github/workflows`. |
| V. WCAG 2.2 AA | Passa, com desvio registrado: letras de «A estante» e «Sebo solidário» em `--laranja-tinta`; botões laranja com rótulo branco a 19 px; foco pêssego na faixa marinho. |
| VI. Performance e SEO | Passa. Sem JS novo além do cabeçalho. Título, meta e `lang` não mudam. |
| VII. Segurança | Passa. Instagram continua `target="_blank"` e `rel="noopener noreferrer"`. Sem segredo. |

Sem violação. Complexity Tracking vazio.

Revisão depois do desenho: os contratos não acrescentam biblioteca, rota, binding nem `overflow-x`. O gate continua passando.

## Project Structure

### Documentation (this feature)

```text
specs/012-menu-opcao-i/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/cabecalho.md
├── tasks.md
├── checklists/requirements.md
└── harness/
```

### Source Code (repository root)

```text
src/components/Cabecalho.astro
src/components/Icone.astro
src/scripts/menu.ts
src/scripts/cabecalho-estado.ts
src/scripts/cabecalho.ts
src/lib/instagram-rotulo.ts
src/styles/global.css
src/layouts/Publico.astro
public/menu-sem-js.css
design/design-spec.md
tests/unit/cabecalho-estado.test.ts
tests/unit/instagram-rotulo.test.ts
tests/unit/faixa-nav.test.ts
tests/unit/botoes-contraste.test.ts
tests/e2e/cabecalho-opcao-i.spec.ts
tests/e2e/cabecalho.spec.ts
tests/e2e/cq016-publico.spec.ts
tests/e2e/design-fidelity.spec.ts
```

**Structure Decision**: O site já é um projeto Astro único. O cabeçalho público é `src/components/Cabecalho.astro`, usado só por `src/layouts/Publico.astro`. O admin usa `src/layouts/Admin.astro` e não importa esse componente. A lógica sem DOM fica em módulos testáveis pelo Vitest; o DOM fica em `cabecalho.ts`.

## Complexity Tracking

> Sem violações da constituição.

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --- | --- | --- |
| — | — | — |
