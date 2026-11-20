# Tasks: Site v1 do Cão Quixote

**Input**: Design documents from `/specs/001-site-v1/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: obrigatórios pela constituição (Vitest e Playwright). Escrever o teste da história antes da página correspondente e vê-lo falhar uma vez.

**Organization**: uma fase por história, para cada uma poder ser testada sozinha depois da fundação.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode andar em paralelo (outro arquivo, sem depender de tarefa incompleta)
- **[Story]**: história da spec (US1…US8)
- Setup e fundação não levam história

## Path Conventions

Projeto único na raiz: `src/`, `tests/unit/`, `tests/e2e/`, `migrations/`, `public/`.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: projeto Astro 5 no Node 20.19, sem código de página ainda

- [X] T001 Criar `package.json` com `engines.node` `>=20.19.0` e os scripts de plan.md (Testing); instalar as versões pinadas de plan.md (Technical Context); commitar `package-lock.json`
- [X] T002 [P] Gravar `.nvmrc` com `20` e trocar `node-version` em `.github/workflows/ci.yml` para `"20.19"`
- [X] T003 [P] Criar `astro.config.mjs`, `tsconfig.json` com `strict` e `src/env.d.ts` conforme plan.md (Architecture)
- [X] T004 [P] Criar `wrangler.jsonc`, `public/.assetsignore`, `.dev.vars.example` e `.env.example`; acrescentar `.wrangler/` e `.dev.vars` ao `.gitignore`
- [X] T005 [P] Criar `eslint.config.js` e a config do Prettier de forma que `npm run lint` seja `eslint . --max-warnings 0 && prettier --check .`
- [X] T006 [P] Criar `vitest.config.ts` incluindo `tests/unit/**/*.test.ts`
- [X] T007 [P] Criar `playwright.config.ts` com o `webServer` de plan.md (Testing), porta 4321, `globalSetup` em `tests/e2e/global-setup.ts`
- [X] T008 [P] Copiar e otimizar os quatro arquivos de marca listados em plan.md (Visual design) de `~/Documents/WebDev/_brand/cao-quixote/` para `public/brand/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: banco, senha, sessão, layout e seed. Nenhuma história começa antes disto.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T009 Criar `migrations/0001_init.sql` com as tabelas, checks, índices, linha `site_settings` id=1 e `sequencias` de data-model.md
- [X] T010 Criar `src/lib/db.ts` expondo `env.DB` a partir de `Astro.locals.runtime`
- [X] T011 [P] Criar `src/lib/text.ts` e `tests/unit/text.test.ts` para `norm`, centavos e data em pt-BR no fuso de Brasília
- [X] T012 [P] Criar `src/lib/auth/password.ts` e `tests/unit/password.test.ts` com as constantes de contracts/auth.md
- [X] T013 [P] Criar `src/lib/auth/session.ts` e `tests/unit/session.test.ts` para id, hash e expiração de 12 horas
- [X] T014 [P] Criar `src/lib/auth/csrf.ts` e `tests/unit/csrf.test.ts` para comparação em tempo constante
- [X] T015 [P] Criar `src/lib/auth/rate-limit.ts` e `tests/unit/rate-limit.test.ts` para 5 falhas por e-mail e 20 por IP
- [X] T016 [P] Criar `src/lib/pix.ts` e `tests/unit/pix.test.ts` travando o vetor de contracts/pix.md e a ausência da tag 54
- [X] T017 [P] Criar `src/lib/whatsapp.ts` e `tests/unit/whatsapp.test.ts` para a URL `wa.me` e a mensagem de contracts/http.md
- [X] T018 [P] Criar `src/lib/auditoria.ts` com `registrar` recebendo o batch do D1, sem gravar senha, hash ou token
- [X] T019 Criar `src/middleware.ts` com os cabeçalhos de contracts/http.md, carga da sessão e cache só quando `AMBIENTE=producao`; a decisão de cachear fica numa função pura coberta por `tests/unit/cache.test.ts`
- [X] T020 [P] Criar `src/styles/global.css` com os tokens e as regras de contraste de plan.md (Visual design)
- [X] T021 Criar `src/layouts/Publico.astro`, `src/components/Cabecalho.astro`, `src/components/Rodape.astro` e `src/components/Pular.astro`, importando `@fontsource/lilita-one`, `@fontsource/alegreya` e `@fontsource/nunito`, com `<title>`, meta description e Open Graph de contracts/http.md em cada página que usa o layout
- [X] T022 [P] Criar `src/layouts/Admin.astro` com `no-store` e sem link no menu público
- [X] T023 Criar `scripts/seed-admin.mjs` conforme contracts/auth.md, reutilizando `src/lib/auth/password.ts`
- [X] T024 [P] Criar `src/pages/404.astro` com um `h1` e link para `/`
- [X] T025 Criar `tests/e2e/global-setup.ts` rodando `wrangler d1 migrations apply DB --local --persist-to .wrangler/state` e o seed local

**Checkpoint**: `npm run test` verde nos unitários; `wrangler d1 migrations apply DB --local --persist-to .wrangler/state` aplica no D1 local

---

## Phase 3: User Story 1 - Conhecer o sebo e falar com a equipe (Priority: P1) 🎯 MVP

**Goal**: home, contato e privacidade no pôster vintage, sem dado inventado

**Independent Test**: abrir `/` e `/contato` com settings vazios e ver a causa, os caminhos e "Ainda não informado"

### Tests for User Story 1

- [X] T026 [P] [US1] Criar `tests/e2e/home-contato.spec.ts` cobrindo `lang`, um `h1`, menu, contato vazio, e axe sem serious/critical em `/`, `/contato`, `/doar-livros`, `/doar`, `/catalogo`, `/caes`, `/transparencia`, `/privacidade` e `/admin/login`

### Implementation for User Story 1

- [X] T027 [US1] Criar `src/lib/settings.ts` lendo o singleton e tratando NULL como ausente
- [X] T028 [US1] Criar `src/pages/index.astro` com a frase da causa, `public/brand/cao-lendo.webp`, `public/brand/caixa-megafone.webp` e os links do menu, conferindo os quadros da opção A em https://www.figma.com/design/K5SVw2Vrg47VprsiseJOzk
- [X] T029 [US1] Criar `src/pages/contato.astro` com WhatsApp, Instagram, e-mail, endereço e horário
- [X] T030 [US1] Criar `src/pages/privacidade.astro` com o texto de FR-031
- [X] T031 [US1] Criar `src/pages/robots.txt.ts` e `src/pages/sitemap.xml.ts` com as URLs públicas estáticas e `Disallow: /admin`

**Checkpoint**: User Story 1 testável com o catálogo ainda vazio

---

## Phase 4: User Story 2 - Achar um livro e reservar pelo WhatsApp (Priority: P1)

**Goal**: catálogo com busca, filtros, ficha e link Reservar que não grava status

**Independent Test**: com livros semeados, buscar, filtrar, abrir a ficha e conferir o `href` do WhatsApp

### Tests for User Story 2

- [X] T032 [P] [US2] Criar `tests/unit/catalogo.test.ts` para busca sem acento, E dos filtros, página de 24 e padrão `disponivel`
- [X] T033 [P] [US2] Criar `tests/e2e/catalogo.spec.ts` para busca, filtro de preço, Reservar com título/autor/código, e ausência do botão quando reservado ou sem WhatsApp

### Implementation for User Story 2

- [X] T034 [US2] Criar `src/lib/catalogo.ts` com a query de contracts/http.md
- [X] T035 [P] [US2] Criar `src/components/LivroCard.astro` e `src/components/EstadoVazio.astro`
- [X] T036 [US2] Criar `src/pages/catalogo/index.astro`
- [X] T037 [US2] Criar `src/pages/catalogo/[codigo].astro` com 404 para rascunho ou código inexistente
- [X] T038 [US2] Incluir em `src/pages/sitemap.xml.ts` as fichas de livros publicados

**Checkpoint**: catálogo público funciona com dados inseridos direto no D1, sem o painel

---

## Phase 5: User Story 3 - Equipe mantém o catálogo (Priority: P1)

**Goal**: login, CRUD de livros, capa no R2, status e exclusão confirmada

**Independent Test**: entrar, publicar um livro, vê-lo em `/catalogo`, marcar reservado e ver o GET seguinte sem Reservar

### Tests for User Story 3

- [X] T039 [P] [US3] Criar `tests/e2e/admin-livros.spec.ts` para a frase "E-mail ou senha inválidos.", redirect anônimo, POST sem `csrf` respondendo 403, criação com `tests/fixtures/capa.png`, mudança de status visível no próximo GET e exclusão só com `confirmar=sim`

### Implementation for User Story 3

- [X] T040 [US3] Criar `src/pages/admin/login.astro` sem link de cadastro
- [X] T041 [US3] Criar `src/pages/admin/logout.ts` com POST que apaga a sessão
- [X] T042 [US3] Criar `src/pages/admin/index.astro` com os atalhos do painel
- [X] T043 [US3] Criar `src/lib/midia.ts` validando magic bytes e 5 MB e gravando no binding `MIDIA`
- [X] T044 [US3] Criar `src/lib/livros.ts` com sequência `CQ-`, norm, auditoria no mesmo batch e recusa de preço fora da faixa
- [X] T045 [US3] Criar `src/pages/admin/livros/index.astro`
- [X] T046 [US3] Criar `src/pages/admin/livros/novo.astro`
- [X] T047 [US3] Criar `src/pages/admin/livros/[id].astro` incluindo a troca de status
- [X] T048 [US3] Criar `src/pages/admin/livros/[id]/excluir.astro` com confirmação

**Checkpoint**: histórias 1, 2 e 3 juntas são o sebo utilizável

---

## Phase 6: User Story 4 - Saber como doar livros (Priority: P2)

**Goal**: página de doação de livros com texto editável depois, e aviso quando vazio

**Independent Test**: `/doar-livros` com os quatro campos NULL mostra o aviso; com texto, mostra os quatro blocos

### Tests for User Story 4

- [X] T049 [P] [US4] Criar `tests/e2e/doar-livros.spec.ts` para o aviso vazio e para os quatro blocos

### Implementation for User Story 4

- [X] T050 [US4] Criar `src/pages/doar-livros.astro` lendo `doacao_passos`, `doacao_aceitos`, `doacao_recusados` e `doacao_entrega`

**Checkpoint**: a página pública existe mesmo antes da tela de configuração

---

## Phase 7: User Story 5 - Doar dinheiro com PIX (Priority: P2)

**Goal**: chave, cópia e QR sem valor

**Independent Test**: settings do vetor em contracts/pix.md produzem a string exata e um SVG

### Tests for User Story 5

- [X] T051 [P] [US5] Criar `tests/e2e/doar-pix.spec.ts` para o vetor, a ausência da tag 54 e o aviso quando o PIX é NULL

### Implementation for User Story 5

- [X] T052 [US5] Criar `src/pages/doar.astro` com campo somente leitura, SVG via `uqr` e botão Copiar chave
- [X] T053 [US5] Criar `src/scripts/copiar.ts` referenciado por `src/pages/doar.astro` sem `is:inline`

**Checkpoint**: doação em dinheiro não passa por gateway

---

## Phase 8: User Story 6 - Ver os cães ajudados (Priority: P2)

**Goal**: lista e ficha públicas, CRUD no painel

**Independent Test**: publicar um cão, abrir `/caes` e a ficha; ocultar e sumir da lista

### Tests for User Story 6

- [X] T054 [P] [US6] Criar `tests/e2e/caes.spec.ts` para lista, ficha, estado vazio e ocultar

### Implementation for User Story 6

- [X] T055 [US6] Criar `src/lib/caes.ts` com slug único, ordem e auditoria
- [X] T056 [US6] Criar `src/pages/caes/index.astro` e `src/pages/caes/[slug].astro`, e incluir os slugs publicados em `src/pages/sitemap.xml.ts`
- [X] T057 [P] [US6] Criar `src/pages/admin/caes/index.astro` e `src/pages/admin/caes/novo.astro`
- [X] T058 [US6] Criar `src/pages/admin/caes/[id].astro` e `src/pages/admin/caes/[id]/excluir.astro`

**Checkpoint**: cães públicos e do painel independentes do catálogo

---

## Phase 9: User Story 7 - Acompanhar a transparência do mês (Priority: P2)

**Goal**: total igual à soma dos itens; mês sem item não aparece

**Independent Test**: dois itens no mesmo mês somam; outro mês sem item fica de fora

### Tests for User Story 7

- [X] T059 [P] [US7] Criar `tests/e2e/transparencia.spec.ts` para a soma, as categorias em português e a frase de lançamento manual

### Implementation for User Story 7

- [X] T060 [US7] Criar `src/lib/transparencia.ts` agrupando por ano e mês
- [X] T061 [US7] Criar `src/pages/transparencia.astro`
- [X] T062 [US7] Criar `src/pages/admin/transparencia/index.astro` e `src/pages/admin/transparencia/[id]/excluir.astro`

**Checkpoint**: transparência pública bate com a soma do banco

---

## Phase 10: User Story 8 - Cuidar da equipe, dos dados públicos e do histórico (Priority: P2)

**Goal**: settings, segundo admin, senha temporária, último admin protegido, histórico

**Independent Test**: criar a segunda pessoa, forçar troca de senha, impedir desativar a última, ver a linha no histórico

### Tests for User Story 8

- [X] T063 [P] [US8] Criar `tests/e2e/equipe.spec.ts` para a frase "Não é possível desativar o último acesso ativo.", senha temporária com troca obrigatória e uma linha em `/admin/historico`

### Implementation for User Story 8

- [X] T064 [US8] Criar `src/pages/admin/configuracoes.astro` editando contato, horário, textos de doação e PIX com a validação de contracts/http.md
- [X] T065 [US8] Criar `src/pages/admin/equipe/index.astro` com criar, desativar, reativar e senha temporária
- [X] T066 [US8] Criar `src/pages/admin/senha.astro` bloqueando o resto do painel enquanto `troca_obrigatoria=1`
- [X] T067 [US8] Criar `src/pages/admin/historico.astro` listando 24 meses, sem segredo no resumo

**Checkpoint**: a equipe opera contato, PIX e acessos sem deploy

---

## Phase 11: Polish & Cross-Cutting Concerns

**Purpose**: nota do Lighthouse no gate, fixture e deploy

- [X] T068 Criar `scripts/lighthouse.mjs` e fazer `test:e2e` chamar `node scripts/lighthouse.mjs` depois do Playwright, nas rotas e notas de plan.md (Testing)
- [X] T069 [P] Adicionar `tests/fixtures/capa.png` de poucos KB e usá-la nos uploads de `tests/e2e/admin-livros.spec.ts` e `tests/e2e/caes.spec.ts`
- [X] T070 Criar `.github/workflows/deploy.yml` como em plan.md (Deploy), sem mudar a lógica de portão de `.github/workflows/ci.yml`: `workflow_run` do CI com sucesso, filtro `head_repository.full_name == github.repository` (sem forks), checkout de `head_sha`, `permissions: contents: read` (e `pull-requests: write` só no preview), `concurrency` por branch; produção só da `main` no Environment `production`; preview com `wrangler versions upload --env preview --preview-alias pr-<n>` e comentário com a URL no PR; `R2_PUBLIC_BASE_URL` por ambiente (domínio próprio em produção)
- [X] T071 [P] Atualizar `README.md` com os comandos locais de quickstart.md, sem copiar a spec
- [X] T072 Rodar `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` e `npm run test:e2e` e corrigir até os cinco passarem

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1) antes de tudo
- Foundational (Phase 2) bloqueia as histórias
- US1, US2 e US4 podem seguir em paralelo depois da Phase 2 (US2 testa com SQL direto, sem painel)
- US3 depende da Phase 2 e é o que alimenta US2 no uso real; o teste de US2 semeia o D1 sozinho
- US5 e US6 e US7 dependem da Phase 2; US5 também usa `src/lib/pix.ts` da Phase 2
- US8 depende da Phase 2 e do layout admin de US3 (T040–T042) para o cookie e o shell já existirem
- Polish depende das histórias que entram no `test:e2e`

### User Story Dependencies

- **US1 (P1)**: só a Phase 2
- **US2 (P1)**: Phase 2; não exige US3 para o teste, que insere livros no D1 local
- **US3 (P1)**: Phase 2; grava o que US2 lê
- **US4 (P2)**: Phase 2 e `settings` de US1 (T027). Se US1 não estiver pronta, T050 lê o singleton pela mesma função
- **US5 (P2)**: Phase 2
- **US6 (P2)**: Phase 2
- **US7 (P2)**: Phase 2
- **US8 (P2)**: Phase 2 e o login de US3

### Parallel Opportunities

- T002–T008 em paralelo depois que T001 existir (T003–T007 não importam pacote nenhum além do que T001 instalou; na prática T001 primeiro)
- T011–T018 e T020, T022, T024 em paralelo
- Testes marcados [P] de histórias diferentes, depois da Phase 2

---

## Parallel Example: Phase 2

```bash
# Núcleo puro, arquivos diferentes:
Task: "T011 src/lib/text.ts e tests/unit/text.test.ts"
Task: "T012 src/lib/auth/password.ts e tests/unit/password.test.ts"
Task: "T016 src/lib/pix.ts e tests/unit/pix.test.ts"
Task: "T017 src/lib/whatsapp.ts e tests/unit/whatsapp.test.ts"
```

---

## Implementation Strategy

### MVP First

1. Phase 1 e Phase 2
2. US1 (home e contato)
3. Parar e rodar o e2e de US1
4. US2 e US3, nessa ordem se houver uma pessoa só
5. US4–US8
6. Phase 11

### Commits

Commits pequenos na branch `001-site-v1`, Conventional Commits, um por fase ou por história. Exemplos: `feat: inicia o projeto astro no cloudflare`, `feat: adiciona catálogo público`, `feat: adiciona o painel de livros`, `test: cobre login e reserva`. Sem push, sem merge, sem `--no-verify`.

### Notas

- [P] significa outro arquivo
- Não criar rota `/admin/setup`
- Não usar Pagefind, `sharp`, `Astro.session`, Vercel, GitHub Pages ou Netlify
- Não commitar `.dev.vars`, `.env` nem `.wrangler/`
- Contraste e frases exatas estão em plan.md e contracts/; não reinventar

---

## Phase 12: Correção do ciclo 2 (CQ-002)

**Purpose**: fechar os defeitos do tester no ciclo 1. T001–T072 permanecem feitas. Não reabrir a stack.

- [X] T073 [US5] Servir o QR em `GET /doar/qr` e o script de copiar como arquivo em `/_astro/`; `vite.build.assetsInlineLimit: 0` para as fontes não virarem `data:`. CSP sem `data:` e sem `unsafe-inline`. Teste em `tests/e2e/doar-pix.spec.ts`: `naturalWidth` > 0, `src` não começa com `data:`, nenhum script sem `src` contém `clipboard`
- [X] T074 [US1] Reescrever a frase da causa em `src/pages/index.astro` com alimentação, castração, medicamentos e cuidados básicos. Assert no e2e da home
- [X] T075 [US1] Avisar “sai do site” nos links de WhatsApp e Instagram em `src/pages/contato.astro` (e no Reservar, que também abre WhatsApp). `@handle` vira `https://instagram.com/{handle}` no `href` e o texto visível continua o handle
- [X] T076 [US2] Trocar o gênero do catálogo por `<select>` dos gêneros publicados mais `todos` (`src/lib/catalogo.ts`, `src/pages/catalogo/index.astro`). E2e exige `romance` e `aventura` do seed de teste
- [X] T077 Completar `scripts/seed-exemplo.sql`: 16 livros (reservado, vendido, rascunho), 4 cães com um oculto, 3 meses de transparência, Instagram `@caoquixote.exemplo`. Não alterar `scripts/seed-e2e.sql`
- [X] T078 [US2] `hrefPaginacao` preserva a query atual. Teste unitário em `tests/unit/catalogo.test.ts`
- [X] T079 Cookie `__Host-cq_session` com `Secure` também quando `AMBIENTE=local` (`src/lib/auth/session.ts`). Teste unitário da string e, no e2e de login, cookie `httpOnly` e `secure`
- [X] T080 `tests/e2e/global-setup.ts` guarda o `.dev.vars` anterior e `globalTeardown` o devolve antes do Lighthouse
- [X] T081 O comentário de preview em `.github/workflows/deploy.yml` inclui a URL capturada do `versions upload` e o alias `pr-<número>`
- [ ] T082 Tirar `errors-in-console` e `inspector-issues` de `skipAudits` em `scripts/lighthouse.mjs`. Manter `is-on-https`
