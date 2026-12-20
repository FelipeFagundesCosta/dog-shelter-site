# Tasks: Ajustes de contato, admin e animais

**Input**: Design documents from `/specs/016-ajustes-contato-admin/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Pedidos pela spec e pelo item 3 (testes primeiro). Os arquivos `tests/e2e/cq020-*.spec.ts` e `tests/unit/instagram-url.test.ts` são aceitação protegida: o implementador NÃO os altera.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

**Purpose**: Confirmar branch e base; nada de scaffold novo

- [X] T001 Confirmar branch `016-ajustes-contato-admin` a partir de `4000c27`; não commitar na 015; não tocar workflows, wrangler, `.dev.vars`, porta 4400
- [X] T002 Rodar os testes protegidos CQ-020 e registrar o vermelho esperado antes de código de produção (já gravados pelo analista)

---

## Phase 2: Foundational

**Purpose**: Schema e helper que várias histórias usam

- [X] T003 Criar `migrations/0004_animais.sql` com `ALTER TABLE caes RENAME TO animais;` sem editar 0001–0003
- [X] T004 Criar `migrations/0005_transparencia_categorias.sql` recriando `transparencia_itens` com CHECK incluindo `transporte` e `hospedagem`, copiando dados e recriando `idx_transparencia_mes`
- [X] T005 [P] Criar `src/lib/instagram.ts` com `urlInstagram` conforme `contracts/publico.md`
- [X] T006 Trocar `FROM caes`/`INTO caes`/`UPDATE caes` por `animais` em `src/lib/caes.ts`, `src/lib/impacto.ts`, `src/lib/admin/resumo.ts`, páginas, `src/pages/sitemap.xml.ts`, `scripts/seed-e2e.sql`, `scripts/seed-exemplo.sql` e testes que executam SQL em `caes`
- [X] T007 Atualizar `scripts/seed-e2e.sql`: `instagram_url = '@caoquixote.exemplo'`

**Checkpoint**: migrations aplicam no D1 local; helper existe

---

## Phase 3: User Story 1 - Reservar pelo Instagram (P1)

**Goal**: CTAs de reserva e megafone no Instagram; WhatsApp só em contato e rodapé

**Independent Test**: ficha CQ-0001, home, estante, doar-livros; contato ainda tem wa.me

- [X] T008 [US1] Usar `urlInstagram` em `src/components/Cabecalho.astro`, `src/components/Rodape.astro` e `src/pages/contato.astro`; apagar funções locais
- [X] T009 [US1] Ficha `src/pages/catalogo/[codigo].astro`: reservar via Instagram, texto «Reservar pelo Instagram (sai do site)», aviso «Cite o código do livro na mensagem (DM).»; condição `instagram_url`, não WhatsApp
- [X] T010 [P] [US1] `src/components/LivroCard.astro`: `aria-label` cita Instagram; href já vem da página
- [X] T011 [US1] Home `src/pages/index.astro` e `src/pages/catalogo/index.astro`: `reservaHref` via Instagram
- [X] T012 [US1] Megafone em `src/pages/index.astro` e `src/pages/doar-livros.astro`: Instagram e «Chamar no Instagram (sai do site)»
- [X] T013 [US1] `src/components/ComoComprar.astro`: «Chame no Instagram para reservar e cite o código do livro»
- [X] T014 [US1] Atualizar `tests/e2e/catalogo.spec.ts` (reserva Instagram) e `tests/e2e/home-contato.spec.ts` (1 «Ainda não informado»)

**Checkpoint**: nenhum `wa.me` fora de contato e rodapé

---

## Phase 4: User Story 2 - Contato sem Endereço e Horário (P1)

**Goal**: tirar os dois cartões/itens públicos; admin e ponto de coleta ficam

**Independent Test**: `/contato` e rodapé da home; `/admin/configuracoes`; ficha com Como comprar

- [X] T015 [US2] Remover cartões Endereço e Horário de `src/pages/contato.astro`
- [X] T016 [US2] Remover itens Endereço e Horário do rodapé completo em `src/components/Rodape.astro`
- [X] T017 [US2] Confirmar que `src/pages/admin/configuracoes.astro` ainda edita os dois campos e que Como comprar mantém o ponto de coleta

---

## Phase 5: User Story 4 - Animais (P1) — antes do US3 de formulário nas rotas novas

**Goal**: rotas, textos e cartão; 404 nas rotas antigas

**Independent Test**: `/animais` 200, `/caes` 404, menu «Animais ajudados»

Nota: US3 depende das rotas `/admin/animais*` desta fase.

- [X] T018 [US4] Mover páginas públicas para `src/pages/animais/` e admin para `src/pages/admin/animais/`; apagar `src/pages/caes/` e `src/pages/admin/caes/`; sem redirect
- [X] T019 [US4] Renomear `src/components/CaoCard.astro` para `AnimalCard.astro` e atualizar imports; placeholder «foto do animal»; link `/animais/${slug}`
- [X] T020 [US4] Textos públicos: menu, h1, titles, descriptions, home, ficha, carrossel, sitemap, «Voltar à lista»; manter «Cão Quixote» e alt da ilustração
- [X] T021 [US4] Textos admin: menu `src/layouts/Admin.astro`, lista, novo, editar, excluir, «animais cadastrados»; resumos em `src/lib/caes.ts`; `auditoria.entidade` continua `cao`
- [X] T022 [US4] Atualizar e2e existentes só em rótulo/rota: `adocao.spec.ts`, `adocao-pagina.spec.ts`, `caes.spec.ts`, `home-contato.spec.ts`, `design-fidelity.spec.ts`, `admin-ux.spec.ts`, `admin-sair.spec.ts`, `equipe.spec.ts`, `cabecalho-opcao-i.spec.ts`, `botao-estante-cq019.spec.ts`, `cabecalho-disposicao-cq019c.spec.ts` (só string do menu), SQL `caes` → `animais` nos specs de carrossel
- [X] T023 [US4] Atualizar `tests/unit/resumo-painel.test.ts` para `FROM animais`

**Checkpoint**: `/caes` e `/admin/caes` 404

---

## Phase 6: User Story 3 - Erro ao cadastrar animal (P1)

**Goal**: 400 com mensagem; accept restrito; tetos no servidor

**Independent Test**: novo animal com GIF/txt; nome 81 chars

- [X] T024 [US3] Em `src/pages/admin/animais/novo.astro` e `[id].astro`: validar foto e tamanhos; `div.erros`; preservar valores; `accept` JPEG/PNG/WebP; texto «até 5 MB»; redirects `/admin/animais*`
- [X] T025 [US3] Registrar no relatório (não corrigir) o furo de tamanho do novo/editar livro: HTML maxlength no novo, servidor sem teto; edição sem maxlength

---

## Phase 7: User Story 5 - Autor maior (P2)

**Goal**: `.autor-ficha` maior e abaixo do h1

- [X] T026 [US5] Em `src/styles/global.css`, `.autor-ficha { font-size: clamp(1.5rem, 2.2vw, 2rem); }`

---

## Phase 8: User Story 6 - Transporte e Hospedagem (P2)

**Goal**: categorias novas no admin e nas barras

- [X] T027 [US6] `CATEGORIA_LABEL` em `src/lib/text.ts`; ordem e ícones em `src/components/BarrasMes.astro`; ícone `truck` em `src/components/Icone.astro` se ainda não existir; `hospedagem` usa `pin`
- [X] T028 [US6] POST `src/pages/admin/transparencia/index.astro`: categoria fora da lista → 400
- [X] T029 [US6] Atualizar `tests/unit/categoria-gastos-medicos.test.ts` e `tests/e2e/admin-categoria.spec.ts` (hoje espera 5 options)

---

## Phase 9: Polish

- [X] T030 Emenda CQ-020 em `design/design-spec.md`; rotas `/animais` e `/admin/animais` em `design/frontend.json`; PNG e `figma-fonte/` intactos
- [X] T031 Rodar lint, typecheck, test, build, test:e2e; se só falhar a folga pré-existente de `cabecalho-disposicao-cq019c` a 1024 rolado, registrar e não afrouxar o teste
- [X] T032 Não alterar os testes protegidos listados em `testes-protegidos.txt`

---

## Dependencies

- Phase 2 bloqueia as histórias (schema + helper + seed)
- US1 e US2 podem seguir após T005/T007
- US3 depende de US4 (rotas `/admin/animais`)
- US5 independente após setup
- US6 depende de T004
- Polish por último

## Implementation Strategy

MVP: US1 + US2 + US4 + US3. Depois autor e transparência. Testes protegidos são o alvo e não mudam.
