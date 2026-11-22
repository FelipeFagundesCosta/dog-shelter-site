---
description: "Task list for destaque de adoção e carrossel na home"
---

# Tasks: Destaque para adoção e carrossel na home

**Input**: Design documents from `/specs/008-destaque-carrossel/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Pedidos na spec (FR-023). Escrever o teste, vê-lo falhar, depois implementar.

**Organization**: Por história. US2 e US3 também editam `src/pages/index.astro` e `src/styles/global.css`, então correm depois da US1 neste repo de um checkout só.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode correr em paralelo (outro arquivo, sem depender de tarefa incompleta)
- **[Story]**: [US1], [US2], [US3] nas fases de história. Setup, fundação e polimento não levam história.

## Phase 1: Setup

**Purpose**: Trazer a referência visual para dentro do repo. Não instalar nada.

- [ ] T001 Copiar `/home/felipe/Documents/WebDev/.orquestracao/pipeline/entrada/CQ-011-refs/op3-desktop.png` para `design/referencias/op3-home-desktop.png` e `op3-mobile.png` para `design/referencias/op3-home-mobile.png`. Não editar `package.json`, `package-lock.json`, `.github/workflows/` nem `wrangler.jsonc`.

---

## Phase 2: Foundational (bloqueia as histórias)

**Purpose**: Funções puras, SQL da home e o componente único de carrossel.

**⚠️ CRITICAL**: Nenhuma história começa antes do fim desta fase.

- [ ] T002 [P] Escrever `tests/unit/carrossel.test.ts` com os casos de `data-model.md` antes da implementação: `ordenarCaesHome` (disponível antes de não disponível mesmo com `ordem` menor; mesma marca desempata por `ordem`; mesma `ordem` desempata com `localeCompare` pt-BR, "Ágata" antes de "Bruno"); `trechoHistoria` (até 180 intacto, corta no último espaço e põe `…`, palavra única maior que 180 corta nos 180); `rotuloVerAdocao` (`Ver a adoção` para 1, `Ver os 2 para adoção` para 2); `deveAutomatizar` (falso com 1 item, sem transbordo, com reduced-motion ou com pausa do usuário; verdadeiro só com os quatro a favor). Export esperado: essas funções e `INTERVALO_MS === 5000` em `src/lib/carrossel.ts`.
- [ ] T003 [P] Em `tests/unit/lista-adocao.test.ts`, trocar o teste que exige `LIMIT 3` em `SQL_CAES_ADOCAO_HOME`: a exportação não existe mais; `SQL_CAES_HOME` não contém `LIMIT`; o `WHERE` não contém `disponivel_para_adocao = 1`; o `SELECT` contém `disponivel_para_adocao`. `SQL_CAES_ADOCAO` segue sem `LIMIT` e com a marca. `SQL_ESTANTE_HOME` passa a conter `LIMIT 8` e continua `status = 'disponivel'`. `SQL_ANIMAIS` e `SQL_ANIMAIS_ADOCAO` não mudam de asserção.
- [ ] T004 Implementar `src/lib/carrossel.ts` até `npm run test -- tests/unit/carrossel.test.ts` passar (depende de T002). Sem `any`. Sem DOM.
- [ ] T005 Atualizar `src/lib/impacto.ts`: apagar `SQL_CAES_ADOCAO_HOME`; tirar o `LIMIT` de `SQL_CAES_HOME`; mudar `SQL_ESTANTE_HOME` para `LIMIT 8`. Não alterar `SQL_CAES_ADOCAO` nem as contagens. `npm run test -- tests/unit/lista-adocao.test.ts` passa (depende de T003).
- [ ] T006 Criar `src/components/Carrossel.astro` e `src/scripts/carrossel.ts` e o CSS do trilho, das setas e dos pontos em `src/styles/global.css`, conforme `contracts/carrossel.md` e as cores de `contracts/visual.md`. O script importa `deveAutomatizar` e `INTERVALO_MS`. Usa `setInterval`, `textContent` e `scrollTo`. Não usa `innerHTML`, `style=` nem `is:inline`. Controles nascem com `hidden` (depende de T004).

**Checkpoint**: Funções e SQL verdes. O componente existe e ainda não está na home.

---

## Phase 3: User Story 1 - Ver um cão para adoção em destaque (Priority: P1) 🎯 MVP

**Goal**: O cartaz da Opção 3 vive dentro de "Cães que estamos ajudando". A seção "Disponíveis para adoção" sai da home. Com dois disponíveis, o cartaz desliza.

**Independent Test**: Na home do seed de e2e, em 1440, 768 e 390, não há o `h2` "Disponíveis para adoção". O cartaz mostra Rex, a fita, o rótulo, "Quero conhecer Rex (exemplo)" para `/caes/rex-e2e00001` e "Ver os 2 para adoção" para `/adocao`. O relógio de 5 s troca para Nina com `scrollLeft > 0`, salvo hover ou reduced-motion.

### Tests for User Story 1

> Escrever primeiro e ver falhar.

- [ ] T007 [US1] Acrescentar Nino em `scripts/seed-exemplo.sql` (`ex-c5`, `nino-exemplo05`, publicado, ordem 5, sem entrar no `UPDATE` da marca) e Luna em `scripts/seed-e2e.sql` (`c5`, `luna-e2e00005`, publicado, ordem 5, sem `UPDATE` da marca), como em `data-model.md`. Não marcar Bidu como publicado. Não editar `scripts/seed-admin.sql`.
- [ ] T008 [P] [US1] Criar `tests/e2e/carrossel-home.spec.ts` com: home sem heading "Disponíveis para adoção"; cartaz com Rex, "Procura um lar", "Destaque para adoção", link da ficha e "Ver os 2 para adoção"; ausência de "Fêmea", "Porte médio", "Castrada" e "Vacinada"; `page.clock.install()` antes do `goto` e um `fastForward(5000)` troca o nome visível para Nina e deixa `scrollLeft` do trilho do cartaz `> 0`; com o ponteiro sobre o cartaz o mesmo avanço não troca; com `emulateMedia({ reducedMotion: "reduce" })` antes do `goto` o avanço não troca e `scrollLeft` permanece 0. Em `tests/e2e/adocao-pagina.spec.ts`, reescrever "home seção disponíveis para adoção" segundo `contracts/home.md` e, no teste "aviso vazio com CI", além do heading ausente, afirmar que o cartaz não está na home e que `.secao-painel .cao-card` ainda mostra Rex (o seletor vale antes e depois da fileira virar carrossel). O `h1` de `/adocao` não muda. Incluir axe sem `serious`/`critical` na home.

### Implementation for User Story 1

- [ ] T009 [US1] Em `src/pages/index.astro`, uma consulta `SQL_CAES_HOME`, `ordenarCaesHome`, cartaz só se houver destaque, miolo do slide como `contracts/home.md`, CSS `.destaque-adocao` em `src/styles/global.css` como `contracts/visual.md`. Apagar a seção "Disponíveis para adoção", a `nav.pontos-caes` e o `<style>` do fim da página. Até a T011, deixar uma listagem visível dos publicados dentro do painel (uma única `.grade-caes` com `CaoCard`, sem a cópia mobile). `h3` no nome do cartaz. Sem chips, sem `.tag-adocao` no cartaz, sem `custeado` no cartaz (depende de T006, T007, T008).

**Checkpoint**: US1 verde no e2e do cartaz. A fileira de baixo pode ainda ser a grade antiga até a US2; se T009 já tirou a grade, a US2 a repõe no mesmo lugar. Não deixar a home sem os cães publicados.

---

## Phase 4: User Story 2 - Percorrer os cães ajudados (Priority: P1)

**Goal**: "Todos os cães ajudados" é o mesmo carrossel, disponíveis primeiro, etiqueta no `CaoCard`.

**Independent Test**: Ordem Rex, Nina, Thor, Luna. Etiqueta só em Rex e Nina. Oculto ausente. Setas, pontos, pausa, Tab que sai da região, e um único publicado sem setas.

### Tests for User Story 2

- [ ] T010 [US2] Em `tests/e2e/carrossel-home.spec.ts`, acrescentar: ordem dos nomes na fileira `.carrossel-caes`; etiqueta "Disponível para adoção" em Rex e Nina e ausência no cartão de Thor; botões "Anterior" e "Próximo" com nome acessível; "Pausar movimentação" segura o `fastForward(5000)` e "Continuar movimentação" devolve; foco no Próximo, Enter avança, e no máximo 20 Tab o foco sai da `section.carrossel-caes` (não é `aria-modal`); região com `aria-roledescription="carousel"`. No bloco que já zera marcas com `CI=1`, ou num teste irmão com `try/finally`, deixar só `c1` publicado (`UPDATE caes SET publicado = 0 WHERE id != 'c1'`) e afirmar que o carrossel de cães não mostra "Próximo"; restaurar `publicado = 1` em c1, c3, c4 e c5.

### Implementation for User Story 2

- [ ] T011 [US2] Na `section.secao-painel` de `src/pages/index.astro`, renderizar `p.sub-caes` "Todos os cães ajudados" e `Carrossel` `modo="faixa"` `rotulo="Cães ajudados"` classe `carrossel-caes`, um `CaoCard` por publicado, `id={`cao-${slug}`}` uma vez. Sem publicados, não renderizar subtítulo nem carrossel. Apagar de `src/styles/global.css` as regras antigas `.carrossel-caes` / `.pontos-caes` que só serviam ao mobile duplicado, substituídas pelo componente. Cores das setas e pontos do painel em `contracts/visual.md`, inclusive `.secao-painel .carrossel :focus-visible` com `--pessego` (depende de T009, T010).

**Checkpoint**: Fileira de cães andando. `/adocao` intocada no comportamento.

---

## Phase 5: User Story 3 - Estante agora em carrossel (Priority: P2)

**Goal**: "Na estante agora" usa o mesmo componente. Cartão, linha alinhada e "Ver estante completa" permanecem.

**Independent Test**: Em 1440 e 768 as linhas `.fio-card` dos cartões da fileira diferem no máximo 1 px no topo. Em 390 o primeiro cartão tem `flex-direction: row` e o título longo continua visível. "Ver estante completa" vai a `/catalogo`. A fileira anda com o relógio.

### Tests for User Story 3

- [ ] T012 [P] [US3] Em `scripts/seed-e2e.sql`, inserir o livro `e2e-l5` / `CQ-0005` / numero 5 / "Vidas Secas (exemplo)" como em `data-model.md` e pôr `sequencias.valor = 5` para `livro`. Não mudar o livro de título longo nem o status `reservado` de "O Cortiço".
- [ ] T013 [US3] Atualizar `tests/e2e/livro-fileira.spec.ts`: trocar `.grade-livros.home-quatro .fio-card` por `.carrossel-estante .fio-card`, manter diferença de topo ≤ 1 px em 1440 e 768 e `flex-direction: row` em 390 no primeiro `.carrossel-estante .livro-card`. O título longo continua visível. Em `tests/e2e/carrossel-home.spec.ts`, afirmar "Ver estante completa" com `href="/catalogo"`, setas na estante, e um `fastForward(5000)` com relógio instalado antes do `goto` aumenta o `scrollLeft` de `.carrossel-estante .carrossel-trilho`. Acrescentar contexto `javaScriptEnabled: false`: `.carrossel-caes .carrossel-trilho` com `overflow-x` `auto` ou `scroll` e `scroll-snap-type` contendo `x`; botão "Próximo" dessa fileira não visível; link "Quero conhecer Rex (exemplo)" presente.

### Implementation for User Story 3

- [ ] T014 [US3] Em `src/pages/index.astro`, substituir `div.grade-livros.home-quatro` por `Carrossel` `modo="faixa"` `rotulo="Livros na estante"` classe `carrossel-estante`, com os mesmos `LivroCard` de hoje, sem `variante="linha"`. O botão "Ver estante completa" fica antes da fileira. Em `src/styles/global.css`, estender as regras de `.grade-livros .livro-card` (linha abaixo de 768 px e `.fio-card { margin-top: auto }` de 768 px em diante) para `.carrossel-estante .livro-card`, sem alterar `.pagina-estante`. Remover `.grade-livros.home-quatro` se ficar sem uso. Cores das setas da faixa clara em `contracts/visual.md` (depende de T012, T013).

**Checkpoint**: As três regiões usam o mesmo componente. Catálogo não mudou de grade.

---

## Phase 6: Polish

**Purpose**: A emenda visual e os portões.

- [ ] T015 [P] Colar a emenda de `contracts/visual.md` no fim de `design/design-spec.md`. Em `design/frontend.json`, na rota `home.referencias`, acrescentar `op3Desktop` e `op3Mobile` sem apagar as chaves da Opção A.
- [ ] T016 Confirmar que `src/pages/adocao.astro`, `src/middleware.ts`, `.github/workflows/` e `wrangler.jsonc` não têm diff. Rodar `npm run test`, `npm run typecheck`, `npm run lint` e `npm run build`. Se `CI=1 npm run test:e2e` cair com `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321`, liberar a porta e repetir. O ciclo só fecha com a suíte verde. Seguir `quickstart.md`.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: começa já.
- **Foundational (Phase 2)**: depois do setup. Bloqueia as histórias.
- **US1 (Phase 3)**: depois da fundação.
- **US2 (Phase 4)**: depois da US1, porque os dois editam `src/pages/index.astro`.
- **US3 (Phase 5)**: depois da US2, pelo mesmo arquivo e por `src/styles/global.css`.
- **Polish**: depois das três histórias.

### User Story Dependencies

- **US1 (P1)**: só depende da fundação. MVP.
- **US2 (P1)**: depende da US1 no arquivo da home. O teste da fileira não depende da estante.
- **US3 (P2)**: depende do componente da fundação e, neste checkout, de a home já não usar `home-quatro`.

### Within Each User Story

- Teste primeiro, vermelho, depois a implementação da fase.
- Seeds de que o teste depende vêm antes de rodar o e2e, na própria fase.

### Parallel Opportunities

- T002 e T003 (testes de unidade em arquivos diferentes).
- T008 pode ser escrito enquanto T007 edita SQL, mas o e2e só fica verde depois de T009.
- T012 (seed do livro) e o desenho do teste T013 são arquivos diferentes; T014 espera os dois.
- T015 pode acompanhar o fim de T014, em arquivos de design.

---

## Parallel Example: Foundational

```bash
# Juntos, arquivos diferentes:
Task: "T002 tests/unit/carrossel.test.ts"
Task: "T003 tests/unit/lista-adocao.test.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. T001
2. T002 a T006
3. T007 a T009
4. Parar e ver o cartaz, o deslize e a home sem a seção antiga.

### Incremental Delivery

1. Fundação pronta (componente ainda fora da home).
2. US1 entrega o cartaz.
3. US2 entrega a fileira de cães no mesmo componente.
4. US3 troca a grade de livros pelo mesmo componente.
5. T015 e T016 fecham design e portões.

### Parallel Team Strategy

Um checkout só. Não abrir worktree. Quem for o único implementador segue T001 → T016 em ordem, aproveitando o par T002/T003.

---

## Notes

- Commit sugerido ao fim de cada fase, em Conventional Commits, só na branch `008-destaque-carrossel`.
- Não criar migração. Não adicionar pacote. Não usar `style=` nem SVG em `data:`.
- `page.clock.fastForward` dispara cada timer uma vez: um passo de 5000 ms por chamada.
