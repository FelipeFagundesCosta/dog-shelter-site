---
description: "Task list for the admin panel UX: summary home, checkboxes, file fields, transparency spacing, settings dividers"
---

# Tasks: UI e UX do painel admin

**Input**: Design documents from `/specs/007-admin-ux/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: A spec pede unidade, e2e e axe. Os testes de cada história vêm antes da implementação dessa história.

**Organization**: US1 e US2 são P1. US3 e US4 são P2. As quatro são obrigatórias no aceite. Um implementador segue a ordem numérica. Não há pacote novo nem migração.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode correr em paralelo (arquivos diferentes, sem depender de tarefa incompleta)
- **[Story]**: só nas fases de história

## Phase 1: Setup

**Purpose**: Registrar a emenda que o tester de front-end lê. Não cria app.

- [X] T001 Acrescentar ao fim de `design/design-spec.md` a seção "Emenda 2026-11-21 — painel admin" com o markdown de `specs/007-admin-ux/contracts/visual.md`. Não editar `design/referencias/`, `design/figma-fonte/` nem `design/frontend.json`.

---

## Phase 2: Foundational

**Purpose**: Tirar o visual de campo de texto do caminho da caixa, sem ainda trocar o HTML dos formulários. Bloqueia US2. US1 não usa caixa, mas também espera esta fase para não brigar no mesmo CSS.

- [X] T002 Em `src/styles/global.css`, na regra `.campo, input.campo, select.campo, textarea.campo` e no `:focus` correspondente, excluir `input[type="checkbox"]` com `:not([type="checkbox"])`. Acrescentar as regras `input[type="checkbox"].caixa-marcar` e `form label:has(> input.caixa-marcar)` de `specs/007-admin-ux/contracts/formularios.md` (`appearance: auto`, `accent-color: var(--marinho)`, 20×20, `inline-flex`, gap 8 px). Em `src/pages/admin/livros/novo.astro`, trocar o seletor scoped `input, select` por `input:not([type="checkbox"]):not([type="file"]), select` e, no mesmo `<style>`, acrescentar `form label:has(> input.caixa-marcar)` com `display: inline-flex`, `align-items: center`, `gap: 8px` e `width: auto`. Manter `form label.arquivo-acao { margin-top: 0 }`. Não remover ainda a classe `campo` dos checkboxes. Não editar o bloco `.admin-topo-marinho a.btn-fantasma`. Não acrescentar `url(data:...)`.

**Checkpoint**: O CSS da caixa existe. Os formulários ainda mostram a barra até a US2 trocar a classe.

---

## Phase 3: User Story 1 - Abrir o painel e ver um resumo (Priority: P1)

**Goal**: O miolo de `/admin` mostra a frase e três contagens reais. A lista `ul.atalhos` sai. A barra não muda.

**Independent Test**: Com a suíte, `/admin` em 1440, 768 e 390 px mostra "Resumo do que está cadastrado.", os números 4, 4 e 3, e nenhum link no `main`. A navegação desktop conserva os seis hrefs.

### Tests for User Story 1

- [X] T003 [P] [US1] Criar `tests/unit/resumo-painel.test.ts`. Importar `SQL_RESUMO_LIVROS`, `SQL_RESUMO_CAES`, `SQL_RESUMO_LANCAMENTOS` e `numeroResumo` de `src/lib/admin/resumo.ts`. Cada SQL contém `COUNT(*)` e, respectivamente, `FROM livros`, `FROM caes`, `FROM transparencia_itens`, e nenhuma contém `WHERE`. `numeroResumo(null)`, `numeroResumo(undefined)` e `numeroResumo("x")` são 0. `numeroResumo(4)` é 4. `numeroResumo("3")` é 3. O teste fica vermelho até T005.
- [X] T004 [P] [US1] Criar `tests/e2e/admin-ux.spec.ts` com o caso do miolo em `specs/007-admin-ux/contracts/painel.md`: `page.goto("/admin")` sem cabeçalho `x-cq-ignorar-bypass`. Nas larguras 1440×900, 768×1024 e 390×844, o `h1` é "Painel", o texto "Resumo do que está cadastrado." está visível, `[data-resumo="livros"]` é "4", `[data-resumo="caes"]` é "4", `[data-resumo="lancamentos"]` é "3", `main a` e `ul.atalhos` têm contagem 0, e `documentElement.scrollWidth <= clientWidth + 1`. Em 1440 px, `.admin-nav-desktop a` tem os hrefs `/admin/livros`, `/admin/caes`, `/admin/transparencia`, `/admin/equipe`, `/admin/configuracoes`, `/admin/historico` nessa ordem. Não imprimir `.dev.vars`. O teste fica vermelho até T006.

### Implementation for User Story 1

- [X] T005 [US1] Criar `src/lib/admin/resumo.ts` com as três SQL e `numeroResumo` de `specs/007-admin-ux/data-model.md`. Sem `any`. Sem `WHERE`.
- [X] T006 [US1] Reescrever o miolo de `src/pages/admin/index.astro` conforme `specs/007-admin-ux/contracts/painel.md`: consultar as três SQL com `Astro.locals.runtime.env.DB`, mostrar `numeroResumo`, remover `ul.atalhos` e o `<style>` de `.atalhos`. Acrescentar em `src/styles/global.css` as classes `.resumo-ola`, `.resumo-grade`, `.resumo-cartao`, `.resumo-numero` e `.resumo-legenda` com os tokens do contrato (sem sombra, sem gradiente, sem `style=`). Não alterar `src/layouts/Admin.astro` nesta tarefa.

**Checkpoint**: US1 testável sozinha. Os formulários ainda não foram corrigidos.

---

## Phase 4: User Story 2 - Marcar publicado e escolher capa ou foto (Priority: P1)

**Goal**: Caixa de 20 px ao lado do rótulo em criar e editar livro e cão. Pílula intacta, nome do arquivo depois da escolha, prévia só quando há mídia pública.

**Independent Test**: `/admin/livros/e2e-l1`, `/admin/livros/novo`, `/admin/caes/c1` e `/admin/caes/novo` nas três larguras. A caixa mede 16–24 px e o label que a contém tem altura ≤ 40 px. `setInputFiles` em `#capa` funciona e o nome aparece. O teste já existente da pílula continua verde.

### Tests for User Story 2

- [X] T007 [US2] Acrescentar em `tests/e2e/admin-ux.spec.ts` os casos de `specs/007-admin-ux/contracts/formularios.md`. Nas três larguras, em `/admin/livros/e2e-l1` e `/admin/caes/c1` e nos dois `novo`: `input[name="publicado"]` mede entre 16 e 24 px nos dois eixos; o `label` que o contém tem altura ≤ 40 px; em `/admin/caes/c1` o mesmo vale para `input[name="disponivel_para_adocao"]`. A base de `label[for="capa"]:not(.arquivo-acao)` até o topo de `label.arquivo-acao` é ≥ 8 px (repetir com `foto`). `img.arquivo-previa` tem contagem 0 nessas quatro rotas. `setInputFiles("#capa", "tests/fixtures/capa.png")` em `/admin/livros/novo` deixa `files.length === 1` e `.arquivo-nome` com texto não vazio; antes disso o `body` não contém "Choose File", "No file chosen" nem "Nenhum arquivo escolhido". Na edição do livro, a folga da pílula até "Salvar" e de "Salvar" até "Excluir livro" é ≥ 16 px. Não alterar as asserções de `tests/e2e/design-fidelity.spec.ts`. O teste novo fica vermelho até T008 e T009.

### Implementation for User Story 2

- [X] T008 [P] [US2] Criar `src/scripts/arquivo-nome.ts` como em `specs/007-admin-ux/contracts/formularios.md`: no `change` de `input[type="file"].campo`, copiar `files[0].name` para o `.arquivo-nome` do pai com `textContent`; sem arquivo, esvaziar. Sem `innerHTML`. Em `src/layouts/Admin.astro`, importar com `<script>` processado (`import "../scripts/arquivo-nome.ts"`), sem `is:inline`. Não mudar o `href` nem as classes do link Sair.
- [X] T009 [P] [US2] Nos quatro formulários (`src/pages/admin/livros/novo.astro`, `src/pages/admin/livros/[id].astro`, `src/pages/admin/caes/novo.astro`, `src/pages/admin/caes/[id].astro`), trocar `class="campo"` do checkbox por `class="caixa-marcar"`. Não mudar `id`, `name`, `value`, `checked` nem o texto do rótulo. Não criar `id` nas caixas do cão. Manter `class="campo"` no `input[type="file"]` e a pílula `label.arquivo-acao` com o texto "Escolher arquivo". Dentro de `.arquivo`, depois da pílula, acrescentar `<span class="arquivo-nome" aria-live="polite"></span>` vazio. Nas duas edições, a prévia de `specs/007-admin-ux/contracts/formularios.md` só renderiza se `R2_PUBLIC_BASE_URL` e a chave forem strings não vazias, via `urlPublica` de `src/lib/midia.ts`, com `alt` "Capa atual de {titulo}" ou "Foto atual de {nome}". Em `src/styles/global.css`, na regra `.arquivo` que já tem `position: relative`, acrescentar `margin-top: 12px` (não criar um segundo bloco que apague o `position`). Acrescentar `.arquivo-nome`, `.arquivo-previa` (máximo 96 px) e a folga de 16 px de `form:has(input[type="checkbox"])` até o botão Salvar e até o `p` seguinte, como no contrato. Não dar `margin-top` a `label.arquivo-acao`.

**Checkpoint**: US2 testável. A pílula antiga continua no teste de fidelidade.

---

## Phase 5: User Story 3 - Incluir e excluir lançamentos sem colar (Priority: P2)

**Goal**: Incluir a pelo menos 16 px de Valor (R$). Excluir da lista compacto, valores alinhados, exclusão no mesmo endereço.

**Independent Test**: `/admin/transparencia` nas três larguras. Folga ≥ 16 px. Dois Excluir de junho com fonte 14 px, padding vertical 6 px e ≥ 12 px entre eles. `action` termina em `/excluir`.

### Tests for User Story 3

- [X] T010 [US3] Acrescentar em `tests/e2e/admin-ux.spec.ts` os casos de Transparência de `specs/007-admin-ux/contracts/listas.md`. Nas três larguras: `incluir.y - (valor.y + valor.height) >= 16` com `#valor` e o botão "Incluir". No grupo que contém "Ração (exemplo)" e "Gastos médicos (exemplo)", os dois `.lancamento-valor` têm `x` com diferença ≤ 4, e os dois `button` "Excluir" têm `font-size` 14 px, `padding-top` 6 px, `padding-bottom` 6 px e classes `btn-perigo` e `btn-compacto`. A folga vertical entre esses dois botões é ≥ 12 px. O `action` do form do primeiro termina com `/excluir`. Sem rolagem horizontal. O teste fica vermelho até T011.

### Implementation for User Story 3

- [X] T011 [US3] Em `src/pages/admin/transparencia/index.astro`, aplicar o HTML de `specs/007-admin-ux/contracts/listas.md`: classe `form-lancamento` no form de incluir; `ul.lancamentos` com `.lancamento-desc`, `.lancamento-valor` e o form de exclusão inalterado no `action`, no csrf e em `confirmar=sim`; botão `btn btn-perigo btn-compacto`. Em `src/styles/global.css`, acrescentar `.btn.btn-compacto`, `.lancamentos` e o `margin-top: 16px` de `form.form-lancamento > button.btn-prim`. Não pôr `btn-compacto` no link Excluir de livro nem no de cão. Não mudar a cor de `.btn-perigo`.

**Checkpoint**: US3 testável sem depender do miolo nem das caixas.

---

## Phase 6: User Story 4 - Separar as seções de Configurações (Priority: P2)

**Goal**: PIX e Doação de livros ganham linha de 1 px e pelo menos 32 px até o campo de cima. Os campos não mudam.

**Independent Test**: `/admin/configuracoes` nas três larguras. De `#horario` ao heading PIX, e de `#pix_cidade` ao heading "Doação de livros", a folga é ≥ 32 px. PIX tem borda superior 1 px `rgb(15, 42, 72)`. Contato tem borda superior 0.

### Tests for User Story 4

- [X] T012 [US4] Acrescentar em `tests/e2e/admin-ux.spec.ts` os casos de Configurações de `specs/007-admin-ux/contracts/listas.md`, nas três larguras, incluindo `#whatsapp_e164` ainda visível e sem rolagem horizontal. O teste fica vermelho até T013.

### Implementation for User Story 4

- [X] T013 [US4] Em `src/pages/admin/configuracoes.astro`, acrescentar a classe `config-secoes` no `<form method="post">`. Não mudar campos, ids, names, labels nem a ordem dos `h2`. Em `src/styles/global.css`, acrescentar a regra `form.config-secoes > h2:not(:first-of-type)` de `specs/007-admin-ux/contracts/listas.md` (`margin-top: 32px`, `padding-top: 16px`, `border-top: 1px solid var(--marinho)`).

**Checkpoint**: As quatro histórias estão na página.

---

## Phase 7: Polish

**Purpose**: Axe, regressão do Sair e portões locais.

- [X] T014 Acrescentar em `tests/e2e/admin-ux.spec.ts` axe (`@axe-core/playwright`, como `tests/e2e/adocao-pagina.spec.ts`) em `/admin`, `/admin/livros/e2e-l1`, `/admin/caes/c1`, `/admin/transparencia` e `/admin/configuracoes`, sem violações `serious` ou `critical`. No `/admin`, o link "Sair" continua com cor `rgb(248, 206, 153)` e `href` `/cdn-cgi/access/logout`.
- [X] T015 Rodar `npm run lint`, `npm run typecheck`, `npm run test` e `npm run test:e2e -- tests/e2e/admin-ux.spec.ts tests/e2e/design-fidelity.spec.ts tests/e2e/admin-sair.spec.ts`. Corrigir o que falhar. Não apagar teste, não usar `test.skip` para ficar verde, não editar `.github/workflows/` nem `wrangler.jsonc`. Se a suíte recusar conexão em `127.0.0.1:4321`, liberar a porta e repetir.

---

## Phase 8: Correção do ciclo 2

**Purpose**: Travar no teste o limiar de texto grande do botão primário. A cor não muda. O 4,26:1 do branco sobre `#D35013` a 19 px e peso 800 é o valor aprovado.

- [ ] T016 Em `tests/e2e/admin-sair.spec.ts`, reescrever `assertContraste` para medir a razão WCAG entre a cor do texto e o fundo efetivo. Não devolver cedo quando a classe é `btn-prim` ou `btn-marinho`. Se o `font-size` computado for ≥ 19 e o `font-weight` computado for ≥ 700, o mínimo é 3. Caso contrário, o mínimo é 4,5. `btn-prim` e `btn-marinho` continuam com texto `rgb(255, 255, 255)`. `btn-prim` continua com fonte ≥ 19 px e peso ≥ 700. No mesmo arquivo, em `/admin/transparencia`, o botão "Incluir" tem fundo `rgb(211, 80, 19)` no repouso e `rgb(184, 70, 15)` no hover, com texto branco nos dois. Não editar `src/styles/global.css`, os tokens `--laranja` e `--laranja-escuro`, nem qualquer `.astro`. Não exigir 4,5 para o primário de 19 px. A razão 4,26 com esse fundo e esse tamanho faz o teste passar.

**Checkpoint**: A suíte continua verde com as cores atuais. Um rótulo primário abaixo de 19 px sobre `#D35013` falha, porque aí o mínimo passa a ser 4,5.

---

## Dependencies & Execution Order

### Phase Dependencies

- T001 não depende de código.
- T002 depende de T001 só na ordem de commit; o CSS não lê a emenda.
- US1 (T003–T006) depende de T002 porque T006 também edita `src/styles/global.css`.
- US2 (T007–T009) depende de T002 (a classe `caixa-marcar` precisa existir) e de T004 (o arquivo e2e já existe).
- US3 depende de T004. Não depende de US1 nem de US2 para fazer sentido, mas T011 edita `global.css` depois de T006 e T009.
- US4 depende de T004. T013 edita `global.css` depois de T011.
- T014 depende dos quatro e2e já anexados. T015 fecha o ciclo 1. T016 é a correção do ciclo 2 e só edita o teste.

### User Story Dependencies

- **US1 (P1)**: depois de T002. Não depende de US2.
- **US2 (P1)**: depois de T002. Não depende do miolo.
- **US3 (P2)**: independente no comportamento. Na prática, depois de US2 para não editar `global.css` ao mesmo tempo.
- **US4 (P2)**: independente no comportamento. Na prática, depois de US3 pelo mesmo motivo.

### Parallel Opportunities

- T003 e T004 podem correr juntos (arquivos de teste diferentes).
- T008 e T009 podem correr juntos (script e layout versus os quatro formulários e o CSS de arquivo).
- Um único implementador segue T001 → T016, sem paralelismo. No ciclo 2 só T016 está aberta.

### Parallel Example: User Story 1

```bash
# Testes da US1 juntos, antes de implementar:
# tests/unit/resumo-painel.test.ts
# tests/e2e/admin-ux.spec.ts (só o miolo)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. T001 e T002.
2. T003 e T004, vermelhos.
3. T005 e T006.
4. Parar e ver `/admin` sem a lista repetida.

O aceite da CQ-010 exige as quatro histórias. O MVP não fecha o ciclo.

### Incremental Delivery

1. US1 entrega o miolo.
2. US2 entrega caixas e arquivo sem quebrar a pílula.
3. US3 entrega a lista de transparência.
4. US4 entrega a separação de Configurações.
5. T014 e T015 fecham axe e os portões do recorte.
6. T016, no ciclo 2, só trava o teste de contraste. Não muda cor.

### Commits sugeridos

- `docs(design): emenda o miolo e os formulários do painel` (T001)
- `fix(admin): tira o visual de campo da caixa` (T002)
- `test(admin): cobre o resumo do painel` (T003, T004)
- `feat(admin): mostra o resumo no miolo` (T005, T006)
- `test(admin): cobre caixa e arquivo do painel` (T007)
- `fix(admin): alinha caixa e arquivo dos formulários` (T008, T009)
- `test(admin): cobre folga da transparência` (T010)
- `fix(admin): separa Incluir e encolhe Excluir` (T011)
- `test(admin): cobre a separação das configurações` (T012)
- `fix(admin): separa as seções de configurações` (T013)
- `test(admin): confere axe e o Sair no painel` (T014)
- `test(admin): trava o contraste do primário no texto grande` (T016)

---

## Notes

- Não criar rota, não editar `migrations/`, não acrescentar dependência.
- Não imprimir `.dev.vars` nem o e-mail do bypass.
- Entrar no painel nos testes é só `goto /admin`, como `tests/e2e/admin-livros.spec.ts`.
- Contagens do seed da suíte: 4 livros, 4 cães, 3 lançamentos. O cão `c2` é rascunho e entra no 4.
- Prioridade P2 não torna US3 nem US4 opcionais.
