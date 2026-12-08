# Tasks: Cabeçalho Opção I

**Input**: Design documents from `/specs/012-menu-opcao-i/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/cabecalho.md, quickstart.md

**Tests**: Incluídos. A constituição e a spec pedem unitário e e2e para a mudança de comportamento.

**Organization**: Tasks grouped by user story. A markup de `Cabecalho.astro` nasce na US1; CSS e script crescem nas histórias seguintes. Não reescrever o componente do zero em cada fase.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)

## Path Conventions

- Projeto único Astro: `src/`, `tests/` na raiz do repositório

## Phase 1: Setup

**Purpose**: Ícones novos sem mexer nos que o hero já usa

- [X] T001 Acrescentar `livro-aberto` e `chevron` em `src/components/Icone.astro` com os paths de `contracts/cabecalho.md` §2. Não alterar as chaves `book`, `heart` nem `insta`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Funções puras que as histórias e os testes compartilham

**⚠️ CRITICAL**: Nenhuma história começa antes destas duas funções existirem

- [X] T002 Criar `src/scripts/cabecalho-estado.ts` com `LIMIAR_COMPACTA` 80, `LIMIAR_EXPANDE` 24 e `proximoCompacto`, como em `contracts/cabecalho.md` §4
- [X] T003 [P] Criar `src/lib/instagram-rotulo.ts` com `rotuloInstagram`, como em `contracts/cabecalho.md` §3
- [X] T004 Criar `tests/unit/cabecalho-estado.test.ts` cobrindo scroll 0, 79, 80, 25 com compacto já ligado, e 24 com compacto ligado (`data-model.md`). Depende de T002
- [X] T005 Criar `tests/unit/instagram-rotulo.test.ts` com os quatro exemplos de `contracts/cabecalho.md` §7. Depende de T003

**Checkpoint**: `npm test` passa nesses dois arquivos. T004 depende de T002. T005 depende de T003. T002 e T003 podem andar juntos.

---

## Phase 3: User Story 1 - Menu novo (Priority: P1) 🎯 MVP

**Goal**: Cinco links na ordem certa, sem «Como doar», «A estante» em destaque, página atual anunciada

**Independent Test**: Em 1440 e em 390 (menu aberto), a lista é A estante, Cães ajudados, Adoção, Transparência, Contato. `/doar-livros` responde 200. `/caes` marca Cães ajudados. `/catalogo` marca A estante sem fundo pêssego.

- [X] T006 [US1] Reescrever o markup de `src/components/Cabecalho.astro` conforme `contracts/cabecalho.md` §1, usando `rotuloInstagram` e o `href` que já existe. Manter `#botao-menu`, `#menu-principal` e a lógica `ativo`. Importar `menu.ts`. Criar `src/scripts/cabecalho.ts` só com `document.documentElement.classList.add("js")` para o import não quebrar; T011 substitui esse arquivo pelo comportamento completo
- [X] T007 [US1] Em `src/styles/global.css`, estilizar `.nav-estante` e o `aria-current` dos outros links como em `contracts/cabecalho.md` §6 «Links». A regra de `.nav-estante` vem depois da de `aria-current`. Não editar regras de `.carrossel-seta`
- [X] T008 [US1] Criar `tests/e2e/cabecalho-opcao-i.spec.ts` com os casos 1 (ordem e ausência de «Como doar» no header, presença no `main` da home), 3 (`aria-current` em `/catalogo` e `/caes`) e 10 (status 200 de `/doar-livros`) de `contracts/cabecalho.md` §7. Viewport antes do `goto`

**Checkpoint**: US1 demonstrável. O visual de topo ainda pode estar incompleto.

---

## Phase 4: User Story 2 - Estado de topo (Priority: P1)

**Goal**: Faixa, dois botões e alturas 146 px / 130 px

**Independent Test**: Scroll 0 em 1440 e em 1024 mede a altura, os botões e a grade. Sem Instagram no seed e2e.

- [X] T009 [US2] Em `src/styles/global.css`, faixa, `.faixa-acoes`, `.btn-faixa-pix`, `.btn-faixa-livros`, grade `.barra-nav` e medidas da marca no topo, como em `contracts/cabecalho.md` §6. Recuo 32 px de 1024 a 1439 e 64 px a partir de 1440. Não mudar `.miolo`. Acrescentar `.faixa-topo :focus-visible { outline-color: var(--pessego); }` sem alterar o bloco do carrossel
- [X] T010 [US2] Estender `tests/e2e/cabecalho-opcao-i.spec.ts` com as alturas 144–148 (1440) e 128–132 (1024), cores e altura 36 px dos dois botões, `#botao-doar` oculto, zero links de Instagram no header, e `overflow-x` computado `visible` em `html` e `body`

**Checkpoint**: Topo confere com o mockup, com o desvio de contraste da spec.

---

## Phase 5: User Story 3 - Barra ao rolar (Priority: P1)

**Goal**: Barra fixa, dropdown, sem CLS, menos movimento, fallback sem JS

**Independent Test**: Rolar 120 px em 1440 e 1024. `y` entre 0 e 1. Alturas 56 ± 3 e 52 ± 3. Dropdown abre e fecha por teclado. Conteúdo não pula mais que 1 px. `transition-duration` 0 com menos movimento. Sem JS, os dois links da faixa aparecem.

- [X] T011 [US3] Implementar `src/scripts/cabecalho.ts` como em `contracts/cabecalho.md` §5, usando `proximoCompacto`. Não ler layout no handler de scroll. Importar esse módulo em `src/components/Cabecalho.astro` depois de `menu.ts`
- [X] T012 [US3] Em `src/styles/global.css`, espaçador, `position` com e sem `js`, alturas 52/56, sombra, transição de 200 ms, bloco novo de `prefers-reduced-motion`, `scroll-padding-top` 52 px / 56 px no lugar de `15rem`, e o painel `#painel-doar`. Esconder `#botao-doar` fora de `html.js .site-cabecalho.compacto` a partir de 1024 px. Não pôr `overflow-x` em `html` nem `body`
- [X] T013 [US3] Estender `tests/e2e/cabecalho-opcao-i.spec.ts` com os casos 4, 5, 6, 7 e 8 de `contracts/cabecalho.md` §7 (compacto, histerese, dropdown, CLS, reduced motion, JavaScript desligado)

**Checkpoint**: Desktop topo e rolado completos.

---

## Phase 6: User Story 4 - Celular (Priority: P2)

**Goal**: Hambúrguer como hoje, lista nova, sem estouro e sem grude

**Independent Test**: Em 390, abrir e fechar com clique e Esc. Sem «Como doar». Pix e Quero doar livros no painel. Depois de rolar 500 px, o `y` do header é negativo. Sem rolagem horizontal.

- [X] T014 [US4] Em `src/styles/global.css`, abaixo de 1024 px: faixa só com o texto curto, `.faixa-acoes` escondido, `.nav-livros-mobile` com fonte 19 px, padding 15 px 26 px, branco sobre `--laranja`, largura total. Não esconder `.nav-pix-mobile`. Ignorar `.compacto` nessa largura (header estático). Manter `public/menu-sem-js.css` apontando para `#menu-principal`. Não mudar a lógica do hambúrguer em `src/scripts/menu.ts`
- [X] T015 [US4] Estender `tests/e2e/cabecalho-opcao-i.spec.ts` com o caso 9 (390, Esc, y negativo, sem rolagem horizontal também em 1024 e 1440) e conservar o teste de 390 já existente em `tests/e2e/cabecalho.spec.ts` (altura ≤ 140)

**Checkpoint**: Celular utilizável. As quatro histórias fechadas.

---

## Phase 7: Polish & Cross-Cutting

**Purpose**: Testes antigos, emenda do design, portões

- [X] T016 [P] Atualizar `tests/e2e/cq016-publico.spec.ts`: manter `0 ≤ y ≤ 1`, trocar a altura e o Pix do menu pelo contrato §7. Não editar bordas, megafone, folga do kicker nem os testes de rolagem horizontal
- [X] T017 [P] Atualizar `tests/e2e/cabecalho.spec.ts`: substituir o vão 48–72 px pelo centro de `#menu-principal` a no máximo 24 px do centro da viewport em 1440 no topo, e «Quero doar livros» acima de Contato
- [X] T018 [P] Em `tests/e2e/design-fidelity.spec.ts`, no teste «home fidelidade 1440», trocar o padding esperado de «Quero doar livros» de `15px 26px` para `6px 16px`. Manter cor, fundo e fonte 19 px. Não alterar «home CTA menu mobile 390» nem «home 1440 hero e PIX»
- [X] T019 [P] Reescrever `tests/unit/faixa-nav.test.ts` para exigir `grid-template-columns: 1fr auto 1fr` em `.barra-nav` e para falhar se `#menu-principal` ainda tiver `margin-left: 44px`
- [X] T020 [P] Em `tests/unit/botoes-contraste.test.ts`, manter a checagem de `#menu-principal a.nav-cta:any-link` com `--branco` e acrescentar `.btn-faixa-livros` e `#botao-doar` com texto branco também no hover
- [X] T021 Acrescentar a emenda «2026-12-08 — cabeçalho Opção I» em `design/design-spec.md`, como em `contracts/cabecalho.md` §8. Não editar PNG, `figma-fonte/`, `design/frontend.json` nem `README.md`
- [X] T022 Rodar `npm test`, `npm run lint`, `npm run typecheck` e `npm run build` em `/home/felipe/Documents/WebDev/dog-shelter-site`. Corrigir o que falhar sem apagar teste
- [X] T023 Rodar `npx playwright test tests/e2e/cabecalho-opcao-i.spec.ts tests/e2e/cabecalho.spec.ts tests/e2e/cq016-publico.spec.ts tests/e2e/design-fidelity.spec.ts` e, em seguida, `bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh /home/felipe/Documents/WebDev/dog-shelter-site /tmp/gates-cq017`. Se o HEAD mudar depois, rodar o gate de novo

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (T001) antes da US1 (o markup usa os ícones)
- Foundational (T002–T005) antes da US1 (o markup importa o rótulo; o script da US3 importa a histerese)
- US1 (T006–T008) antes de US2, US3 e US4, porque o markup é um só
- US2 (T009–T010) antes de US3 (o compacto sobrescreve o topo)
- US3 (T011–T013) antes de US4 só no mesmo `global.css`; a lógica é independente, mas o arquivo não admite edição paralela
- Polish depois das quatro histórias

### User Story Dependencies

- **US1**: depende de T001, T003
- **US2**: depende de US1
- **US3**: depende de US1, US2 e T002
- **US4**: depende de US1. Não depende do dropdown

### Parallel Opportunities

- T002 e T003 em paralelo; T004 depois de T002; T005 depois de T003
- T016, T017, T018, T019 e T020 em paralelo, depois de T015
- Não paralelizar edições de `src/styles/global.css` nem de `tests/e2e/cabecalho-opcao-i.spec.ts`

### Parallel Example: Polish

```text
T016 tests/e2e/cq016-publico.spec.ts
T017 tests/e2e/cabecalho.spec.ts
T018 tests/e2e/design-fidelity.spec.ts
T019 tests/unit/faixa-nav.test.ts
T020 tests/unit/botoes-contraste.test.ts
```

## Implementation Strategy

### MVP First (User Story 1)

1. T001–T005
2. T006–T008
3. Parar e ver a lista nova no celular e no desktop

### Incremental Delivery

1. US1: navegação certa
2. US2: topo igual ao mockup
3. US3: encolhe, dropdown, sem pulo
4. US4: celular sem estouro
5. Polish: testes antigos, emenda, gates

### Notes

- Não editar `src/scripts/menu.ts` (hambúrguer), `src/scripts/carrossel.ts`, `src/layouts/Admin.astro`, `.github/workflows`, wrangler, `scripts/seed-e2e.sql`
- Commits pequenos em português, Conventional Commits, branch `012-menu-opcao-i`, sem push
- Lições de carrossel (CQ-013, CQ-014): não encostar no contorno das setas; não encadear resize e clique no mesmo instante nos testes novos
- Lições de gate (CQ-013): o último gate tem de ser do SHA do HEAD
