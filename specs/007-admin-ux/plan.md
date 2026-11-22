# Implementation Plan: UI e UX do painel admin

**Branch**: `007-admin-ux` | **Date**: 2026-11-21 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/007-admin-ux/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

O miolo de `/admin` deixa de repetir os seis destinos da barra e passa a mostrar a frase "Resumo do que está cadastrado." mais três cartões com `COUNT(*)` de livros, cães e lançamentos. As caixas Publicado e Disponível para adoção deixam de herdar o visual de campo de texto (barra vazia de largura total). A pílula Escolher arquivo permanece; o grupo ganha folga, o nome do arquivo depois da escolha e a prévia quando já existe mídia pública. Em Transparência, Incluir ganha 16 px acima e os Excluir da lista ficam compactos numa grade. Em Configurações, PIX e Doação de livros ganham linha e 32 px de respiro. Nada de dependência nova, migração ou rota nova.

Stack inalterada: Astro 5.18, TypeScript estrito, D1, Vitest 4, Playwright 1.65, axe. Node do ambiente: v24.22.1. Nenhuma dependência nova.

## Technical Context

**Language/Version**: TypeScript 5.9 estrito, Node v24.22.1 (o projeto declara `engines.node` `>=20.19.0`)

**Primary Dependencies**: Astro ^5.18.2, @astrojs/cloudflare ^12.6.13, Wrangler ^4.165.0, Vitest ^4.1.12, Playwright ^1.65.1, @axe-core/playwright ^4.14.0. Não adicionar pacote.

**Storage**: Cloudflare D1 (SQLite). Sem migração. As contagens leem `livros`, `caes` e `transparencia_itens` com `COUNT(*)`, sem `WHERE`, para incluir rascunho. `migrations/` fica intocado.

**Testing**: Vitest (`npm run test`) e Playwright (`npm run test:e2e`, que também roda Lighthouse). A suíte e2e aplica `scripts/seed-e2e.sql` em `.wrangler/e2e-state` via `tests/e2e/global-setup.ts`. Nesse seed há 4 livros, 4 cães e 3 lançamentos. Axe no padrão de `tests/e2e/adocao-pagina.spec.ts`. Não apagar teste. O teste da pílula em `tests/e2e/design-fidelity.spec.ts` ("pilula de arquivo no painel admin") continua valendo, inclusive `margin-top: 0` na `label.arquivo-acao` e a ausência de "Choose File", "No file chosen" e "Nenhum arquivo escolhido".

**Target Platform**: Site Astro na Cloudflare (D1 + R2 + Access). Desenvolvimento local com `npm run dev:local`. A suíte não reutiliza um `dev` já aberto na 4321 quando `CI=1`.

**Project Type**: Site web existente (páginas Astro, um CSS global, painel no mesmo app).

**Performance Goals**: O único JavaScript novo é o que escreve o nome do arquivo escolhido, no mesmo padrão de `src/scripts/copiar.ts` (script processado pelo Astro, sem `is:inline`). As contagens são três `COUNT(*)`. Imagem de prévia, quando existe, pede no máximo 96 px no lado maior. Fontes continuam com `font-display: swap`. Lighthouse das páginas já medidas permanece ≥ 90. `/admin` continua `noindex`.

**Constraints**: Sem `style=` novo. Sem SVG em `data:` novo. Sem copiar o tique de `.escolha`, que usa `data:image/svg+xml` e a CSP (`img-src 'self'` mais a base R2, sem `data:`) não o autoriza. Sem mexer em `.github/workflows`, nos blocos de ambiente, bindings ou IDs de `wrangler.jsonc`, em `core.hooksPath` ou em segredos. Não imprimir `.dev.vars` nem o e-mail do bypass. Não reabrir autenticação, adoção, Gastos médicos, animais ajudados, a etiqueta de adoção nem o contraste de Sair. Não escurecer `--laranja` nem o repouso de `.btn-prim`: o branco sobre `#D35013` a 19 px (4,26:1) é texto grande e permanece. CSP estrita permanece (`style-src 'self'`, `script-src 'self'`).

**Scale/Scope**: Uma página de resumo, quatro formulários (criar e editar livro e cão), a lista de transparência e as seções de configurações. Sem rota nova. Sem campo novo no banco.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como esta feature cumpre |
| --- | --- |
| I. Spec-driven | Spec, plano, research, data-model, contratos e tasks nesta pasta antes de código de produção. As cinco decisões estão na spec. |
| II. TypeScript estrito | `numeroResumo` e as três SQL são TypeScript sem `any`. O script do nome do arquivo usa `textContent`. |
| III. Testes | Unitário das SQL e de `numeroResumo`. E2e novo em `tests/e2e/admin-ux.spec.ts` para resumo, caixas, arquivo, Incluir, Excluir e seções, nas três larguras. Axe sem serious/critical nas rotas tocadas. A pílula e o Sair continuam cobertos pelos testes que já existem. |
| IV. Portões | Scripts `lint`, `typecheck`, `test`, `build` e `test:e2e` já existem e continuam não interativos. Lockfile intocado. Sem `.gates` novo. |
| V. WCAG 2.2 AA | Um `h1` por página, já existente. Caixa associada pelo `label` que a envolve. Pílula continua `label` com `for`. Nome do arquivo em `aria-live="polite"`. Prévia com `alt`. Foco visível pelo `:focus-visible` já global. Excluir compacto com pelo menos 24 px nos dois eixos (AA 2.5.8), não 44, porque o botão grande é o que colava. Contraste 1.4.3: texto grande (≥ 19 px e peso ≥ 700) ≥ 3:1, como o primário branco sobre `--laranja` a 19 px (4,26:1, desvio aceito 1). Texto que não é grande ≥ 4,5:1. |
| VI. Performance e SEO | Um script curto só no layout do painel. `/admin` já tem `robots` noindex no `Admin.astro`. Não se acrescenta página pública nem entrada de sitemap. |
| VII. Segurança | Sem segredo. Sem `innerHTML`. A exclusão continua POST com csrf e `confirmar=sim` no mesmo endereço. Sem estilo inline. Sem `data:` novo. |

Revisão pós-desenho: os mesmos sete itens seguem sem violação. Não há linha na tabela de complexidade.

## Project Structure

### Documentation (this feature)

```text
specs/007-admin-ux/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── painel.md
│   ├── formularios.md
│   ├── listas.md
│   └── visual.md
├── tasks.md
└── harness/
```

### Source Code (repository root)

```text
src/pages/admin/index.astro              # miolo: sai ul.atalhos, entram os três cartões
src/pages/admin/livros/novo.astro        # caixa + estilo scoped que hoje estica todo input
src/pages/admin/livros/[id].astro        # caixa, prévia, nome do arquivo
src/pages/admin/caes/novo.astro
src/pages/admin/caes/[id].astro
src/pages/admin/transparencia/index.astro
src/pages/admin/configuracoes.astro
src/layouts/Admin.astro                  # importa o script do nome; não mexe no Sair
src/styles/global.css                    # exclusão do checkbox, cartões, lista, seções
src/lib/admin/resumo.ts                  # SQL e numeroResumo
src/lib/midia.ts                         # urlPublica já existe; não mudar a assinatura
src/scripts/arquivo-nome.ts              # escreve o nome depois da escolha
design/design-spec.md                    # emenda no fim; PNG e figma-fonte intocados
tests/unit/resumo-painel.test.ts
tests/e2e/admin-ux.spec.ts
```

**Structure Decision**: O painel já vive em `src/pages/admin/` com um CSS global. Esta feature não cria app, pasta de componentes nova nem rota. O script segue `src/scripts/copiar.ts`, importado por um `<script>` processado (sem `is:inline`) em `src/layouts/Admin.astro`.

## Complexity Tracking

Nenhuma violação da constituição. Tabela não se aplica.

## Phase 0 e Phase 1

Pesquisa em [research.md](./research.md). Modelo em [data-model.md](./data-model.md). Contratos em [contracts/](./contracts/). Roteiro de verificação em [quickstart.md](./quickstart.md).

Fora desta feature, mesmo que o arquivo seja aberto: adoção, folga de `/doar-livros`, rótulos da home, etiqueta de adoção, bloco de Sair em `global.css` (`.admin-topo-marinho a.btn-fantasma`), `migrations/`, `.github/workflows/`, `wrangler.jsonc`, `.dev.vars`.
