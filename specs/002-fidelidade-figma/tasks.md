# Tasks: Fidelidade estrita ao pôster vintage

> Emenda 2026-11-21 (`004-ajustes-visuais-adocao`): as tasks `[X]` abaixo são histórico. Onde citam o indicador "castrações pagas", o contrato vigente passou a ser "animais para adoção". Não refazer estas tasks.

**Input**: Design documents from `/specs/002-fidelidade-figma/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: obrigatórios (constituição e FR-033/FR-034). Unitário nasce junto da função. E2E de uma história só entra no mesmo commit em que a página correspondente passa a satisfazê-lo, para a suíte não ficar vermelha no meio.

**Organization**: uma fase por história, depois da fundação. Setup não cria projeto: o site da `001-site-v1` já existe.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode andar em paralelo (outro arquivo, sem depender de tarefa incompleta)
- **[Story]**: história da spec (US1…US9)
- Setup e fundação não levam história

## Path Conventions

Projeto único na raiz: `src/`, `tests/unit/`, `tests/e2e/`. Não criar pasta `frontend/` nem `backend/`.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: funções puras e ícones, sem ainda trocar o visual das páginas.

- [X] T001 [P] Criar `src/lib/capa.ts` com a paleta, o índice uint32 e a cor de título/autor de `data-model.md`, e `tests/unit/capa.test.ts` travando `CQ-0001` → `#284C7A`, `CQ-0002` → `#D35013`, `CQ-0003` → `#5E7A5A`, ouro com texto marinho e laranja com autor creme
- [X] T002 [P] Criar `src/lib/impacto.ts` com `porcentagem(parte, total)` (`Math.round`, total 0 devolve 0) e as SQL de indicadores, estante (4), cães (3) e mês descritas em `data-model.md`, mais `tests/unit/impacto.test.ts` para 20000/68000 → 29, 50000/80000 → 63 e total 0
- [X] T003 [P] Criar `src/components/Icone.astro` com os SVG do objeto `ICONS` e a pata preenchida de `design/figma-fonte/opcao-a-home-desktop.txt` (paw, book, heart, search, chat, filter, mega, check, x, menu, insta, mail, pin, clock, food, scissors, pill, sparkle, box, arrow). Propriedades: `nome`, `tamanho`, `cor` (token). Traço 2, `stroke="currentColor"`, `fill` só na pata. Sem pacote novo

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: tokens, primitivos e cartões compartilhados. Nenhuma história de página começa antes.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Acrescentar em `src/styles/global.css` os imports `@fontsource/nunito/800.css` e `@fontsource/alegreya/400-italic.css` e os tokens `--laranja-tinta: #a13c0d`, `--osso: #f7f7f2`, `--branco: #ffffff`, `--marinho-fundo: #0b2046`. Trocar `#fff` solto por `var(--branco)`. Implementar o reset e as classes da tabela "Primitivos" de `plan.md` (`.btn`, `.btn-prim`, `.btn-marinho`, `.btn-fantasma`, `.btn-perigo`, `.btn-bloco`, `.campo`, `.escolha`, `.tag`, `.tag-otimo`, `.tag-bom`, `.tag-marcas`, `.kicker`, `.marca-texto`, `.msg-ok`, `.msg-erro`, `.miolo`, `.fio`). Foco 3 px com offset 2 px. `h1` continua em caixa-alta
- [X] T005 Em `src/layouts/Publico.astro`, aceitar a prop `cheia`. Com ela, `main#conteudo` não usa `.container`. Sem ela, o miolo antigo permanece. Manter `lang`, title, description, Open Graph e o componente `Pular`
- [X] T006 [P] Reescrever `src/components/LivroCard.astro` no visual de `design/design-spec.md` seção 2 (card e linha mobile), usando `src/lib/capa.ts` quando não houver `capaUrl`. Botão Reservar só se receber `reservaHref`. Variante `linha` para a largura estreita. Alt da foto: `Capa do livro {titulo}`
- [X] T007 [P] Criar `src/components/CaoCard.astro` com placeholder "foto do cão" ou foto `object-fit: cover`, nome, tag omitida (não há chip "exemplo"), história, rótulo "O SEBO CUSTEOU" e o texto `custeado`. Sem valor em reais. Link para `/caes/{slug}`
- [X] T008 [P] Criar `src/components/BarrasMes.astro` que recebe o mês de `listarPorMes` e desenha o total Lilita e uma barra por categoria presente, na ordem de `data-model.md`, com `porcentagem`

**Checkpoint**: `npm run test` verde, incluindo capa e impacto. Páginas antigas ainda abrem.

---

## Phase 3: User Story 1 - Chegar e se orientar pelo pôster (Priority: P1) 🎯 MVP

**Goal**: faixa, navegação, hambúrguer e rodapé em toda página pública

**Independent Test**: `/contato` em 390 px (menu fechado ≤ 140 px, abre, Esc fecha) e em 1440 px (links e CTA visíveis, botão de menu oculto)

### Tests for User Story 1

- [X] T009 [US1] Criar `tests/e2e/design-fidelity.spec.ts` só com os casos de menu e de rolagem horizontal de `contracts/visual.md` para `/contato` (as outras rotas entram na fase de polimento). Viewport 390 e 1440 via `page.setViewportSize`

### Implementation for User Story 1

- [X] T010 [US1] Reescrever `src/components/Cabecalho.astro` conforme `contracts/navegacao.md`, com `#botao-menu`, `nav#menu-principal` e os hrefs da tabela. Criar `src/scripts/menu.ts` e importá-lo por `<script>` do componente (sem `is:inline`). Instagram e o texto do @ só se `instagram_url` existir; ler settings no cabeçalho
- [X] T011 [US1] Reescrever `src/components/Rodape.astro` conforme o contrato: omitir contato NULL, nunca escrever "Ainda não informado", sempre link "Doe via PIX" e Privacidade. Ano dinâmico

**Checkpoint**: o teste de T009 passa. O restante do e2e antigo ainda passa (os links `a[href]` da home continuam, porque o cabeçalho novo os tem no desktop padrão do Playwright, 1280 px)

---

## Phase 4: User Story 2 - Ler a home como o cartaz (Priority: P1)

**Goal**: `/` na ordem e com os dados derivados da spec

**Independent Test**: home da suíte mostra medicação no marca-texto, os seis hrefs, zero livros vendidos e não mostra "412"

### Implementation for User Story 2

- [X] T012 [US2] Reescrever `src/pages/index.astro` com `cheia`, na ordem de FR-007, textos fixos do hero e do megafone citados na spec, imagem `/brand/cao-lendo.webp` com `width="430"` `height="548"` e `fetchpriority="high"`. Consumir `src/lib/impacto.ts`, `LivroCard`, `CaoCard` e `BarrasMes`. Seção de doação: linhas dos settings ou o aviso exato "As orientações para doação de livros ainda serão publicadas pela equipe." Megafone com `wa.me` só se houver número. Cães em `scroll-snap` abaixo de 768 px, com um link-ponto por cão. Não usar `caixa-megafone.webp`
- [X] T013 [US2] Atualizar `tests/e2e/home-contato.spec.ts`: o marca-texto (pode manter a classe `causa` no grupo do hero) contém "alimentação", "castração", "medicação" e "cuidados"; não exigir a palavra "medicamentos". Os seis `a[href]` continuam visíveis. Contar "Ainda não informado" com `page.locator("main")`, ainda 4 vezes. A home não contém o texto "412" nem "3.480", e contém "livros vendidos" e "castrações pagas"

**Checkpoint**: `npx playwright test tests/e2e/home-contato.spec.ts tests/e2e/design-fidelity.spec.ts` verde, com o servidor de teste no ar ou via `npm run test:e2e` se não houver outro processo na porta 4321

---

## Phase 5: User Story 3 - Procurar um livro na estante (Priority: P1)

**Goal**: `/catalogo` e a ficha no visual do cartaz, com os parâmetros de hoje

**Independent Test**: busca `quixote`, preço 10–30 com `disponibilidade=todos`, reserva de CQ-0001, ausência de reserva em CQ-0002, gêneros romance e aventura

### Tests for User Story 3

- [X] T014 [P] [US3] Estender `tests/unit/catalogo.test.ts`: sem `ordem`, a SQL contém `ORDER BY numero DESC` e `LIMIT 24`; `ordem=preco_asc` contém `preco_centavos ASC`; `preco_desc` e `titulo` conforme `data-model.md`; valor desconhecido cai em `numero DESC`; `hrefPaginacao` preserva `ordem` se ela estiver nos parâmetros
- [X] T015 [P] [US3] Atualizar `tests/e2e/catalogo.spec.ts`: `input[name="genero"]` com values `todos`, `romance` e `aventura` no lugar de `select#genero`. O link de reserva da ficha casa `/Reservar no WhatsApp/` e contém "sai do site". Manter as asserções de `wa.me`, "Dom Casmurro", "Machado", "CQ-0001", o livro reservado sem link Reservar, o filtro de preço e o 404 de `CQ-9999`

### Implementation for User Story 3

- [X] T016 [US3] Em `src/lib/catalogo.ts`, acrescentar `ordem` a `FiltrosCatalogo` e `parseFiltros` (padrão `recentes`, desconhecido vira `recentes`) e trocar o `ORDER BY` de `montarQuery` pelas quatro cláusulas de `data-model.md`. Não mudar o restante do WHERE nem `ITENS_POR_PAGINA`
- [X] T017 [US3] Reescrever `src/pages/catalogo/index.astro` com `cheia`, conforme `contracts/catalogo.md` e a seção "Estante" de `plan.md`: busca pílula, `<details class="filtros">`, radios, três links de faixa, atalhos (Clássicos só se o gênero existir), `select name="ordem"` com `.campo`, grade 3/2/linhas, paginação em círculos, faixa "Como comprar", contagem real. Em ≥1024 px forçar o painel visível com `display: block !important`
- [X] T018 [US3] Reescrever `src/pages/catalogo/[codigo].astro` no visual de `contracts/visual.md` (ficha). Manter `buscarPorCodigo`, o 404 quando não publicado, `urlReserva` e a regra `podeReservar`. Título da página continua único

**Checkpoint**: `npm run test` e `npx playwright test tests/e2e/catalogo.spec.ts` verdes

---

## Phase 6: User Story 4 - Percorrer o restante do site público (Priority: P2)

**Goal**: ficha já feita na US3; cães, doação de livros, PIX, contato, transparência, privacidade e 404 na mesma língua

**Independent Test**: cada rota abre em 390 e 1440 sem rolagem horizontal; PIX conserva o vetor; contato mostra 4 "Ainda não informado" no `main`; transparência mostra junho de 2025 e 800

### Implementation for User Story 4

- [X] T019 [P] [US4] Reescrever `src/pages/caes/index.astro` e `src/pages/caes/[slug].astro` com `cheia` conforme `contracts/visual.md`. Lista só publicados. Ficha inexistente continua o rewrite de 404. CTAs "Ajude com PIX" e "Doe livros"
- [X] T020 [P] [US4] Reescrever `src/pages/doar-livros.astro` com `cheia`: cartão por linha de `doacao_passos`, caixas aceita/recusa, entrega, megafone. Conjunto incompleto: só o aviso já existente, que o teste e2e de desenvolvimento vazio conhece. Seed e2e tem uma linha: os textos "Passo 1", "Aceitos", "Recusados" e "Entrega" ficam visíveis
- [X] T021 [P] [US4] Reescrever `src/pages/doar.astro` sem mudar `#payload-pix`, o `img` "QR Code PIX da doação" nem `src/pages/doar/qr.ts`. Botão `#copiar-chave` com texto "Copiar código PIX". Em `src/scripts/copiar.ts`, sucesso grava "Copiado!" e o `catch` continua dando `select()` no campo. Incluir `BarrasMes` do mês mais recente. Não colocar a palavra `clipboard` em script inline
- [X] T022 [P] [US4] Reescrever `src/pages/contato.astro` no padrão de cartões do rodapé. "Ainda não informado" só no `main`. Links externos continuam com "sai do site" no texto
- [X] T023 [P] [US4] Reescrever `src/pages/transparencia.astro` com um cartão por mês e `BarrasMes` (ou a mesma marcação). Manter a frase "Os valores são lançados manualmente pela equipe a cada mês." e "Ainda não há lançamentos publicados." `mesAnoBr` continua no título do mês
- [X] T024 [P] [US4] Ajustar `src/pages/privacidade.astro` (coluna 720 px, kicker, mesmos parágrafos) e `src/pages/404.astro` (cão leitor `loading="lazy"`, "Ver a estante", "Voltar ao início", status 404). Sem `fetchpriority="high"`
- [X] T025 [US4] Atualizar `tests/e2e/doar-livros.spec.ts` para exigir os textos "Passo 1", "Aceitos", "Recusados" e "Entrega" visíveis, no lugar dos headings "Passos/Aceitos/Recusados/Entrega"

**Checkpoint**: `npx playwright test tests/e2e/doar-livros.spec.ts tests/e2e/doar-pix.spec.ts tests/e2e/caes.spec.ts tests/e2e/transparencia.spec.ts tests/e2e/home-contato.spec.ts` verde

---

## Phase 7: User Story 5 - Operar o painel com a mesma marca (Priority: P2)

**Goal**: login e todas as páginas `/admin/**` com pílula, campo e topo marinho

**Independent Test**: `tests/e2e/equipe.spec.ts` e `tests/e2e/admin-livros.spec.ts` verdes; botões da Equipe com classe `.btn*`

### Implementation for User Story 5

- [X] T026 [US5] Reescrever `src/layouts/Admin.astro`: topo marinho, logo 44 para `/admin`, `p` "PAINEL" (não é `h1`), e-mail da sessão, "Sair" `.btn-fantasma` com borda e texto `--pessego`. Lateral ≥1024 px com os seis links (sem "Início"); abaixo, `<details>` summary "Seções". O `h1` fica só no slot da página. Remover o `h1` atual do layout para não duplicar
- [X] T027 [P] [US5] Reescrever `src/pages/admin/login.astro`: cartão central raio 24 borda 2 px, `h1` "Entrar" (a caixa-alta vem do CSS), campos `.campo` com os mesmos `id`/`name`/`label` ("E-mail", "Senha"), botão `.btn-prim.btn-bloco` com nome acessível "Entrar", erro em `.msg-erro`
- [X] T028 [P] [US5] Aplicar `.campo`, `.btn-prim`, `.btn-fantasma`, `.btn-perigo`, `.msg-ok` e `.msg-erro` e a tabela descrita na spec em: `src/pages/admin/index.astro`, `src/pages/admin/livros/index.astro`, `src/pages/admin/livros/novo.astro`, `src/pages/admin/livros/[id].astro`, `src/pages/admin/livros/[id]/excluir.astro`, `src/pages/admin/caes/index.astro`, `src/pages/admin/caes/novo.astro`, `src/pages/admin/caes/[id].astro`, `src/pages/admin/caes/[id]/excluir.astro`, `src/pages/admin/transparencia/index.astro`, `src/pages/admin/configuracoes.astro`, `src/pages/admin/historico.astro`, `src/pages/admin/senha.astro`. Todo `select` com `.campo` e `appearance: none`. Não mudar `name`, `acao`, `csrf` nem as frases de erro
- [X] T029 [US5] Em `src/pages/admin/equipe/index.astro`, pôr classe em todos os botões: Criar `.btn-prim`, Desativar `.btn-perigo`, Reativar e Senha temporária `.btn-fantasma`. Manter os nomes acessíveis "Criar", "Desativar", "Reativar", "Senha temporária" e a frase "Não é possível desativar o último acesso ativo." Sucesso da senha temporária em `.msg-ok`

**Checkpoint**: `npx playwright test tests/e2e/equipe.spec.ts tests/e2e/admin-livros.spec.ts` verde

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: o teste de fidelidade completo, o seed de exemplo e os portões

- [X] T030 Estender `tests/e2e/design-fidelity.spec.ts` para todas as rotas, larguras, cores e famílias de `contracts/visual.md`. Normalizar `rgb()` para hex. Aceitar transparente e as cores de capa. Amostrar elementos visíveis (limite razoável, por exemplo os primeiros 200 de `body *`) para o teste terminar em menos de um minuto por rota. Em `/catalogo` a 1440 px, o link "A estante" tem `aria-current="page"`
- [ ] T031 [P] Opcional e recomendado: em `scripts/seed-exemplo.sql`, trocar `doacao_passos`, `doacao_aceitos` e `doacao_recusados` por três linhas cada, ainda marcadas "(exemplo)", para a home de `npm run dev:local` mostrar três cartões. Não editar `scripts/seed-e2e.sql`
- [X] T032 Rodar `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` e `npm run test:e2e`. Corrigir só o que esses comandos apontarem, sem afrouxar asserção. Confirmar no relatório do Lighthouse ≥ 0,90 nas quatro categorias de `/`, `/catalogo` e `/contato`

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (T001–T003) não depende de nada e pode ir em paralelo
- Fundação (T004–T008) depende do setup; T006–T008 dependem de T004 (classes) e T001/T003
- US1 depende da fundação (T004, T005)
- US2 depende de US1 (cabeçalho) e de T006–T008
- US3 depende de US1 e de T006; T016 antes de T017
- US4 depende de US1 e de T008; as páginas T019–T024 podem ir em paralelo
- US5 depende de T004; pode ir em paralelo com US4
- Polimento depende de US1–US5

### User Story Dependencies

- **US1**: depois da fundação. Não precisa da home nova
- **US2**: depois de US1
- **US3**: depois de US1. Independente da home
- **US4**: depois de US1. A ficha do livro já vem da US3; se US4 começar antes, não reeditar `[codigo].astro`
- **US5**: depois da fundação. Independente das histórias públicas, mas o polimento espera as cinco

### Parallel Opportunities

- T001, T002 e T003 juntos
- T006, T007 e T008 juntos, depois de T004
- T019–T024 juntos
- T027 e T028 juntos, depois de T026
- US5 em paralelo com US4

### Parallel Example: User Story 4

```bash
# depois de T008 e T010, arquivos diferentes:
# caes/index.astro + caes/[slug].astro
# doar-livros.astro
# doar.astro + copiar.ts
# contato.astro
# transparencia.astro
# privacidade.astro + 404.astro
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. T001–T008
2. T009–T011
3. Parar e olhar `/contato` em 390 e 1440 px

### Incremental Delivery

1. Fundação pronta
2. US1 casca → US2 home → US3 estante (as três P1)
3. US4 páginas restantes e US5 admin
4. T030–T032

### Commit sugerido (Conventional Commits, um por grupo verde)

1. `feat(visual): adiciona capa, impacto e ícones do pôster` (T001–T003)
2. `feat(visual): define tokens e primitivos da opção A` (T004–T008)
3. `feat(nav): troca a casca pública pelo menu do cartaz` (T009–T011)
4. `feat(home): remonta a página inicial no pôster` (T012–T013)
5. `feat(catalogo): aplica a estante e a ordenação opcional` (T014–T018)
6. `feat(paginas): redesenha cães, doação, PIX, contato e erro` (T019–T025)
7. `feat(admin): aplica a marca no painel e na equipe` (T026–T029)
8. `test(visual): cobre fidelidade de cor, fonte e menu` (T030–T032)

---

## Phase 9: Correção ciclo 2 (CQ-003)

**Purpose**: fechar os defeitos D1–D2 e F1–F17 do ciclo 1. O prompt do implementador em `.orquestracao/tarefas/CQ-003-fidelidade-figma/ciclo2/prompt-implementador.md` é a lista fechada. Não reabrir T001–T032.

**Independent Test**: `npm run test:e2e` com Lighthouse ≥ 0,90 nas quatro categorias de `/`, `/catalogo` e `/contato` na mesma execução; em 1440 px o painel do cão mede bem mais que 32 px e todo "Doe via PIX" tem `href="/doar"`.

- [X] T033 [US1] Em `src/styles/global.css`, esconder `#menu-principal:not(.aberto)` abaixo de 1024 px sem a classe `js`. Criar `public/menu-sem-js.css` e ligá-lo só no `<noscript>` de `src/layouts/Publico.astro`. Manter abrir/fechar, Esc e `aria-expanded` em `src/scripts/menu.ts`
- [X] T034 [US2] Corrigir o hero (F1), a capa do cartão (F2), a linha mobile na home e na estante (F3), o megafone (F4), a grade de transparência e o `href="/doar"` (F7/F10/D2) e o ritmo das seções (F11) conforme a seção "Correção ciclo 2" de `plan.md`
- [X] T035 [US3] "Como comprar" em três colunas (F5), rodapé compacto só em `/catalogo` (F6), gap 31 px (F11), H1 interno 88 px (F13) e "Ordenar" na linha dos atalhos (F16)
- [X] T036 [US4] Cartões de passo e caixas aceita/recusa em `src/pages/doar-livros.astro` sem atributo `style` (F9). Em `src/scripts/copiar.ts` e `src/pages/doar.astro`, ícone check e `aria-live` sem apagar o botão com `textContent` (F17)
- [X] T037 [US5] `class="btn btn-perigo"` no Excluir de `src/pages/admin/transparencia/index.astro` e `class="campo"` em toda `textarea` de configurações e de cão (novo e edição). Borda do `.cao-card` em 1,5 px (F8, F14)
- [X] T038 Acrescentar asserções de regressão (todo "Doe via PIX" com `href="/doar"`, frase do hero, painel largo em 1440, linha de livro em 390) e rodar `npm run test:e2e` até o Lighthouse passar. Não baixar o limiar de 0,90

---

## Phase 10: Correção CQ-003-retomada ciclo 2

**Purpose**: fechar D1–D5 e F1–F16 do ciclo 1 da retomada (`2f5a157`). O prompt em `/home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-003-retomada/ciclo2/prompt-implementador.md` é a lista fechada. Não reabrir T001–T038.

**Independent Test**: em 1440 px a ficha sem foto tem proporção perto de 1 / 1,35, o quarto livro da home de exemplo não sai da viewport, o CTA do cabeçalho é branco sobre laranja e o botão do PIX copia o BR Code.

- [x] T039 [US3] Proporção 1 / 1,35 em `.ficha-capa` (div e img) e H1 da ficha em 52 px em ≥1200 px. Tirar `min-height: 320px`
- [x] T040 [US2] `min-width: 0` na grade, botão "Reservar" compacto com "sai do site" só no `aria-label`, painel do hero 600×padding 24 depois da regra base, H1 do hero 38 / 56 / 84 px, megafone sem fundo pêssego, cartões de passo e caixas aceita/recusa na home
- [x] T041 [US1] `#menu-principal a.nav-cta` branco 19 px padding 15×26. `a { text-decoration: none }`
- [x] T042 [US4] Placeholder do cão sem atributo `style`. H1 do detalhe em 52 px. Cartão PIX borda 2 raio 24, payload visível e copiado. Numeral 34 / 48 / 64 px. "Como comprar" na largura do miolo
- [x] T043 [US5] H1 do admin e do login em 44 px em ≥1200 px. `btn btn-perigo` nos links Excluir da edição. Login vazio com `.msg-erro` e borda `--laranja-tinta`, sem balão nativo e sem editar `src/lib/auth/**`
- [x] T044 [US3] Títulos de filtro do catálogo deixam de ser `h3`. Asserções de regressão em `tests/e2e/` (proporção da capa, CTA, megafone, payload com `toHaveValue`, numeral em 390, login vazio). `npm run test:e2e` verde, Lighthouse ≥ 0,90

---

## Phase 11: Correção CQ-004 (fidelidade residual)

**Purpose**: fechar as sete divergências do ciclo 2 da retomada (HEAD `fd4999b`). O prompt em `/home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-004-fidelidade-residual/ciclo1/prompt-implementador.md` repete a lista fechada. Não reabrir T001–T044 e não desmarcar tarefa concluída.

**Independent Test**: `npm run test:e2e` verde e Lighthouse ≥ 0,90 em `/`, `/catalogo` e `/contato`. Em 1440 px o cão do hero mede 430×548 e o autor em `/catalogo/CQ-0002` está a 19 px peso 700. Em 390 px a capa da linha mede 72×104 com o título a 12 px e o autor da capa invisível.

### User Story 6 — autor, cão, capa mobile e título da ficha (P1)

- [X] T045 [US6] Em `tests/e2e/design-fidelity.spec.ts`, acrescentar os quatro casos da tabela "Testes" de `plan.md` (autor em `/catalogo/CQ-0002`, título da ficha em `/catalogo/CQ-0001`, cão em `/` a 1440, capa da linha em `/catalogo` a 390). Rodar esse arquivo e confirmar que falham antes do CSS
- [X] T046 [US6] Em `src/styles/global.css`, depois do bloco do autor da ficha, declarar `.capa-poster.capa-idx-1 .capa-autor` e `.capa-poster.capa-idx-7 .capa-autor` juntos com `font-size: 19px` e `font-weight: 700`, conforme a seção "Correção CQ-004" de `plan.md`. Não editar `src/lib/capa.ts` nem `tests/unit/capa.test.ts`
- [X] T047 [US6] No mesmo `src/styles/global.css`, trocar o `width`/`height: auto` de `.hero-painel img` dentro de `@media (min-width: 1200px)` por `width: 430px`, `height: auto`, `aspect-ratio: 430 / 548`, `max-width: 100%` e `max-height: none`. Não editar `public/brand/cao-lendo.webp` nem o bloco de 767 px do painel
- [X] T048 [US6] No bloco `@media (max-width: 767px)` de `src/styles/global.css`, pôr padding 8 px, `overflow: hidden` e `justify-content: flex-end` em `.grade-livros .livro-card .capa-poster`; título a 12 px Lilita, peso 400, `uppercase`; `.capa-autor` com `display: none`. Não esconder `p.autor`
- [X] T049 [US6] Substituir `.ficha-capa.capa-poster .capa-titulo` em `src/styles/global.css` pela regra com `var(--fonte-titulo)`, `1.875rem`, peso 400, `line-height: 0.95` e `text-transform: uppercase`. Em `design/design-spec.md`, acrescentar o desvio 5, a frase do autor a 19 px, o miolo da linha mobile e a frase do título na ficha. Não editar PNG

### User Story 7 — recuo do tablet e largura do cartão (P2)

- [X] T050 [US7] Em `tests/e2e/design-fidelity.spec.ts`, afirmar `padding-left` 40 px em `.barra-nav` e no miolo em 768 px, e largura 282 ± 1 do `.livro-card` em `/catalogo` a 1440 px, mais ausência de rolagem horizontal
- [X] T051 [US7] Em `src/styles/global.css`, depois da regra de 1024 px de `.barra-nav`, acrescentar `@media (min-width: 768px) and (max-width: 1023px)` com `padding-inline: 40px`. Não editar `.faixa-topo` nem `src/components/Cabecalho.astro`
- [X] T052 [US7] Em `src/styles/global.css`, dentro de `@media (min-width: 1200px)`, limitar `.pagina-estante .grade-livros .livro-card` a `max-width: 282px`, `width: 100%` e `justify-self: start`. Não alterar `.grade-livros.home-quatro`

### User Story 8 — descrição da entrada (P3)

- [X] T053 [US8] Em `tests/e2e/design-fidelity.spec.ts`, abrir `/admin/login` e exigir `meta[name=description]` e `meta[property=og:title]` com os textos da FR-040, mais `meta[name=robots]` contendo `noindex`
- [X] T054 [US8] Em `src/pages/admin/login.astro`, acrescentar description, `og:title`, `og:description`, `og:locale`, `og:image` e `og:url` como na seção 7 de `plan.md`. Manter `noindex`, os `id` dos campos e as frases de erro. Não editar `src/layouts/Admin.astro`

### Fecho

- [X] T055 Rodar `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` e `npm run test:e2e`. Corrigir só o que falhar, sem afrouxar asserção e sem baixar o Lighthouse de 0,90. Não adicionar dependência

**Ordem**: T045 antes de T046–T049 (o teste novo falha primeiro). T050 antes de T051–T052. T053 antes de T054. T046–T052 editam `src/styles/global.css` em sequência, nunca em paralelo. T055 por último.

**Commits sugeridos** (só na branch `002-fidelidade-figma`):

1. `test(e2e): cobre contraste, cão, capa mobile e título da ficha` (T045)
2. `fix(a11y): autor das capas laranja em 19px negrito` (T046)
3. `fix(style): desenha o cão do hero a 430 por 548` (T047)
4. `fix(style): capa da linha mobile só com o título` (T048, CSS)
5. `fix(style): título da capa na ficha em Lilita` e `docs(design): registra o desvio do autor laranja` (T049; se o hook exigir um assunto só, um commit `fix(style): título da ficha e desvio do autor`)
6. `test(e2e): cobre recuo do tablet e largura do cartão` (T050)
7. `fix(style): alinha a barra no tablet e limita o cartão` (T051–T052)
8. `test(e2e): exige descrição e Open Graph no login` (T053)
9. `fix(seo): descreve a entrada do painel` (T054)
10. `test: confirma os portões da fidelidade residual` (T055, só se houver ajuste)

---

## Phase 12: Correção CQ-004 ciclo 2

**Purpose**: fechar D1/F1, D2/F2 e F3–F4 do ciclo 1 (HEAD `c35b690`). O prompt em `/home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-004-fidelidade-residual/ciclo2/prompt-implementador.md` repete a lista fechada. Não reabrir T001–T055. F5 (botão Reservar com letra a 200%) fica de fora: não mexer em `overflow-x` de `html` nem de `body`.

**Independent Test**: em 768 px o grito do megafone mede 24 px e o cabeçalho da estante tem `padding-left` 40 px; em 390 px o título da linha continua 12 px dentro da capa; em 1440 px o círculo atual da paginação está a 16 px. `npm run test:e2e` verde e Lighthouse ≥ 0,90 em `/`, `/catalogo` e `/contato`.

- [X] T056 Em `tests/e2e/design-fidelity.spec.ts`, acrescentar os sete casos da tabela "Testes" da seção "Correção CQ-004 ciclo 2" de `plan.md` (grito 24/22/40 px, recuo do `.estante-cabecalho` nas três larguras, número da paginação a 16 px). Não afrouxar o teste "capa linha mobile catalogo 390". Não afirmar contraste do título de 12 px nem do grito em 390 px
- [X] T057 [US2] Em `src/styles/global.css`, depois da regra base de `.megafone-box .marca-texto.grito`, acrescentar `@media (min-width: 768px) and (max-width: 1199px)` com `font-size: 24px`. Não alterar `1.375rem`, nem `font-weight: 400`, nem o `2.5rem` de ≥1200 px
- [X] T058 [US3] No mesmo arquivo, trocar `.estante-cabecalho { padding: 32px 0 24px }` por `padding-block: 48px 32px`. Acrescentar `font-size: 16px` em `.paginacao-circulos a, .paginacao-circulos span`. Não editar `.estante-corpo`, `.pagina-estante` nem `src/pages/catalogo/index.astro`
- [X] T059 Em `design/design-spec.md`, registrar o desvio aceito 6 com o texto da seção "Correção CQ-004 ciclo 2" de `plan.md` (parágrafo da capa, linha mobile e item 6). Completar a ressalva de `#B8460F` sobre pêssego: 3,64:1 para texto grande (≥ 19 px negrito ou ≥ 24 px regular). Não editar PNG nem `design/frontend.json`. Não mudar o CSS do título de 12 px
- [X] T060 Rodar os cinco portões com `bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh /home/felipe/Documents/WebDev/dog-shelter-site /home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-004-fidelidade-residual/ciclo2/gates-implementador`. Corrigir só o que falhar, sem afrouxar asserção e sem baixar o Lighthouse de 0,90. Não adicionar dependência

**Ordem**: T056 antes de T057–T058 (o teste novo falha primeiro). T057 e T058 editam `src/styles/global.css` em sequência, nunca em paralelo. T059 não altera medida de caixa. T060 por último.

**Commits sugeridos** (só na branch `002-fidelidade-figma`):

1. `test(e2e): cobre grito no tablet, recuo da estante e paginação` (T056)
2. `fix(a11y): grito do megafone a 24px entre 768 e 1199` (T057)
3. `fix(style): recua o cabeçalho da estante e fixa a paginação em 16px` (T058)
4. `docs(design): registra o desvio do título de 12px na linha` (T059)
5. `test: confirma os portões do ciclo 2` (T060, só se houver ajuste)

---

## Phase 13: Correção CQ-004 retomada ciclo 2

**Purpose**: fechar D1/F1 (título cortado na capa da linha em 390 px) e F2 (botão nativo de arquivo) do ciclo 1 (HEAD `6199d13`). O prompt em `/home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-004-retomada/ciclo2/prompt-implementador.md` repete a lista fechada. Não reabrir T001–T060. A falha `SQLITE_BUSY` / `ERR_CONNECTION_REFUSED` do harness não é defeito de produto.

**Independent Test**: em 390 px, cada glifo de "A Moreninha (exemplo)" e de "A Cartomante (exemplo)" cabe na capa de 72×104, que continua a 12 px. Em `/admin/livros/novo` o texto visível do arquivo é a pílula "Escolher arquivo", e `#capa` ainda recebe arquivo. `npm run test:e2e` verde e Lighthouse ≥ 0,90 em `/`, `/catalogo` e `/contato`.

- [X] T061 Em `tests/e2e/design-fidelity.spec.ts`, acrescentar a medição de glifos da seção "Testes" de "Correção CQ-004 retomada ciclo 2" em `plan.md` (as duas frases, em `/` e em `/catalogo`, a 390 px). Não afrouxar "capa linha mobile catalogo 390". Não editar `scripts/seed-e2e.sql`
- [X] T062 No bloco `@media (max-width: 767px)` de `.grade-livros .livro-card .capa-poster .capa-titulo` em `src/styles/global.css`, acrescentar `overflow-wrap: anywhere`, `min-width: 0` e `max-width: 100%`. Não mudar 12 px, peso 400, cor, caixa-alta, padding, raio, 72×104 nem `overflow: hidden`
- [X] T063 No mesmo spec e2e, acrescentar o teste do botão de arquivo da seção "Testes" do plano (quatro rotas, pílula "Escolher arquivo", `#capa` ainda aceita arquivo). Usar `EMAIL_ADMIN` e `SENHA_ADMIN` já do arquivo. Não enviar o formulário
- [X] T064 Esconder `input[type="file"].campo` e mostrar `label.btn.btn-marinho.arquivo-acao` com o texto "Escolher arquivo" nas quatro páginas e no CSS, como a seção 2 do plano. Conservar `id`, `name` e `accept`. No `<style>` de `src/pages/admin/livros/novo.astro`, impedir que `form label { display: block }` estique a pílula. Não acrescentar script
- [X] T065 Rodar os cinco portões com `bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh /home/felipe/Documents/WebDev/dog-shelter-site /home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-004-retomada/ciclo2/gates-implementador`. A porta 4321 livre antes e depois. Corrigir só asserção que falhar, sem afrouxar e sem baixar o Lighthouse de 0,90. Não adicionar dependência

**Ordem**: T061 antes de T062. T063 antes de T064. T062 e T064 editam `src/styles/global.css` em sequência, nunca em paralelo. T061 e T063 editam o mesmo spec e2e em sequência. T065 por último.

**Commits sugeridos** (só na branch `002-fidelidade-figma`):

1. `test(e2e): exige o título inteiro na capa da linha` (T061)
2. `fix(style): quebra o título largo na capa da linha` (T062)
3. `test(e2e): exige a pílula de arquivo no painel` (T063)
4. `fix(style): troca o botão nativo de arquivo por pílula` (T064)
5. `test: confirma os portões da retomada` (T065, só se houver ajuste)

---

## Phase 14: Correção CQ-006 — pílula de arquivo

**Purpose**: fechar as duas divergências maiores que restaram no HEAD `b9805be` (pílula esticada em `/admin/livros/novo` e texto visível `ESCOLHER ARQUIVO` nas quatro rotas). O prompt em `/home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-006-fidelidade-admin-arquivo/ciclo1/prompt-implementador.md` repete a lista fechada. Não reabrir T001–T065. A falha `ERR_CONNECTION_REFUSED` do harness não é defeito de produto.

**Independent Test**: nas quatro rotas de upload e nas larguras 390, 768 e 1440, o texto visível de `label.arquivo-acao` é `Escolher arquivo` (`text-transform` `none` e `innerText`). Em `/admin/livros/novo` a pílula é `inline-flex` e mais estreita que `#titulo`. `#capa` ainda recebe arquivo. `npm run test:e2e` verde e Lighthouse ≥ 0,90 em `/`, `/catalogo` e `/contato`.

- [X] T066 [US9] Em `tests/e2e/design-fidelity.spec.ts`, estender o teste `pilula de arquivo no painel admin` com os casos da seção "Testes" de "Correção CQ-006" em `plan.md` (quatro rotas, três larguras, `innerText`, `text-transform`, `display`, `margin-top`, largura menor que `#titulo` só no livro novo, rótulo de campo em caixa-alta, foco visível e um arquivo em `#capa`). Não afrouxar asserção existente. Não editar `scripts/seed-e2e.sql`. Não enviar o formulário
- [X] T067 [US9] Em `src/styles/global.css`, logo depois de `input[type="file"].campo:focus-visible + label.arquivo-acao`, acrescentar `label.arquivo-acao { text-transform: none; }` e nada mais nessa regra. Não alterar o `text-transform: uppercase` de `label`
- [X] T068 [US9] Em `src/pages/admin/livros/novo.astro`, no `<style>`, trocar o seletor `label.arquivo-acao` por `form label.arquivo-acao`, mantendo `display: inline-flex`, `width: auto`, `max-width: none` e `margin-top: 0`. Não apagar `form label { display: block; margin-top: 1rem; }`. Não copiar esse `<style>` para as outras três páginas. Não mudar o HTML
- [X] T069 Rodar os cinco portões com `bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh /home/felipe/Documents/WebDev/dog-shelter-site /home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-006-fidelidade-admin-arquivo/ciclo1/gates-implementador`. A porta 4321 livre antes e depois. Se aparecer `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321`, liberar a porta e rodar de novo. Corrigir só asserção que falhar, sem afrouxar e sem baixar o Lighthouse de 0,90. Não adicionar dependência

**Ordem**: T066 antes de T067 e de T068 (o teste novo falha primeiro). T067 e T068 editam arquivos diferentes e podem ir em sequência; não os misturar no mesmo commit. T069 por último, com a suíte verde.

**Commits sugeridos** (só na branch `002-fidelidade-figma`):

1. `test(e2e): mede display, largura e texto visível da pílula` (T066)
2. `fix(style): tira a caixa-alta da pílula de arquivo` (T067)
3. `fix(style): impede a pílula de esticar em livro novo` (T068)
4. `test: confirma os portões da pílula de arquivo` (T069, só se houver ajuste)

**Retomada ciclo 2** (ver `plan.md`, «Retomada CQ-006, ciclo 2»): T066–T069 permanecem `[X]`. Não criar T070. A reprovação do ciclo 1 da retomada não é defeito de pílula: o harness fotografou `5cee165`, que já contém estas tasks, e `git rev-list --count 5cee165..HEAD` ficou 0. Tester, tester de front-end e `gates.sh` tinham aprovado. Não editar `src/` nem `tests/` por causa dessa reprovação.

---

## Notes

- Não adicionar dependência. Não editar `migrations/`, `src/lib/auth/**`, `src/middleware.ts`, `src/lib/pix.ts`, `package.json`, CI ou seeds e2e.
- Nomes acessíveis que os testes digitam não mudam: "Entrar", "E-mail", "Senha", "Nome", "Senha inicial", "Criar", "Desativar", "Pular para o conteúdo".
- Medidas que a design-spec não dá para o tablet estão em `plan.md` (escala intermediária). Não inventar outra.
