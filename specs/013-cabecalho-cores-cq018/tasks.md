# Tasks: Cores do cabeçalho e coração do dropdown

**Input**: Design documents from `/specs/013-cabecalho-cores-cq018/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/cabecalho-cores.md, quickstart.md

**Tests**: Os testes de aceitação já foram escritos pelo analista e estão protegidos. Não os crie de novo e não os edite. A implementação só termina quando eles passam.

**Organization**: Uma fase por história. As três histórias editam no máximo dois arquivos de produção (`global.css` e `Cabecalho.astro`); faça o CSS na ordem US1 → US2 para não misturar blocos.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode correr em paralelo (arquivo diferente, sem dependência)
- **[Story]**: História da spec (US1, US2, US3)

## Phase 1: Setup

**Purpose**: Confirmar a base e o alvo vermelho, sem instalar nada.

- [X] T001 Confirmar a branch `013-cabecalho-cores-cq018` e ler `specs/013-cabecalho-cores-cq018/contracts/cabecalho-cores.md`. Não alterar `package.json`, lockfile, `.github/workflows/`, `.gates` nem `:root` em `src/styles/global.css`

---

## Phase 2: Foundational

**Purpose**: Os testes de aceitação existem e falham pelo motivo certo. Nada de produção começa antes disso.

- [X] T002 Rodar `npx vitest run tests/unit/cabecalho-cores-cq018.test.ts` a partir da raiz do repo e confirmar falha: `.marca-nome` sem `color: var(--marinho)`, sem `.marca .marca-texto` com fundo transparente, sem os grupos `:any-link`, e `#painel-doar` ainda com `nome="heart"` no link `/doar-livros`. Não editar `tests/unit/cabecalho-cores-cq018.test.ts` nem `tests/e2e/cabecalho-cores-cq018.spec.ts`

**Checkpoint**: Suíte unitária nova vermelha. Código de produção ainda intocado.

---

## Phase 3: User Story 1 - Nome da marca em marinho (Priority: P1) 🎯 MVP

**Goal**: «Cão Quixote» permanece `#0F2A48` com o link já visitado, no hover e no foco. «Sebo solidário» permanece `#A13C0D`.

**Independent Test**: `npx vitest run tests/unit/cabecalho-cores-cq018.test.ts` deixa de falhar nos expects de `.marca-nome` e `a.marca:any-link`. No browser, com a home já aberta, o título não fica `#284C7A`.

### Implementation for User Story 1

- [X] T003 [US1] Em `src/styles/global.css`, acrescentar `.marca .marca-texto` como em `contracts/cabecalho-cores.md` (fundo transparente, padding 0, peso 400, cor `--marinho`) e, no bloco base `.marca-nome`, `color: var(--marinho);`. Não editar o primeiro bloco `.marca-texto` (destaque pêssego do hero e do megafone) nem a cor de `.marca-sub`
- [X] T004 [US1] Em `src/styles/global.css`, imediatamente depois do bloco `.marca`, colar o grupo `a.marca:any-link`, `a.marca:any-link:hover`, `a.marca:any-link:focus`, `a.marca:any-link:focus-visible`, `a.marca:any-link:active` com `color: var(--marinho);`, como em `specs/013-cabecalho-cores-cq018/contracts/cabecalho-cores.md`

**Checkpoint**: Título marinho em qualquer estado de link. Subtítulo intacto.

---

## Phase 4: User Story 2 - Textos da faixa azul (Priority: P2)

**Goal**: «Quero doar livros» permanece branco e «Doe via PIX» permanece pêssego com visita, hover e foco. Fundo, borda e rótulos não mudam.

**Independent Test**: O mesmo Vitest passa os expects de `a.btn-faixa-livros:any-link` (branco) e `a.btn-faixa-pix:any-link` (pêssego, sem `--branco`). `tests/e2e/cabecalho-opcao-i.spec.ts` continua esperando PIX `rgb(248, 206, 153)`.

### Implementation for User Story 2

- [X] T005 [US2] Em `src/styles/global.css`, dentro de `@media (min-width: 1024px)`, depois de `.btn-faixa-livros:hover`, acrescentar os dois grupos `:any-link` de `contracts/cabecalho-cores.md` (`a.btn-faixa-livros` com `--branco`, `a.btn-faixa-pix` com `--pessego`). Não alterar borda, fundo nem `font-size` dos blocos `.btn-faixa-pix` e `.btn-faixa-livros` já existentes. Não editar `tests/e2e/cabecalho-opcao-i.spec.ts`

**Checkpoint**: Faixa com livros branco e PIX pêssego, inclusive depois de visitar `/doar-livros` e `/doar`.

---

## Phase 5: User Story 3 - Coração só no botão Doar (Priority: P3)

**Goal**: O item «Doar livros» do painel não tem coração. O botão «Doar», a faixa e o menu mobile continuam com o deles.

**Independent Test**: Vitest não acha `nome="heart"` entre `id="painel-doar"` e o `</div>` desse painel, e ainda acha coração e chevron em `#botao-doar`. Playwright: `#painel-doar a[href="/doar-livros"] svg.icone` conta 0 e `#botao-doar svg.icone` conta 2.

### Implementation for User Story 3

- [X] T006 [P] [US3] Em `src/components/Cabecalho.astro`, apagar só a linha `<Icone nome="heart" tamanho={16} cor="var(--laranja)" />` dentro de `#painel-doar`. Conservar os `nome="heart"` de `.btn-faixa-livros`, `.nav-livros-mobile` e `#botao-doar`, e o `nome="chevron"`. Não editar `src/scripts/menu.ts` nem `src/scripts/cabecalho.ts`

**Checkpoint**: Painel sem coração no segundo item. Gatilho «Doar» igual.

---

## Phase 6: Polish

**Purpose**: Emenda de design e portões.

- [X] T007 [P] Acrescentar no fim de `design/design-spec.md` a emenda «cores do lockup e da faixa (CQ-018)» copiada de `specs/013-cabecalho-cores-cq018/contracts/cabecalho-cores.md`. Não editar arquivos em `design/referencias/`, `design/figma-fonte/` nem `design/frontend.json`
- [X] T008 Rodar, nesta ordem, `npx vitest run tests/unit/cabecalho-cores-cq018.test.ts`, `npx playwright test tests/e2e/cabecalho-cores-cq018.spec.ts`, `npm run lint`, `npm run typecheck`, `npm run test` e `npm run build`. Se algum protegido falhar, corrigir CSS ou markup, nunca o teste. No navegador, home já visitada, 1440 e 1024: nome marinho, livros branco, PIX pêssego, painel sem coração. Em 390 px a faixa segue sem botões e o menu mobile segue com coração

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1) → Foundational (Phase 2) → US1 (Phase 3) → US2 (Phase 4). US3 (Phase 5) mexe em outro arquivo e pode seguir em paralelo com US1/US2 depois da Phase 2. Polish espera as três histórias.

### User Story Dependencies

- **US1 (P1)**: só depende da Phase 2.
- **US2 (P2)**: independente na regra, mas o CSS fica mais seguro depois de US1 para não colar o bloco no lugar errado.
- **US3 (P3)**: independente. Arquivo `Cabecalho.astro`.

### Parallel Opportunities

- T006 pode correr junto com T003–T005 (arquivos diferentes).
- T007 pode correr junto com T006, depois que o texto da emenda não vai mais mudar.

### Parallel Example: User Story 3

```bash
# Enquanto o CSS das histórias 1 e 2 é editado:
# T006 em src/components/Cabecalho.astro
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 e Phase 2.
2. T003 e T004.
3. Parar e olhar o título na home já visitada.

### Incremental Delivery

1. US1 entrega o nome marinho.
2. US2 entrega a faixa.
3. US3 tira o coração do painel.
4. T007 grava a emenda. T008 fecha os portões.

### Commits sugeridos

- `style(ui): trava o nome da marca em marinho no link visitado` (T003–T004)
- `style(ui): mantém branco e pêssego nos botões da faixa` (T005)
- `fix(ui): tira o coração do item Doar livros no dropdown` (T006)
- `docs(design): emenda as cores do cabeçalho` (T007)

Não usar `--no-verify`. Não commitar na `main`. Não dar push.

---

## Notes

- Testes protegidos: `tests/unit/cabecalho-cores-cq018.test.ts`, `tests/e2e/cabecalho-cores-cq018.spec.ts`.
- O Playwright já vê o título laranja (`rgb(184, 70, 15)`) e a tarja pêssego (`rgb(248, 206, 153)`). O Vitest prova os grupos `:any-link`, porque `getComputedStyle` não revela a cor de link visitado.
- Lição do projeto: se o HEAD avançar depois do último gate, rodar de novo o `gates.sh` do pipeline em vez de fechar com log antigo. Isso é do fechamento da tarefa, depois de T008.
