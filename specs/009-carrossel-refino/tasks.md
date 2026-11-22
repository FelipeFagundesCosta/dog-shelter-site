---
description: "Task list for refino do carrossel e alinhamento do destaque"
---

# Tasks: Refino do carrossel e alinhamento do destaque

**Input**: Design documents from `/specs/009-carrossel-refino/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Pedidos na spec (FR-016). Escrever o teste, vê-lo falhar, depois implementar. Não apagar arquivo de teste: reescrever o caso.

**Organization**: US1 (layout) antes de US2 (interação), porque as duas editam `src/scripts/carrossel.ts` e `src/styles/global.css`. US3 (grito) mexe noutra regra do mesmo CSS e pode seguir US1; neste checkout único, fazer na ordem das fases.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode correr em paralelo (outro arquivo, sem depender de tarefa incompleta)
- **[Story]**: [US1], [US2], [US3] nas fases de história. Setup, fundação e polimento não levam história.

## Phase 1: Setup

**Purpose**: Não instalar nada e não reabrir o que a CQ-011 já fechou.

- [ ] T001 Confirmar a branch `009-carrossel-refino` (base `9976da0`). Não editar `package.json`, `package-lock.json`, `.github/workflows/`, `wrangler.jsonc`, `scripts/seed-exemplo.sql`, `scripts/seed-e2e.sql`, `src/pages/index.astro` nem `src/lib/impacto.ts`. Não copiar PNG: não há quadro novo do Figma.

---

## Phase 2: Foundational (bloqueia as histórias)

**Purpose**: Conta de páginas e os dois intervalos, testáveis sem DOM.

**⚠️ CRITICAL**: Nenhuma história começa antes do fim desta fase.

- [ ] T002 Acrescentar em `tests/unit/carrossel.test.ts`, sem apagar os casos já verdes, os exemplos de `data-model.md`: `porPagina` (390 e 767 → 1, 768, 1024 e 1199 → 2, 1200 e 1440 → 3); `paginas` (0,3 → 0; 3,3 → 1; 4,3 → 2; 8,3 → 3; 8,2 → 4; 8,1 → 8); `indicePagina` (0,1000 → 0; 400,1000 → 0; 500,1000 → 1; 1000,1000 → 1; 1500,1000 → 2; clientWidth 0 → 0); `INTERVALO_DESTAQUE_MS === 6000`; `INTERVALO_FAIXA_MS === 5000`; `INTERVALO_MS === 5000`. `deveAutomatizar` continua com a mesma tabela de verdade.
- [ ] T003 Implementar `porPagina`, `paginas`, `indicePagina`, `INTERVALO_DESTAQUE_MS` e `INTERVALO_FAIXA_MS` em `src/lib/carrossel.ts` até `npm run test -- tests/unit/carrossel.test.ts` passar (depende de T002). Sem `any`. Sem DOM. Não mudar `ordenarCaesHome`, `trechoHistoria` nem `rotuloVerAdocao`.

**Checkpoint**: Unitários verdes. A home ainda mostra a barra e a fatia.

---

## Phase 3: User Story 1 - Cartaz alinhado e cartões inteiros (Priority: P1) 🎯 MVP

**Goal**: O cartaz e a fileira de cães encostam nas mesmas bordas. Fileiras e cartaz não mostram barra nem cartão cortado. Os três botões saem do HTML.

**Independent Test**: Em 390, 768, 1024 e 1440, a caixa de `.carrossel-destaque .destaque-adocao` e a união dos `.cao-card` inteiros diferem no máximo 1 px. Nenhum cartão sai do trilho. Não há botão Anterior, Próximo nem Pausar movimentação.

### Tests for User Story 1

- [ ] T004 [US1] Em `tests/e2e/carrossel-home.spec.ts`, acrescentar um teste que, em 1440, 768, 390 e 1024, mede o alinhamento e a ausência de fatia e de barra conforme `contracts/visual.md` (união dos `.cao-card` e dos `.livro-card` cuja caixa está dentro do trilho com tolerância de 1 px; `offsetHeight - clientHeight` de cada `.carrossel-trilho` ≤ 1). Na primeira página, a quantidade de cartões inteiros visíveis é 3 em 1440, 2 em 768 e em 1024, e 1 em 390, tanto em `.carrossel-caes` quanto em `.carrossel-estante`. Afirmar contagem 0 para os papéis Anterior, Próximo, Pausar movimentação e Continuar movimentação, e contagem 0 para `[data-carrossel-anterior]`, `[data-carrossel-proximo]` e `[data-carrossel-pausa]`. O teste falha até T005–T007.

### Implementation for User Story 1

- [ ] T005 [US1] Em `src/styles/global.css`, substituir as regras de `.carrossel-faixa .carrossel-item` (30% / 46% / 85%) pelo CSS de `contracts/carrossel.md`, inclusive `scrollbar-width: none`, `::-webkit-scrollbar` com altura 0, `.carrossel-folha`, `[data-cols]` e `.carrossel-agrupado`. Apagar o CSS que só estiliza `.carrossel-barra` e os botões anterior/próximo. Não alterar `.btn-prim`, `.btn-fantasma`, `.btn-marinho`, nem o `flex-direction: row` de `.carrossel-estante .livro-card` abaixo de 768 px. Não pôr margem horizontal em `.cao-card` nem em `.destaque-adocao`.
- [ ] T006 [US1] Em `src/components/Carrossel.astro`, apagar `.carrossel-barra` e os três botões. Gravar `data-intervalo` com `INTERVALO_DESTAQUE_MS` ou `INTERVALO_FAIXA_MS` importados de `src/lib/carrossel.ts`. Modo `pagina`: só emitir pontos "Mostrar {rótulo}" quando `rotulos.length >= 2`. Modo `faixa`: deixar `[data-carrossel-pontos]` vazio. O `aria-label` do grupo passa a "Páginas". Sem `style=` e sem `is:inline`.
- [ ] T007 [US1] Em `src/scripts/carrossel.ts`, implementar `agrupar()` de `contracts/carrossel.md` para o modo `faixa`: mover (não clonar) os `[data-carrossel-item]` para `.carrossel-folha`, `data-cols` igual ao número de filhos daquela folha, classe `carrossel-agrupado` no trilho, e reagrupar no `change` de `(min-width: 768px)` e `(min-width: 1200px)` sem duplicar listeners. O tamanho do grupo vem de `porPagina(window.innerWidth)`. Não usar `innerHTML` nem `element.style`. Os botões antigos já não existem: o script não pode exigir a presença deles (depende de T003, T005 e T006).

**Checkpoint**: O alinhamento, a ausência de barra e a ausência dos três botões passam em T004. O timer antigo ainda pode estar em 5 s; a US2 troca isso.

---

## Phase 4: User Story 2 - Pontos, pausa automática e relógio (Priority: P1)

**Goal**: Pontos por página, pausa no ponteiro e no foco, cartaz a 6 s, fileiras a 5 s, setas no trilho, menos movimento sem avanço sozinho.

**Independent Test**: `fastForward(5000)` avança a fileira e não troca o nome do cartaz. `fastForward(6000)` troca o cartaz. Hover e foco seguram a região. Em 1440 px a estante do seed de e2e tem "Página 1 de 2" e "Página 2 de 2".

### Tests for User Story 2

- [ ] T008 [US2] Reescrever em `tests/e2e/carrossel-home.spec.ts` os testes que ainda citam Anterior, Próximo, Pausar movimentação, Continuar movimentação ou `[data-carrossel-proximo]`: "fileira de cães em ordem e etiquetas" (tira a exigência dos botões; mantém ordem e etiqueta), "pausar segura a fileira de cães" (hover em `.carrossel-caes`, `fastForward(5000)`, `scrollLeft` igual; depois soltar o hover e o próximo `fastForward(5000)` anda), "pausa fora da região mantém Continuar visível" e "pausa por teclado mantém Continuar ao Tab fora" (passam a afirmar que o foco dentro da região segura o `fastForward(5000)` e que, com o foco fora, a fileira anda; não existe Continuar), "só c1 publicado esconde Próximo" (um `.cao-card`, zero pontos, zero `data-carrossel-proximo`), "estante com link e avanço" (`fastForward(5000)` aumenta `scrollLeft`; o nome do cartaz não muda nesse salto), "cartaz avança com relógio" (`fastForward(6000)` mostra Nina), "hover no cartaz segura o relógio" (`fastForward(6000)` não troca o nome), "reduced motion não troca o cartaz" (continua válido; o `fastForward` desse teste sobe para 6000), "avanço automático desliza" (a fileira continua amostrando frames intermediários numa janela de cerca de 5,5 s; o cartaz só começa a deslizar depois de 6 s, então a janela dele passa de 6,5 s; medir a distância da página pelo `offsetLeft` da `.carrossel-folha` ou por `clientWidth` do trilho, não pelo `offsetLeft` do segundo `[data-carrossel-item]`, porque dentro da folha o offsetParent deixa de ser o trilho), "fallback sem JavaScript" (overflow-x auto ou scroll, snap com `x`, `scrollbar-width` `none`, contagem 0 de `[data-carrossel-proximo]`, link Quero conhecer Rex visível, e nenhum `.cao-card` com `right` maior que o trilho em mais de 1 px). Acrescentar: clique em "Página 2 de 2" na estante em 1440 deixa `scrollLeft` a no máximo 2 px de `clientWidth`, e o único `.livro-card` dessa página tem `left` e `right` a no máximo 1 px das bordas do trilho; seta direita no trilho focado da fileira de cães avança uma página do mesmo modo; com um só adotável (UPDATE que deixe só `c1` com a marca e os outros publicados com marca 0) o cartaz existe e não há botão "Mostrar". O teste "aviso vazio com CI" de `tests/e2e/adocao-pagina.spec.ts` permanece: sem "Procura um lar" e sem "Quero conhecer" quando todas as marcas estão em 0. Tab continua saindo de `.carrossel-caes` em no máximo 20 passos.

### Implementation for User Story 2

- [ ] T009 [US2] Completar `src/scripts/carrossel.ts` conforme a seção Script de `contracts/carrossel.md`: intervalo lido de `data-intervalo`, pontos da faixa criados com `createElement` e nome "Página {n} de {total}", `aria-current`, `keydown` de ArrowLeft e ArrowRight com `preventDefault` só nessas teclas, pausa por `:hover`, `:focus-within` e ponteiro abaixado, `prefers-reduced-motion` sem timer e com `behavior: "auto"`, `scrollTo` de uma página, volta da última para a primeira com `behavior: "auto"`. Apagar qualquer ramo que escreva "Continuar movimentação" ou procure o botão de pausa. Não chamar `focus()` no passo automático. Três regiões, três intervalos (depende de T007 e T008).

**Checkpoint**: T008 passa. Segurar o cartaz não segura a estante.

---

## Phase 5: User Story 3 - Grito do megafone em 390 px (Priority: P2)

**Goal**: A frase marcada fica com pelo menos 24 px em 390 px, sem mudar 768 nem 1440.

**Independent Test**: `tests/e2e/design-fidelity.spec.ts` espera `24px` no grito em 390, `24px` e peso `400` em 768, `40px` em 1440.

### Tests for User Story 3

- [ ] T010 [P] [US3] Em `tests/e2e/design-fidelity.spec.ts`, no teste "grito megafone mobile 390", trocar a expectativa de `22px` para `24px`. Não alterar "grito megafone tablet 768" nem "grito megafone desktop 1440".

### Implementation for User Story 3

- [ ] T011 [US3] Em `src/styles/global.css`, na regra base `.megafone-box .marca-texto.grito`, trocar `font-size: 1.375rem` por `24px`. Manter `font-weight: 400`. Não editar o bloco `@media (min-width: 768px) and (max-width: 1199px)` nem o `font-size: 2.5rem` de `@media (min-width: 1200px)` (depende de T010).

**Checkpoint**: Os três testes do grito passam.

---

## Phase 6: Polish

**Purpose**: Emenda visual e portões.

- [ ] T012 [P] Copiar a emenda "refino do carrossel" de `contracts/visual.md` para o fim de `design/design-spec.md`, sem apagar a emenda anterior. Acrescentar o objeto `refinoCarrossel` em `design/frontend.json` como nesse contrato, sem remover `tokens`, `rotas`, `menuMobile`, `subir` ou `baseUrl`. Não gerar PNG.
- [ ] T013 Rodar `npm run lint`, `npm run typecheck` e `npm run test`. Se `tests/e2e/livro-fileira.spec.ts` falhar só porque a largura antiga de 30% mudou, ajustar a expectativa para a página cheia; não apagar o teste dos fios (diferença de topo ≤ 1 px) nem o de `flex-direction: row` em 390. Não afrouxar axe em `tests/e2e/carrossel-home.spec.ts` nem em `tests/e2e/adocao-pagina.spec.ts`.
- [ ] T014 Com `CI=1`, rodar `npm run test:e2e`. Se aparecer `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321` no meio da suíte, liberar a porta 4321 e rodar de novo. O ciclo só fecha com a suíte verde.

---

## Dependencies

- T003 depende de T002.
- T005, T006 e T007 dependem de T003. T007 depende de T005 e T006.
- T004 pode ser escrito em paralelo com T002 (outro arquivo), e falha até T007.
- T008 depende de T007 (senão o teste novo não tem o que afirmar além da falha). T009 depende de T008.
- T010 é independente de T002 (outro arquivo). T011 depende de T010.
- T012 depende do comportamento estável (depois de T009 e T011), porque a emenda descreve o que a home passou a fazer.
- T013 e T014 fecham a fase.

## Parallel example

- Depois de T001: T002 e T010 em paralelo (arquivos de teste diferentes).
- Dentro da US1, T005 e T006 em paralelo depois de T003; T007 espera os dois.

## Implementation strategy

MVP é a US1 (T001–T007): cartaz alinhado, sem fatia, sem barra e sem os três botões. US2 liga pontos, pausa e os dois relógios. US3 corrige o grito. O polimento grava a emenda e roda os portões.

Não reabrir quem entra no cartaz. Com zero adotáveis o bloco continua ausente (`src/pages/index.astro` não se edita).
