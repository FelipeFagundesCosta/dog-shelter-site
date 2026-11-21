# Tasks: Categoria de gasto Gastos médicos

**Input**: Design documents from `/specs/005-gastos-medicos/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/categoria.md, quickstart.md

**Tests**: Pedidos pela spec (FR-010) e pela constituição. Cada teste novo cobre um comportamento; nenhum teste antigo é apagado.

**Organization**: Uma fase por história. A troca do rótulo em `src/lib/text.ts` bloqueia as histórias porque home, `/doar`, `/transparencia` e o seletor leem o mesmo mapa.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

**Purpose**: Travar o que esta feature não pode mexer.

- [x] T001 Confirmar a branch `005-gastos-medicos` a partir de `d856039`. Não editar `package.json`, `package-lock.json`, `.github/workflows/`, `wrangler.jsonc`, `playwright.config.ts` nem `migrations/`. Não criar `migrations/0004_*.sql`. Não adicionar dependência.

---

## Phase 2: Foundational

**Purpose**: O rótulo único que todas as histórias leem.

**⚠️ CRITICAL**: Sem T002 o seletor e as barras continuam dizendo "Castração".

- [x] T002 Em `src/lib/text.ts`, trocar só o valor `castracao` de `CATEGORIA_LABEL` para `"Gastos médicos"`. Manter a chave `castracao`. Não acrescentar `gastos_medicos`. Não alterar os outros quatro rótulos.

**Checkpoint**: O mapa exportado já diz "Gastos médicos". Páginas que importam o mapa ainda não precisam de edição.

---

## Phase 3: User Story 1 - Ler Gastos médicos na prestação de contas (Priority: P1) 🎯 MVP

**Goal**: Barras da home, de `/doar` e de `/transparencia` mostram "Gastos médicos" com cruz médica, e a linha da suíte deixa de se chamar "Castração (exemplo)".

**Independent Test**: `npm run test` passa o teste do mapa. `tests/e2e/transparencia.spec.ts` vê "Gastos médicos" em `/transparencia`, `/` e `/doar`, e não vê "Castração" na transparência. Junho de 2025 continua casando `/800/`.

- [x] T003 [P] [US1] Criar `tests/unit/categoria-gastos-medicos.test.ts` conforme `specs/005-gastos-medicos/contracts/categoria.md`: mapa, chaves, ausência de "Castração" e de `gastos_medicos`, `castracao: "cross"` em `src/components/BarrasMes.astro`, e o prefixo `M4 9a2 2 0 0 0-2 2v2` em `src/components/Icone.astro`.
- [x] T004 [P] [US1] Em `tests/e2e/transparencia.spec.ts`, trocar o texto exato "Castração" por "Gastos médicos", exigir que `main` não contenha "Castração", e exigir "Gastos médicos" também em `/` e em `/doar`. Manter "Alimentação", "lançados manualmente", `/800/` e `/junho de 2025/i`.
- [x] T005 [P] [US1] Em `src/components/Icone.astro`, acrescentar a chave `cross` com o path `d` de `specs/005-gastos-medicos/contracts/categoria.md` (Lucide `cross` 0.544.0). Usar o mesmo invólucro de traço dos outros ícones. Sem `data:` e sem `style=`. Não remover `scissors`.
- [x] T006 [US1] Em `src/components/BarrasMes.astro`, apontar `castracao` para `"cross"` e incluir `"cross"` na união de nomes. Não mudar `ordem`, `tamanho={22}`, as cores nem o `rect` da barra. Depende de T005.
- [x] T007 [P] [US1] Em `scripts/seed-e2e.sql`, trocar só a descrição da linha `t2` de `Castração (exemplo)` para `Gastos médicos (exemplo)`. Manter `'castracao'` e `30000`. Não editar `scripts/seed-exemplo.sql`.

**Checkpoint**: A visitante vê "Gastos médicos" nas três superfícies e a cruz no lugar da tesoura. Valores de junho e novembro não mudam.

---

## Phase 4: User Story 2 - Lançar na mesma categoria pelo painel (Priority: P1)

**Goal**: O seletor mostra "Gastos médicos", envia `castracao`, e um lançamento novo cai na mesma barra dos antigos.

**Independent Test**: `tests/e2e/admin-categoria.spec.ts` vê a option, grava abril de 2025 com R$ 10,00 e encontra a descrição na transparência sob "Gastos médicos", com junho ainda em R$ 800,00.

- [x] T008 [US2] Criar `tests/e2e/admin-categoria.spec.ts` como em `specs/005-gastos-medicos/contracts/categoria.md`. Entrar com `page.goto("/admin")` e `.admin-corpo`, no padrão de `tests/e2e/adocao.spec.ts`. Não ler nem imprimir `.dev.vars`. O lançamento novo é abril de 2025, descrição `Consulta extra (exemplo)`, valor `10`, `select#categoria` com valor `castracao`. Não apagar linhas e não usar junho, para não mudar o total de R$ 800,00. Depende de T002 e T007.

**Checkpoint**: Não editar `src/pages/admin/transparencia/index.astro`. O seletor já lê `CATEGORIA_LABEL`.

---

## Phase 5: User Story 3 - Deixar quieto o que não é o nome da categoria (Priority: P2)

**Goal**: Hero, rodapé, história da Mel e o indicador de adoção permanecem. A design-spec registra a emenda.

**Independent Test**: `tests/e2e/hero-fio.spec.ts` e `tests/e2e/home-contato.spec.ts` continuam exigindo "castração" no `.causa`. `rg` só acha "Castração" com C maiúsculo no custeio da Mel. A design-spec descreve "Gastos médicos" e a cruz.

- [x] T009 [P] [US3] Emendar `design/design-spec.md` com o texto exato de `specs/005-gastos-medicos/contracts/categoria.md`, inclusive a troca da frase que ainda diz que a categoria Castração permanece. Não editar PNG, `design/figma-fonte/` nem `design/frontend.json`.
- [x] T010 [US3] Não editar `src/pages/index.astro`, `src/components/Rodape.astro`, `tests/e2e/hero-fio.spec.ts`, `tests/e2e/home-contato.spec.ts` nem `tests/e2e/adocao.spec.ts`. Rodar `rg -n "Castração" src tests scripts` e deixar só `Castração e vacinas (exemplo)` em `scripts/seed-exemplo.sql`. Se aparecer outro acerto, corrigir só o que for nome de categoria.

**Checkpoint**: "castrações pagas" continua ausente. O quarto cartão continua "animais para adoção".

---

## Phase 6: Polish

**Purpose**: Portões e nada além deles.

- [x] T011 Rodar `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` e `npm run test:e2e` com `CI=1`, como em `specs/005-gastos-medicos/quickstart.md`. Se `test:e2e` falhar com `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321`, liberar a porta e repetir só esse comando. Não editar workflow, Wrangler nem `package.json` por causa dessa recusa. Lighthouse de `/`, `/catalogo` e `/contato` permanece ≥ 0,90 nas quatro notas.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: começa imediatamente.
- **Foundational (Phase 2)**: depende de T001. Bloqueia as histórias que leem o rótulo.
- **User Story 1 (Phase 3)**: depende de T002. T006 depende de T005. T003, T004, T005 e T007 podem andar juntos.
- **User Story 2 (Phase 4)**: depende de T002 e de T007.
- **User Story 3 (Phase 5)**: T009 não depende de código. T010 depende de T002, T004 e T007, senão o `rg` ainda acha o nome antigo.
- **Polish (Phase 6)**: depende de T003–T010.

### User Story Dependencies

- **User Story 1 (P1)**: MVP. Não depende da US2 nem da US3.
- **User Story 2 (P1)**: o seletor fica certo com T002; o teste da lista precisa da descrição nova (T007).
- **User Story 3 (P2)**: a emenda visual pode ser escrita em paralelo. A varredura fecha por último.

### Parallel Opportunities

- T003, T004, T005 e T007 em paralelo depois de T002.
- T009 em paralelo com a US1.
- T008 depois de T007, em arquivo novo, sem disputar `transparencia.spec.ts` com T004.

### Parallel Example: User Story 1

```bash
# Depois de T002, arquivos diferentes:
# T003 tests/unit/categoria-gastos-medicos.test.ts
# T004 tests/e2e/transparencia.spec.ts
# T005 src/components/Icone.astro
# T007 scripts/seed-e2e.sql
# Em seguida T006 src/components/BarrasMes.astro
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. T001 e T002.
2. T003, T004, T005, T007 e então T006.
3. Parar e ver "Gastos médicos" na transparência da suíte, com junho ainda em R$ 800,00.

### Incremental Delivery

1. US1 entrega o nome público e a cruz.
2. US2 prova que o painel grava no mesmo código.
3. US3 registra a emenda visual e confirma que a narrativa não foi reescrita.
4. T011 fecha os portões.

### Commit sugerido

Um commit de código por grupo, Conventional Commits, só na branch `005-gastos-medicos`:

1. `test(transparencia): exige o rótulo Gastos médicos` — T003 e T004, se ainda vermelhos, juntos do commit seguinte.
2. `feat(transparencia): renomeia a categoria visível para Gastos médicos` — T002, T005, T006, T007.
3. `test(admin): lança Gastos médicos no mesmo código` — T008.
4. `docs(design): emenda o rótulo da barra para Gastos médicos` — T009.

Não commitar na `main`. Não usar `--no-verify`. Não fazer push.

---

## Notes

- Não reabrir autenticação, etiqueta de adoção, indicador "castrações pagas" nem as oito correções visuais da feature 004.
- Não reverter as emendas que o analista já escreveu em `specs/001-site-v1/`, `specs/002-fidelidade-figma/` e `specs/004-ajustes-visuais-adocao/`.
- Formatação: Prettier já entra em `npm run lint`. Sem `style=` novo.
