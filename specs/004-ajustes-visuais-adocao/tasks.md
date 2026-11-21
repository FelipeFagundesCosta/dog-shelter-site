---
description: "Task list for ajustes visuais e animais para adoção"
---

# Tasks: Ajustes visuais e animais para adoção

**Input**: Design documents from `/specs/004-ajustes-visuais-adocao/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: obrigatórios (constituição, spec FR-019). Escreva o teste da história antes do CSS ou da página que o faz passar. Não apague asserção antiga: troque o texto esperado.

**Organization**: uma fase por história, depois da fundação. O site já existe. Não criar projeto, não instalar pacote.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode andar em paralelo (outro arquivo, sem depender de tarefa incompleta)
- **[Story]**: história da spec (US1…US6)
- Setup e fundação não levam história

## Path Conventions

Projeto único na raiz: `src/`, `tests/unit/`, `tests/e2e/`, `migrations/`, `scripts/`, `design/`.

## Phase 1: Setup

**Purpose**: Fixar o contrato visual escrito antes de mudar CSS.

- [ ] T001 Registrar em `design/design-spec.md` a seção "Emenda 2026-11-21" com o texto de `contracts/visual.md` (quarto cartão "animais para adoção", etiqueta pêssego/marinho, texto branco dos botões, caixas de mesma altura de 768 px em diante, fio do hero no vão de 80 px, faixa alinhada, vão de 56 px na navegação). Não editar PNG nem `design/frontend.json`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Coluna, cálculo e seeds. US6 não começa antes disto. US1–US5 só leem CSS e podem seguir a T001, mas a ordem abaixo evita dois edits no mesmo seed.

**Checkpoint**: `npm run db:migrate:local` aplica `0003` sem erro. `npm run test` ainda passa (o cálculo novo ainda não é exigido).

- [ ] T002 Criar `migrations/0003_adocao.sql` com `ALTER TABLE caes ADD COLUMN disponivel_para_adocao INTEGER NOT NULL DEFAULT 0 CHECK (disponivel_para_adocao IN (0, 1));`. Não editar `migrations/0001_init.sql` nem `migrations/0002_acesso.sql`. Se o apply recusar o CHECK, tirar só o CHECK e validar 0/1 em `src/lib/caes.ts`.
- [ ] T003 Estender `DadosCao` e os `INSERT`/`UPDATE` de `src/lib/caes.ts` com `disponivel_para_adocao` (0 ou 1).
- [ ] T004 Em `src/lib/impacto.ts`, apagar `SQL_CASTRACOES` e `castracoesPagas`. Exportar `SQL_ANIMAIS_ADOCAO` (`COUNT(*)` de `caes` com `publicado = 1 AND disponivel_para_adocao = 1`) e `animaisParaAdocao` em `IndicadoresImpacto` e em `buscarIndicadores` (`n ?? 0`). Incluir `disponivel_para_adocao` no `SELECT` de `SQL_CAES_HOME`.
- [ ] T005 Atualizar `scripts/seed-exemplo.sql` e `scripts/seed-e2e.sql` conforme `data-model.md`: Mel e Bidu com a marca (Bidu continua `publicado = 0`); Rex com a marca; inserir o cão oculto `c2` "Oculto (exemplo)" com marca ligada; inserir o livro `CQ-0004` número 4, publicado, `disponivel`, 900 centavos, gênero Romance, título "Um título comprido de propósito para alinhar a fileira (exemplo)"; `sequencias.valor = 4`. Não mudar CQ-0001, CQ-0002, CQ-0003 nem `instagram_url` da suíte (continua NULL).

---

## Phase 3: User Story 1 - Ler o botão em qualquer estado (Priority: P1)

**Goal**: Texto de botão não usa boina em nenhum estado.

**Independent Test**: `npx vitest run tests/unit/botoes-contraste.test.ts` e o spec de botões no Playwright, nas rotas `/`, `/catalogo`, `/doar-livros`, `/transparencia`, `/doar`.

- [ ] T006 [P] [US1] Criar `tests/unit/botoes-contraste.test.ts` lendo `src/styles/global.css`. Falha se não existir regra cujo seletor cubra `a.btn-prim:any-link` (ou lista equivalente com `:visited` e `:active`) com `color: var(--branco)`, e o mesmo para `.btn-marinho`. Fantasma permanece `var(--marinho)`. Destrutivo permanece `var(--laranja-tinta)`. `.btn-marinho:focus-visible` usa `var(--pessego)` no outline. A regra solta `a:visited { color: var(--boina) }` pode continuar para links comuns.
- [ ] T007 [P] [US1] Criar `tests/e2e/botoes-contraste.spec.ts`. Em 1440, 768 e 390 px, em `/` e `/catalogo`, um `.btn-prim` e um `.btn-marinho` visíveis têm `color` `rgb(255, 255, 255)` em repouso, depois de `hover()` e depois de `focus()`. O fantasma "Como doar" em `/` permanece `rgb(15, 42, 72)`. Não ler cor de `:visited` via `getComputedStyle` (o navegador esconde). Não exigir Instagram.
- [ ] T008 [US1] Em `src/styles/global.css`, travar as cores do contrato `contracts/visual.md` (seção Botões) com especificidade acima de `a:visited`. Manter `translateY(1px)` no ativo. Não usar `!important` nem `style=""`.

---

## Phase 4: User Story 2 - Caixas de doação do mesmo tamanho (Priority: P1)

**Goal**: As duas caixas coincidem na home e em `/doar-livros`.

**Independent Test**: `tests/e2e/doar-caixas.spec.ts` nas duas rotas, em 1440, 768 e 390 px.

- [ ] T009 [US2] Criar `tests/e2e/doar-caixas.spec.ts`. Em `/` e `/doar-livros`, localizar `.par-caixas > *` (duas caixas). Em 1440 e 768 px, largura, altura e `y` diferem no máximo 1 px. Em 390 px, `x` e largura diferem no máximo 1 px e os `y` diferem (estão empilhadas).
- [ ] T010 [US2] Em `src/pages/doar-livros.astro`, embrulhar as seções "A gente aceita" e "Não dá pra aceitar" num `div.par-caixas` (a home já tem). Em `src/styles/global.css`, zerar a margem das duas caixas, manter `gap: 28px` e `align-items: stretch`, e `height: 100%` nos filhos. Duas colunas só de 768 px em diante.

---

## Phase 5: User Story 3 - Preço alinhado na fileira (Priority: P1)

**Goal**: O fio acima do preço alinha na fileira sem cortar título.

**Independent Test**: `tests/e2e/livro-fileira.spec.ts` com o título longo de CQ-0004.

- [ ] T011 [US3] Criar `tests/e2e/livro-fileira.spec.ts`. Em `/` a 1440 px, os `.grade-livros .fio-card` da primeira fileira têm `top` com diferença máxima de 1 px, e o texto "Um título comprido de propósito para alinhar a fileira (exemplo)" está visível por inteiro. Repetir a 768 px para os dois primeiros cartões (número DESC: o longo e "Quixote"). Em 390 px o cartão continua em linha (`flex-direction` row) e o título longo não some.
- [ ] T012 [US3] Em `src/styles/global.css`, só dentro de `@media (min-width: 768px)`, esticar `.livro-card` (`height: 100%`), tornar o miolo coluna flex com `flex: 1` e pôr `margin-top: auto` em `.livro-card .fio-card`. Não usar `line-clamp` nem altura fixa de título. Não alterar o bloco `@media (max-width: 767px)` da linha de livro.

---

## Phase 6: User Story 4 - Fio do hero no meio do vão (Priority: P2)

**Goal**: O fio vertical fica no centro do vão e o painel não o cobre.

**Independent Test**: `tests/e2e/hero-fio.spec.ts` em 1440 px; oculto em 768 e 390 px.

- [ ] T013 [US4] Criar `tests/e2e/hero-fio.spec.ts`. Em `/` a 1440 px, a distância do `.hero-fio-vertical` até `.hero-chamada` e até `.hero-painel` diferem no máximo 2 px, e o fio está visível. Em 768 e 390 px o fio não está visível. O `.causa` ainda contém "castração".
- [ ] T014 [US4] Em `src/styles/global.css`, no `@media (min-width: 1200px)` de `.hero-grade`, usar colunas `minmax(280px, 520px) 80px minmax(0, 1fr)` e `gap: 0`. Centrar `.hero-fio-vertical` (`justify-self: center`, 2 px, margem 0). `.hero-painel` com `overflow: hidden` e `min-width: 0` só nessa faixa, sem mudar a imagem 430×548 nem o padding de 24 px. Abaixo de 1200 px o fio continua sem ser desenhado.

---

## Phase 7: User Story 5 - Faixa do topo e navegação (Priority: P2)

**Goal**: Trio da faixa na mesma linha (quando há Instagram) e 56 px entre a marca e "A estante", sem quebrar o hambúrguer.

**Independent Test**: e2e do vão e do menu; teste unitário da regra da faixa. O trio com `@caoquixote.exemplo` é do exemplo longo (`npm run dev:local`), porque a suíte deixa o Instagram nulo.

- [ ] T015 [P] [US5] Criar `tests/e2e/cabecalho.spec.ts`. Em `/` a 1440 px, `getBoundingClientRect` de `.marca` e do link "A estante": a diferença entre a direita da marca e a esquerda do link fica entre 48 e 72 px. O link "Quero doar livros" continua à direita de "Contato". Em 390 px o botão `[aria-controls="menu-principal"]` existe, `aria-expanded` vai de false para true no clique, Esc volta a false, e o `header` fechado tem altura ≤ 140 px. Criar `tests/unit/faixa-nav.test.ts` lendo o CSS: dentro do media `min-width: 1024px`, `.faixa-topo-extra a` é `inline-flex` com `align-items: center`, e `#menu-principal` tem `margin-left: 44px`. Essa margem não pode valer fora desse media.
- [ ] T016 [US5] Aplicar em `src/styles/global.css` as regras da seção "Faixa e navegação" de `contracts/visual.md`. Não mudar `src/components/Cabecalho.astro` se o CSS bastar. Não mostrar os cinco links em linha abaixo de 1024 px.

---

## Phase 8: User Story 6 - Animais para adoção (Priority: P1)

**Goal**: Quarto cartão, etiqueta, formulário e conta só de publicados.

**Independent Test**: `tests/e2e/adocao.spec.ts` mais a home sem a frase antiga. `tests/e2e/transparencia.spec.ts` continua exigindo "Castração".

- [ ] T017 [P] [US6] Criar `tests/unit/impacto-adocao.test.ts`. `SQL_ANIMAIS_ADOCAO` contém `publicado = 1` e `disponivel_para_adocao = 1`. O módulo `src/lib/impacto.ts` não exporta `SQL_CASTRACOES` nem o nome `castracoesPagas`.
- [ ] T018 [P] [US6] Em `src/components/CaoCard.astro`, aceitar a marca e, só quando for 1, renderizar `<span class="tag tag-adocao">Disponível para adoção</span>` fora do `<a>` do nome. Em `src/styles/global.css`, `.tag-adocao` com fundo `var(--pessego)` e texto `var(--marinho)`.
- [ ] T019 [US6] Em `src/pages/index.astro`, o quarto `.stat-card` mostra `indicadores.animaisParaAdocao`, rótulo "animais para adoção" e legenda "disponíveis". Passar a marca a cada `CaoCard`. Não há texto "castrações pagas".
- [ ] T020 [US6] Em `src/pages/caes/index.astro` e `src/pages/caes/[slug].astro`, ler a coluna e mostrar a mesma etiqueta. Na ficha, a etiqueta fica fora do `h1` (o `h1` continua só o nome). Cão com `publicado = 0` continua 404.
- [ ] T021 [US6] Em `src/pages/admin/caes/novo.astro` e `src/pages/admin/caes/[id].astro`, checkbox `name="disponivel_para_adocao"` value `1`, rótulo "Disponível para adoção", ao lado de Publicado, desmarcado na criação e `checked` na edição quando o valor é 1. Gravar com `=== "1" ? 1 : 0`. Em `src/pages/admin/caes/index.astro`, coluna "Adoção" com "Sim" ou "Não".
- [ ] T022 [US6] Criar `tests/e2e/adocao.spec.ts`. Home contém "animais para adoção" e não contém "castrações pagas". `/caes` mostra a etiqueta em Rex e não mostra "Oculto (exemplo)". A ficha de Rex tem a etiqueta e o `h1` ainda contém "Rex". `/admin/caes/novo` (depois de `goto /admin` como em `tests/e2e/admin-livros.spec.ts`) tem a caixa desmarcada; criar "Cão Sem Marca (exemplo)" sem marcá-la e confirmar ausência da etiqueta em `/caes`; editar, marcar, gravar e ver a etiqueta; a lista `/admin/caes` mostra "Não" antes e "Sim" depois na coluna Adoção; desmarcar e ver a etiqueta sumir. Não imprimir `.dev.vars`.
- [ ] T023 [US6] Em `tests/e2e/home-contato.spec.ts`, trocar a asserção "castrações pagas" por "animais para adoção". Manter as asserções de "alimentação", "castração", "medicação" e "cuidados" no `.causa`, os quatro "Ainda não informado" e a ausência de "412" e "3.480". Não editar `tests/e2e/transparencia.spec.ts` (ele continua exigindo "Castração").

---

## Phase 9: Polish & Cross-Cutting Concerns

- [ ] T024 Varrer `src/` e `tests/` e zerar as ocorrências de `castrações pagas` e `castracoesPagas`. A palavra "Castração" e "castração" nos textos de destino do dinheiro podem permanecer. Confirmar que `.github/workflows/` e `wrangler.jsonc` não estão no diff.
- [ ] T025 Rodar, na raiz, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` e `npm run test:e2e`. Se `test:e2e` falhar com `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321`, liberar a porta e rodar de novo. Não baixar limiar de Lighthouse nem desligar axe.
- [ ] T026 Não reverter as emendas já commitadas em `specs/001-site-v1/` e `specs/002-fidelidade-figma/`. Não reabrir ícones `data:` nem o visto do PIX.

---

## Dependencies & Execution Order

- T001 pode ir primeiro e sozinho.
- T002 → T003 → T004 → T005 antes de US6.
- US1 (T006–T008), US2 (T009–T010), US3 (T011–T012), US4 (T013–T014) e US5 (T015–T016) editam `src/styles/global.css` em regiões diferentes. Um implementador só: seguir a ordem das fases para não misturar o arquivo. Não marcar essas edições de CSS como paralelas.
- T006 e T007 são paralelos entre si. T015 não depende de T008. T017 é paralelo a T018 depois de T004. T019 depende de T004 e T018. T020 depende de T018. T022 depende de T019, T020 e T021.
- T023 pode ir junto de T022. T024–T026 fecham.

## Parallel Example: User Story 1

```text
T006 tests/unit/botoes-contraste.test.ts
T007 tests/e2e/botoes-contraste.spec.ts
depois T008 src/styles/global.css
```

## Implementation Strategy

MVP visual: T001 + US1 (o texto ilegível). Em seguida US2, US3, US4, US5. US6 depois da fundação, porque mistura banco e home.

Commits sugeridos, pequenos, só na branch `004-ajustes-visuais-adocao`:

1. `docs(design): registra emenda visual pedida em 21/11` (T001)
2. `feat(caes): guarda marca de adoção e troca o indicador` (T002–T005)
3. `fix(visual): mantém o texto dos botões legível` (T006–T008)
4. `fix(visual): iguala as caixas de doação de livros` (T009–T010)
5. `fix(visual): alinha o preço na fileira de livros` (T011–T012)
6. `fix(visual): centra o fio do hero` (T013–T014)
7. `fix(visual): alinha a faixa e afasta a navegação` (T015–T016)
8. `feat(adocao): mostra a etiqueta e o quarto indicador` (T017–T023)
9. `test: fecha a suíte sem castrações pagas` (T024–T025)

Não fazer push, PR, merge nem commit na `main`.
