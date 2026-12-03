# Tasks: Setas e loop contínuo dos carrosséis

**Input**: Design documents from `/specs/010-carrossel-setas-loop/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Pedidos na spec (FR-024). Cada história começa pelo teste que a prova.

**Organization**: O motor compartilhado fica na fundação, porque seta, vaga e loop usam o mesmo `ir(delta)`. As histórias acrescentam o que dá para ver e o teste que reprova se faltar.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode rodar em paralelo (outro arquivo, sem depender de tarefa incompleta)
- **[Story]**: [US1], [US2], [US3] nas fases de história

## Phase 1: Setup

**Purpose**: Não acrescentar ferramenta nenhuma ao projeto que já tem lint, typecheck, test, build e test:e2e.

- [X] T001 Confirmar que `package.json` não ganha dependência nem script; não editar `package-lock.json`, `.github/workflows/`, `deploy.yml`, `ci.yml` nem `wrangler.jsonc`

---

## Phase 2: Foundational

**Purpose**: Funções puras e o trilho por `transform`. Sem isto não há seta, vaga cheia nem volta contínua. Os testes de e2e antigos quebram de propósito até as fases seguintes os reescreverem.

**Independent check**: `npm run test -- tests/unit/carrossel.test.ts` verde. Ainda sem setas no DOM.

- [X] T002 Escrever em `tests/unit/carrossel.test.ts` os casos que falham antes de T003: `vagasEstante` (390→1, 767→1, 768→2, 1023→2, 1024→3, 1440→3), `vagasCaes` igual à tabela atual de `porPagina` (1024→2, 1199→2, 1200→3), `deveGirar` (4,3 verdadeiro; 3,3 falso; 2,3 falso), `indiceModulo` (-1,4 → 3), `arcoCurto(0,2,4) === 2` e `arcoCurto(3,0,4) === 1`, `passoPx(332,3,16) === 116` e `deslocamentoRepouso(3,3,100) === -600` conforme `contracts/carrossel.md`
- [X] T003 Implementar essas funções em `src/lib/carrossel.ts`. Manter `porPagina` com os limiares atuais (é a vaga dos cães). Apagar `paginas` e `indicePagina` se nenhum import restar, e apagar só os testes dessas duas funções no mesmo arquivo. Manter ordem, trecho, rótulo, intervalos e `deveAutomatizar`
- [X] T004 [P] Em `src/components/Carrossel.astro` e `src/pages/index.astro`, trocar o markup pelo de `contracts/carrossel.md`: palco, `data-vagas` (`estante`, `um`, `caes`), `data-rotulos` com JSON dos títulos/nomes, `data-rotulo-pontos`, trilho com `data-fase="assentado"`, grupo de pontos vazio e `hidden`. Não renderizar seta nem ponto no servidor
- [X] T005 [P] Em `src/styles/global.css`, aplicar o trilho de `contracts/carrossel.md` e as bases de `contracts/visual.md` que não são a seta: `overflow: hidden`, `transform: translateX(var(--deslocamento, 0px))`, gap 16 na faixa e 0 no cartaz, bases da estante (corte em 1024) e dos cães (corte em 1200), classe `.carrossel-animando` de 400 ms, `transition: none` em `prefers-reduced-motion`. Remover `.carrossel-folha`, `.carrossel-agrupado` e `scroll-snap` do carrossel da home
- [X] T006 Em `src/scripts/carrossel.ts`, substituir o agrupamento por folha pelo motor de `contracts/carrossel.md` (clones, `setProperty("--deslocamento")`, pontos, `setTimeout`, pausa, reduced-motion, `ResizeObserver`). Ainda sem criar as setas: teclado no trilho, ponto e timer já chamam `ir`. Proibido `innerHTML`, `style.cssText`, `setAttribute("style")` e SVG em `data:`

**Checkpoint**: Unidade verde. No browser, sem seta, a estante em 1024 mostra 3 livros inteiros e a volta ainda será coberta na US3.

---

## Phase 3: User Story 1 - Setas ao lado do trilho (Priority: P1)

**Goal**: Anterior e Próximo ao lado do conteúdo, nas três regiões que giram, nunca desabilitados, sem cobrir texto nem botão e sem desalinhar o cartaz.

**Independent Test**: Em 1440, 1024, 768 e 390, cada região que gira tem os dois botões com nome exato, alvo ≥ 44 px, centro vertical dentro do trilho e centro horizontal a ≤ 24 px da borda. Clique anda um item. Cartaz com um cão não tem seta. Cartaz e união dos cães inteiros diferem no máximo 1 px. A página não rola na horizontal.

- [X] T007 [US1] Em `tests/e2e/carrossel-loop.spec.ts`, criar os testes de seta (presença nas três regiões do seed, ausência com um só adotável no `.carrossel-destaque`, alvo ≥ 44, sem `disabled`, geometria e interseção vazia com `.titulo-livro`, `.preco`, `.autor`, `h3`, `.destaque-botoes` e `a.btn`, `scrollWidth` da página). Em `tests/e2e/carrossel-home.spec.ts`, no teste "layout alinhado sem barra nem controles antigos", trocar a contagem 0 de Anterior/Próximo e de `[data-carrossel-anterior]` / `[data-carrossel-proximo]` por contagem 3 na página; manter contagem 0 de Pausar movimentação, Continuar movimentação e `[data-carrossel-pausa]`
- [X] T008 [US1] Criar as setas em `src/scripts/carrossel.ts` (rótulo exato, `type="button"`, ordem Anterior / trilho / Próximo / pontos, clique chama `ir(±1)` e nunca põe `disabled`) e o CSS de `contracts/visual.md` em `src/styles/global.css` (48 px, creme, borda marinho, sombra 3×3 sem desfoque, hover dourado, foco marinho ou dourado no painel, nudge de 4 px abaixo de 768)

**Checkpoint**: O clique na seta anda um item. O alinhamento de 1 px continua.

---

## Phase 4: User Story 2 - Um cartão por passo e fileira cheia (Priority: P1)

**Goal**: Estante com 3 inteiros a partir de 1024 px, 2 em 768 e 1 em 390, em toda posição. Cães guardam 1 / 2 / 3 nos cortes 768 e 1200. O primeiro título muda um a um.

**Independent Test**: Com o seed de e2e, depois de cada Próximo na estante a contagem de `.livro-card` inteiros é 3 em 1024 e 1440, inclusive quando o primeiro é Dom Casmurro. Em 1024 a fileira de cães mostra 2. Menos itens do que vagas não mostra seta nem ponto.

- [X] T009 [US2] Reescrever em `tests/e2e/carrossel-home.spec.ts` a tabela de viewports para vagas separadas (estante 3 em 1024 e 1440; cães 2 em 1024) e os testes "estante página 2 em 1440 encosta nas bordas" e "seta direita na fileira de cães avança uma página": pontos "Mostrar a partir de …" (4 na estante), três livros inteiros encostados nas bordas também na janela que começa em Dom Casmurro, ArrowRight no trilho focado troca Rex por Nina em 1440 sem usar `scrollLeft` como posição. Acrescentar em `tests/e2e/carrossel-loop.spec.ts` o passo de um item na estante em 1024, 1440, 768 e 390
- [X] T010 [US2] Ajustar `src/styles/global.css` e `src/scripts/carrossel.ts` até T009 passar: base flex igual a `passoPx`, janela sempre cheia, cartão que não gira alinhado ao começo na largura normal (sem esticar). Não mudar `src/lib/impacto.ts`

**Checkpoint**: O print de 2 livros em 1024 px não reproduz. Cães em 1024 continuam 2.

---

## Phase 5: User Story 3 - Volta contínua (Priority: P1)

**Goal**: Do último ao primeiro o `m41` só diminui um passo enquanto `data-fase="animando"`. Do primeiro ao último só aumenta. O snap não troca os títulos visíveis. Clones fora da árvore. Menos movimento é instantâneo. Sem script, primeira janela e sem barra.

**Independent Test**: Amostrar `DOMMatrix.m41` no clique de Próximo na última posição da estante e de Anterior na primeira, e no cartaz (Rex → Nina → Rex). Sem JavaScript, `overflow-x` é `hidden` e não há `[data-carrossel-proximo]`.

- [X] T011 [US3] Em `tests/e2e/carrossel-loop.spec.ts`, implementar a amostra de `contracts/home.md`: durante `animando`, deltas com um só sinal e soma a um passo ± 4 px; depois de `assentado`, título e `aria-current` certos e títulos iguais aos do último quadro `animando`. Cobrir clique, Anterior, troca sozinha (relógio fake de 5000 e 6000 ms, com `resume` se a transição CSS não correr sob o relógio) e arrastar ≥ 40 px. Arrastar de 8 px não troca o livro. `reducedMotion: "reduce"` não adiciona `.carrossel-animando` e não troca sozinho. Clones com `inert`, `aria-hidden="true"`, sem `id`, e Tab a partir do trilho não foca descendente de `[data-clone="1"]`
- [X] T012 [US3] Em `src/scripts/carrossel.ts`, fechar o que T011 acusar: `transitionend` só do trilho e só `transform`, snap sem a classe de animação, `data-fase`, ids removidos nos clones, `inert`, arco mais curto no ponto. Em `tests/e2e/carrossel-home.spec.ts`, reescrever "fallback sem JavaScript na fileira de cães" (`overflow-x` `hidden`, sem exigir snap, sem seta, sem card cortado, link do Rex visível) e trocar `scrollLeft` em `avancarRelogioComDeslize`, "avanço automático desliza no cartaz e na fileira" e "fastForward 5000 avança fileira mas não troca cartaz" pela mudança do primeiro item visível. "só c1 publicado esconde pontos na fileira" também exige zero setas nessa fileira. "cartaz único adotável sem pontos Mostrar" também exige zero setas no cartaz

**Checkpoint**: A volta não rebobina. Pausar movimentação segue ausente. Hover e foco ainda seguram o timer (testes já existentes, agora lendo o item visível).

---

## Phase 6: Polish

**Purpose**: Referência visual e portões.

- [X] T013 [P] Colar a emenda de `contracts/visual.md` no fim de `design/design-spec.md` e atualizar `refinoCarrossel` em `design/frontend.json` (setas, vagas separadas, `semBotoes` só Pausar e Continuar). Não gerar PNG novo
- [X] T014 Rodar `npm run lint`, `npm run typecheck`, `npm run test` e `npm run build` na raiz do repo e corrigir só o que esses comandos apontarem nos arquivos desta feature
- [X] T015 Com a porta 4321 livre (não encerrar processo na 4400), rodar `CI=1 npm run test:e2e`. Se aparecer `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321`, liberar só essa porta e repetir. Axe sem `serious`/`critical` na home e em `/adocao`. Não mudar o megafone nem `/adocao`

---

## Phase 7: Correção ciclo 2 (CQ-013-f3c)

**Purpose**: Tester funcional aprovou; tester de front-end reprovou por foco das setas no painel (F1). Gate verde.

- [ ] T016 [US1] Em `src/styles/global.css` (~2894–2897), excluir `.carrossel-seta` de `.secao-painel .carrossel :focus-visible` (`:not(.carrossel-seta)`) **ou** repetir `outline: 3px solid var(--dourado); outline-offset: 2px` em `.secao-painel .carrossel-seta:focus-visible` **depois** da regra genérica, para pontos/trilho no painel continuarem com `--pessego` e setas com `--dourado` (emenda 2026-12-01, `contracts/visual.md` linhas 30–34, `design/design-spec.md`)
- [ ] T017 [P] [US1] Em `tests/e2e/carrossel-home.spec.ts` (ou `carrossel-loop.spec.ts`), regressão: com foco visível, `.carrossel-estante .carrossel-seta` → `outline-color` marinho `rgb(15, 42, 72)`; `.carrossel-caes` e `.carrossel-destaque` dentro de `.secao-painel` → dourado `rgb(234, 165, 38)`; largura 3 px e offset 2 px. Espelhar a medição de `seta-estilo.mjs` no painel (hoje só mede estante)
- [ ] T018 [P] Endurecer flakiness D1: no teste `estante com oito livros mostra um inteiro em 390` (~1029–1037), após `setViewportSize(360)` → `390`, aguardar com `expect.poll` ou `waitForFunction` que `assertEstanteUmInteiro` conte ≥ 1 antes do assert final (sem mudar o motor se o poll estabilizar)
- [ ] T019 Rodar `bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh /home/felipe/Documents/WebDev/dog-shelter-site /home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-013-f3c/ciclo2/gates-implementador`

**Checkpoint**: `seta-estilo.mjs` no painel devolve dourado no foco; tester de front-end F1 fecha; e2e sem flaky no retry da suíte.

---

## Dependencies

- T001 antes de tudo.
- T003 depende de T002. T006 depende de T003, T004 e T005.
- US1 (T007–T008) depende de T006.
- US2 (T009–T010) depende de T006. T007 e T009 editam os mesmos specs de e2e; T008 e T010 editam `global.css` e `carrossel.ts`. Não paralelizar esses pares.
- US3 (T011–T012) depende de T008 e T010 (a amostra usa a seta e a janela cheia).
- T013 pode paralelizar com T011. T014 e T015 por último.

## Parallel example

Depois de T003:

- T004 em `Carrossel.astro` / `index.astro`
- T005 em `global.css`

Não junto: T008 e T010.

## Implementation strategy

MVP verificável: fundação + US2 (três livros em 1024, um por passo). Em seguida US3 (a volta medida) e US1 (as setas), ou US1 logo após a fundação se o clique precisar existir para o teste de passo. A ordem de execução recomendada é T001 → T015 como estão numeradas: o motor entra na fundação, a seta em US1, a contagem em US2, a medida do loop em US3.

## Notes

- Não reabrir quem entra no cartaz, `/adocao`, admin, Gastos médicos, autenticação.
- Não imprimir `.dev.vars` nem o e-mail de bypass.
- Commit sugerido ao fim de cada fase, só se quem implementa for autorizado a commitar: `test(carrossel): cobre vagas e arco do loop`, `feat(carrossel): troca folha por trilho contínuo`, `feat(carrossel): põe setas ao lado do trilho`, `test(carrossel): mede a volta sem rebobinar`, `docs(design): emenda setas e vagas da estante`.
