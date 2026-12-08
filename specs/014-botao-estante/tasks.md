# Tasks: Botão «Ir para a estante»

**Input**: Design documents from `/specs/014-botao-estante/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/cabecalho-estante.md, quickstart.md

**Tests**: A spec de aceitação `tests/e2e/botao-estante-cq019.spec.ts` é gravada pelo analista e fica protegida. Não crie, não edite e não apague esse arquivo. A implementação termina quando ele passa. Os testes antigos citados abaixo são atualizados para o comportamento novo; os da CQ-018 não são afrouxados.

**Organization**: Uma fase por história de `spec.md`. US2–US5 dependem do botão criado em US1 porque é o mesmo controle.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode correr em paralelo (arquivos diferentes, sem depender de tarefa incompleta)
- **[Story]**: só nas fases de história

## Phase 1: Setup

**Purpose**: Confirmar a base. Não há pacote novo.

- [X] T001 Confirmar a branch `014-botao-estante` (base `d7d28ab`) e ler `specs/014-botao-estante/contracts/cabecalho-estante.md` antes de editar `src/components/Cabecalho.astro` ou `src/styles/global.css`

---

## Phase 2: Foundational

**Purpose**: Classe compartilhada da pílula laranja, sem quebrar os testes da CQ-018. Bloqueia as histórias.

- [X] T002 Em `src/styles/global.css`, dentro de `@media (min-width: 1024px)`, declarar a caixa uma vez no bloco `.btn-laranja, .btn-faixa-livros { ... }` com `.btn-faixa-livros` por último antes da chave: fundo `var(--laranja)`, `color: var(--branco)`, altura 36 px, padding 6 px 16 px, raio 999 px, borda 2 px sólida `var(--laranja)`, peso 800, `font-size: 1.1875rem`, `line-height: 20px`, `gap: 6px`, `inline-flex`, `nowrap`. Hover no bloco `.btn-laranja:hover, .btn-faixa-livros:hover` com fundo e borda `var(--laranja-escuro)` e `color: var(--branco)`. Manter o grupo `a.btn-faixa-livros:any-link` e os estados `:hover`, `:focus`, `:focus-visible`, `:active` com texto branco, e incluir `a.btn-estante:any-link` nos mesmos estados. Não editar `.btn-faixa-pix` nem `:root`

**Checkpoint**: `npx vitest run tests/unit/botoes-contraste.test.ts tests/unit/cabecalho-cores-cq018.test.ts tests/unit/faixa-nav.test.ts` continua verde. O HTML da faixa ainda não muda.

---

## Phase 3: User Story 1 - Botão laranja no lugar do link (Priority: P1) MVP

**Goal**: Some «A estante». Um único «Ir para a estante» fica à direita dos quatro links, com o livro depois do texto e a mesma caixa de «Quero doar livros» da faixa.

**Independent Test**: Home a 1440 e 1024, sem rolar. Sem link «A estante». Quatro links centralizados. Botão à direita deles, href `/catalogo`, SVG depois do texto, 16 px. Fundo, texto, altura, padding, raio, borda, peso e font-size iguais aos de `.btn-faixa-livros`. Altura da barra 146 px (±2) e 130 px (±2).

### Implementation for User Story 1

- [X] T003 [US1] Em `src/components/Cabecalho.astro`, deixar `linksNav` só com `/caes`, `/adocao`, `/transparencia`, `/contato`. Apagar o ramo `estante` e a classe `nav-estante`. Manter o atributo da faixa exatamente `class="btn-faixa-livros"` (aspas logo depois; sem `btn-laranja` nesse atributo), coração tamanho 16, e essa string antes de `class="marca"`
- [X] T004 [US1] No mesmo `src/components/Cabecalho.astro`, montar a nav nesta ordem de fonte: `.nav-links` com os quatro links e `ativo()` como hoje; `.nav-pix-mobile`; `.nav-livros-mobile` com coração tamanho 18; por último `.nav-direita` com `<a class="btn-estante btn-laranja" href="/catalogo">Ir para a estante</a>` e o `Icone` `livro-aberto` tamanho 16 cor `var(--branco)` **depois** do texto, e em seguida `.doar-ancora` com `#botao-doar` e `#painel-doar` intactos. `aria-current` do botão via `ativo("/catalogo")`. Não criar segundo link para `/catalogo`. A string `nav-livros-mobile` fica antes de `class="doar-ancora"`, com o coração entre as duas
- [X] T005 [US1] Em `src/styles/global.css`, a partir de 1024 px: manter `.barra-nav { grid-template-columns: 1fr auto 1fr }`; `#menu-principal { display: contents }`; `.nav-links` na coluna 2 com `justify-self: center`, flex e `white-space: nowrap`; `.nav-direita` na coluna 3 com `justify-self: end`, flex e vão de 10 px. Esconder `.nav-pix-mobile` e `.nav-livros-mobile`. Apagar regras `.nav-estante`. Conferir que o clique no logo não é coberto pela nav e que o landmark Principal continua no snapshot de acessibilidade
- [X] T006 [US1] Em `tests/e2e/cabecalho-opcao-i.spec.ts` e `tests/e2e/design-fidelity.spec.ts`, trocar as esperas do link «A estante» pelo botão «Ir para a estante» (visível no topo, destino `/catalogo`). Não apagar os outros casos desses arquivos

**Checkpoint**: No topo, US1 está visível. O spec protegido ainda pode falhar nas histórias seguintes.

---

## Phase 4: User Story 2 - Página atual com risco marinho (Priority: P2)

**Goal**: `/catalogo` e `/catalogo/{código}` marcam o botão. Links comuns usam o mesmo risco de 2 px em `#0F2A48`. Sem fundo pêssego e sem sublinhado laranja.

**Independent Test**: `/catalogo` e `/catalogo/CQ-0001`: botão com `aria-current="page"`, fundo `rgb(211, 80, 19)`, risco de 2 px `rgb(15, 42, 72)` sob a pílula, barra ainda 146 px (±2) a 1440. `/adocao`: «Adoção» com o mesmo risco e sem fundo `rgb(248, 206, 153)`; o botão da estante sem `aria-current`.

### Implementation for User Story 2

- [X] T007 [US2] Em `src/styles/global.css`, apagar o fundo pêssego de `#menu-principal a[aria-current="page"]`. Em `.nav-links a[aria-current="page"]`: fundo transparente, texto `var(--marinho)`, peso 800, `text-decoration: underline`, espessura 2 px, cor `var(--marinho)`, `text-underline-offset: 4px`. Em `.btn-estante[aria-current="page"]::after`: faixa absoluta de 2 px, `background: var(--marinho)`, `left`/`right` 10 px, `bottom: -4px`. Não sobrescrever o `:focus-visible` global (outline 3 px `var(--marinho)`)
- [X] T008 [US2] Em `tests/e2e/cabecalho-opcao-i.spec.ts`, no caso de `aria-current`, deixar de exigir fundo pêssego em «Cães ajudados» e cor laranja em «A estante». Exigir o risco marinho de 2 px no item atual e `aria-current="page"` no botão em `/catalogo`

**Checkpoint**: US1 e US2 passam no topo. A altura da barra em `/catalogo` não cresce.

---

## Phase 5: User Story 3 - Barra fina ao rolar (Priority: P2)

**Goal**: Rolado, o botão fica imediatamente à esquerda de «Doar», os dois com 36 px e o mesmo laranja. Dropdown, histerese e CLS iguais.

**Independent Test**: Scroll 120 a 1440 (barra 56 px, `0 ≤ y ≤ 1`) e a 1024 (barra 52 px, só a imagem da marca). Botão à esquerda de `#botao-doar`, alturas 36 px (±1), mesmo `background-color`. Esc fecha o painel e devolve o foco. O h1 não salta mais que 1 px.

### Implementation for User Story 3

- [X] T009 [US3] Em `src/styles/global.css`, no compacto, `.nav-direita` continua flex à direita com o botão e `#botao-doar` (já 36 px, `1.1875rem`, peso 800). Não diminuir a letra. Quando `#botao-doar` está `hidden`, `.doar-ancora` não deixa vão fantasma (`:has(#botao-doar[hidden])`). Não editar `src/scripts/cabecalho.ts` nem `src/scripts/cabecalho-estado.ts`
- [X] T010 [US3] Em `src/styles/global.css`, reforçar `#menu-principal #painel-doar a` para o item do dropdown não herdar o estilo dos links da nav. «Doar livros» segue sem coração. Os casos de dropdown, CLS, histerese e `prefers-reduced-motion` em `tests/e2e/cabecalho-opcao-i.spec.ts` permanecem

**Checkpoint**: US3 verde sem regressão do painel Doar.

---

## Phase 6: User Story 4 - Menu do celular (Priority: P2)

**Goal**: A 390 px o menu aberto começa por «Ir para a estante» (pílula laranja, largura total, livro à direita) e termina em «Quero doar livros».

**Independent Test**: 390 px, abrir o menu: ordem botão, Cães ajudados, Adoção, Transparência, Contato, Doe via PIX, Quero doar livros. Esc fecha, `aria-expanded` volta a false e o foco volta ao hambúrguer. Sem rolagem horizontal. Na estante o botão continua `rgb(211, 80, 19)`.

### Implementation for User Story 4

- [X] T011 [US4] Em `src/styles/global.css`, abaixo de 1024 px: `.nav-links` e `.nav-direita` com `display: contents`; `.doar-ancora` com `display: none`; `.btn-estante` com `order: -1`, largura 100%, padding 15 px 26 px, altura automática (os 36 px do desktop não vencem), mesma pílula laranja, `border-bottom: none`, hover `var(--laranja-escuro)`, texto branco. Ícone continua 16 px
- [X] T012 [US4] Em `tests/e2e/cabecalho-opcao-i.spec.ts`, no caso mobile, exigir essa ordem e manter Esc, `aria-expanded` e a barra que não gruda (`y < 0` depois de rolar)

**Checkpoint**: US4 verde. O coração tamanho 18 de `.nav-livros-mobile` não muda.

---

## Phase 7: User Story 5 - Cabe em uma linha (Priority: P3)

**Goal**: 1024, 1100, 1280 e 1440, topo e rolado, sem quebra e sem rolagem horizontal.

**Independent Test**: Nessas quatro larguras, topo e depois de rolar, cada link e o botão têm uma linha só (`white-space: nowrap` e altura de uma linha) e `scrollWidth` não passa de `clientWidth`. `html` e `body` seguem com `overflow-x: visible`.

### Implementation for User Story 5

- [X] T013 [US5] Em `src/styles/global.css`, garantir `white-space: nowrap` nos links de `.nav-links` e em `.btn-estante`. Se 1024, 1100 ou 1280 estourarem, reduzir só entre 1024 e 1439 px o `padding-inline` de `.barra-nav` e `.faixa-topo` até no mínimo 16 px, o gap de `.nav-links` até no mínimo 12 px e o vão de `.nav-direita` até 8 px. Não mudar o padding de 64 px a partir de 1440, nem alturas, nem `font-size` dos botões laranja, nem `.miolo`. Não pôr `overflow-x` em `html` ou `body`

**Checkpoint**: As quatro larguras passam no topo e roladas.

---

## Phase 8: Polish

**Purpose**: Emenda visual, contraste medido e portões.

- [X] T014 Acrescentar ao fim de `design/design-spec.md` a emenda «2026-12-08 — botão Ir para a estante (CQ-019)» do contrato, com a razão 4,26:1 e o `font-size` e o `font-weight` lidos no navegador no botão a 1440 px. Não editar PNG, `figma-fonte/` nem `design/frontend.json`
- [X] T015 Rodar `npx playwright test tests/e2e/botao-estante-cq019.spec.ts`, `npx playwright test tests/e2e/cabecalho-cores-cq018.spec.ts tests/e2e/cabecalho-opcao-i.spec.ts`, `npx vitest run tests/unit/cabecalho-cores-cq018.test.ts tests/unit/botoes-contraste.test.ts tests/unit/faixa-nav.test.ts`, `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`. Não editar os testes da CQ-018 nem o spec protegido para fazê-los passar

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup → Foundational → US1 → US2, US3 e US4 (nesta ordem: o CSS do mesmo arquivo entra em conflito se for paralelo) → US5 → Polish.
- US2, US3 e US4 editam `src/styles/global.css` e `tests/e2e/cabecalho-opcao-i.spec.ts`. Não paralelizar.

### User Story Dependencies

- **US1 (P1)**: depois da fase 2. MVP.
- **US2 (P2)**: depois de US1 (o botão precisa existir para receber o risco).
- **US3 (P2)**: depois de US1 (o botão já está em `.nav-direita`, ao lado de Doar).
- **US4 (P2)**: depois de US1 (a ordem visual usa o mesmo nó).
- **US5 (P3)**: depois de US1 e US3 (a linha rolada é a mais apertada).

### Parallel Opportunities

- Nenhuma tarefa marcada `[P]`: markup, CSS e os mesmos specs e2e se cruzam.
- T014 (design-spec) pode seguir depois de T013, em arquivo diferente do código, mas o número medido depende do botão já na tela.

---

## Parallel Example: User Story 1

```bash
# Sem paralelo nesta história: T003 e T004 são o mesmo arquivo,
# e T005 depende do markup de T004.
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. T001 e T002.
2. T003–T006.
3. Parar e olhar o topo a 1440 e 1024. O botão já entrega o pedido principal.

### Incremental Delivery

1. Fundação da pílula compartilhada, com a CQ-018 ainda verde.
2. US1 no topo.
3. US2 indicador.
4. US3 barra rolada, sem tocar no script.
5. US4 celular.
6. US5 folga de 1024 a 1439.
7. Emenda e portões.

---

## Notes

- Não editar `tests/e2e/botao-estante-cq019.spec.ts`, `tests/e2e/cabecalho-cores-cq018.spec.ts`, `tests/unit/cabecalho-cores-cq018.test.ts`, `tests/unit/botoes-contraste.test.ts`, `src/scripts/cabecalho.ts`, `src/scripts/cabecalho-estado.ts`, `src/components/Icone.astro`, `.github/workflows` nem wrangler.
- Commits pequenos na branch `014-botao-estante`, em português, Conventional Commits. Sem push.
- Se o `font-size` computado do botão ficar abaixo de 18,66 px ou o peso abaixo de 700, pare e registre. Não troque `#D35013`.
