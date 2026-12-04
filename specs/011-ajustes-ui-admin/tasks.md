# Tasks: Ajustes de UI e do painel

**Input**: Design documents from `/specs/011-ajustes-ui-admin/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Pedidos na spec (FR-024). Cada história começa pelo teste que a prova, quando o teste não depende de helper ainda inexistente. Os helpers puros (cookie, destino, SQL) nascem com o teste de unidade primeiro.

**Organization**: A fundação é o cookie, o destino de Sair e a página 403, porque as histórias 1 e 2 quebram sem isso. As histórias visuais não dependem dessa fundação, mas editam `global.css` em sequência para não se atropelarem.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode rodar em paralelo (outro arquivo, sem depender de tarefa incompleta)
- **[Story]**: [US1] … [US6] só nas fases de história

## Path Conventions

- Código em `src/`, testes em `tests/unit/` e `tests/e2e/`, CSS estático de 403 em `public/`
- Contratos: `specs/011-ajustes-ui-admin/contracts/publico.md` e `contracts/admin.md`

## Phase 1: Setup

**Purpose**: Confirmar a base e o que não se mexe.

- [X] T001 Confirmar a branch `011-ajustes-ui-admin` (base `fce5bec`) e não editar `package.json`, `package-lock.json`, `.github/workflows/`, `deploy.yml`, `ci.yml` nem `wrangler.jsonc`

---

## Phase 2: Foundational

**Purpose**: Política do cookie, destino de Sair e 403 em HTML. Sem isto as histórias 1 e 2 não fecham.

**Independent check**: `npm run test -- tests/unit/csrf.test.ts tests/unit/sair.test.ts` verde. `tests/unit/bypass.test.ts` continua verde sem edição.

- [X] T002 [P] Acrescentar em `tests/unit/csrf.test.ts` os casos da tabela de `contracts/admin.md`: `politicaCsrf("local","http:")` nome `cq_csrf` e header sem `Secure`; `local`+`https:`, `preview`+`http:` e `producao`+`https:` nome `__Host-cq_csrf` com `Secure`; todos com `HttpOnly`, `SameSite=Lax`, `Path=/` e sem `Domain=`. Manter os casos de `csrfValido`
- [X] T003 [P] Criar `tests/unit/sair.test.ts` exigindo `destinoSaida("local")` e `destinoSaida("preview")` iguais a `/`, `destinoSaida("producao")` igual a `/cdn-cgi/access/logout` e `destinoSaida("outro")` igual a `/`
- [X] T004 Implementar `politicaCsrf`, o header do cookie e `limparCookiesCsrf` em `src/lib/auth/csrf.ts` conforme `contracts/admin.md`, até T002 passar
- [X] T005 Implementar `destinoSaida` em `src/lib/auth/sair.ts` conforme `contracts/admin.md`, até T003 passar
- [X] T006 Em `src/middleware.ts`, ler e gravar o cookie com `politicaCsrf(env.AMBIENTE, protocolo da request)`. Se o pathname for `/admin/sair`, não reanexar `Set-Cookie` de emissão. O bypass e o restante de `/admin/**` ficam como estão
- [X] T007 Criar `src/lib/admin/proibido.ts` (`respostaProibida`) e `public/admin-proibido.css` conforme `contracts/admin.md`. Trocar os `new Response("Forbidden")` de `src/lib/admin/csrf-post.ts` (`exigeCsrf` e `csrfDoForm`) e de `src/pages/admin/transparencia/[id]/excluir.ts` por essa função. Sem `style` inline e sem corpo igual a `Forbidden`

**Checkpoint**: Unidade de cookie e de destino verde. Ainda sem a rota `/admin/sair` e sem o SQL corrigido.

---

## Phase 3: User Story 1 - Salvar configurações (Priority: P1)

**Goal**: Salvar Configurações sem editar funciona em localhost e num host http que não é localhost. Confirmação inválida mostra a página em português com 403.

**Independent Test**: `tests/e2e/cq016-admin.spec.ts` (salvamento e 403) e `tests/unit/sql-settings.test.ts`.

- [X] T008 [US1] Criar `tests/unit/sql-settings.test.ts` lendo `src/pages/admin/configuracoes.astro` e exigindo que o UPDATE de `site_settings` use exatamente os índices 1 a 14 e não contenha `?15`
- [X] T009 [US1] Corrigir o SQL em `src/pages/admin/configuracoes.astro` para o texto de `contracts/admin.md` (`?1`…`?14`, mesma ordem de `.bind`). Não editar `src/lib/livros.ts`, `src/lib/caes.ts` nem `src/lib/auth/equipe.ts`
- [X] T010 [US1] Em `tests/e2e/admin-livros.spec.ts`, no teste "csrf no painel", esperar `cq_csrf` com `secure: false` quando a URL é `http:`, e `__Host-cq_csrf` com `secure: true` quando for `https:`. O POST com csrf `errado` continua status 403
- [X] T011 [US1] Criar em `tests/e2e/cq016-admin.spec.ts` o salvamento sem editar campos em `http://127.0.0.1:4321/admin/configuracoes` (POST 303, h1 Configurações, sem Forbidden e sem 500) e o mesmo fluxo em Chromium com `--host-resolver-rules=MAP lan.cq.test 127.0.0.1` contra `http://lan.cq.test:4321`, conferindo cookie `cq_csrf` não Secure. No mesmo arquivo, o envio com `csrf` `token-invalido` exige 403, `text/html`, o h1 `Não deu para confirmar`, o link `Voltar e tentar de novo` para `/admin/configuracoes`, corpo diferente de `Forbidden`, e axe sem violação serious ou critical

**Checkpoint**: Salvar e o 403 passam sem depender do menu novo.

---

## Phase 4: User Story 2 - Sair (Priority: P1)

**Goal**: Sair no preview local termina na home. O botão aponta para `/admin/sair`. Produção, no teste de unidade, continua no Access.

**Independent Test**: Clicar em Sair no e2e e cair em `/` com 200. `tests/unit/sair.test.ts` verde.

- [X] T012 [US2] Criar `src/pages/admin/sair.ts` (GET, 303 para `destinoSaida`, `Set-Cookie` dos dois nomes com `Max-Age=0`) conforme `contracts/admin.md`
- [X] T013 [US2] Em `src/layouts/Admin.astro`, trocar o href de Sair para `/admin/sair`. Não alterar as classes nem o CSS pêssego do botão
- [X] T014 [US2] Em `tests/e2e/admin-sair.spec.ts` e `tests/e2e/admin-ux.spec.ts`, esperar `href` `/admin/sair`. Em `admin-sair.spec.ts`, acrescentar o clique que termina em `/` (200), com `.site-cabecalho` visível e sem o texto `Invalid Host header`

**Checkpoint**: Sair funciona no `wrangler dev` local mesmo que o menu público ainda não tenha mudado.

---

## Phase 5: User Story 3 - Menu fixo e Pix (Priority: P1)

**Goal**: De 1024 px em diante o cabeçalho gruda e o Pix é o botão primário à esquerda de "Quero doar livros". No celular, um Pix só, dentro do menu.

**Independent Test**: `tests/e2e/cq016-publico.spec.ts` nas asserções de cabeçalho de `contracts/publico.md`.

- [X] T015 [US3] Criar `tests/e2e/cq016-publico.spec.ts` com as asserções de cabeçalho, faixa sem Pix, botões lado a lado, sem rolagem horizontal e skip de `contracts/publico.md`
- [X] T016 [US3] Em `src/components/Cabecalho.astro`, tirar o Pix de `.faixa-topo-extra` e marcar o par de botões como em `contracts/publico.md`. Em `src/styles/global.css`, sticky, `scroll-padding-top: 15rem`, `.nav-acoes` e o `display: none` de `.nav-pix` abaixo de 1024 px. Não remover `margin-left: 44px` nem o `inline-flex` de `.faixa-topo-extra a`. Não editar `src/scripts/menu.ts` nem regras de `.carrossel-seta`
- [X] T017 [US3] Colar a emenda de 2026-12-03 no fim de `design/design-spec.md`, texto de `contracts/publico.md`. Não editar PNG, `figma-fonte/` nem `design/frontend.json`

**Checkpoint**: `npm run test -- tests/unit/faixa-nav.test.ts` verde. O e2e do cabeçalho verde. `design-fidelity` "home 1440 hero e PIX" continua com pelo menos três links visíveis.

---

## Phase 6: User Story 4 - Bordas de Como doar (Priority: P2)

**Goal**: Os cinco cards de `/doar-livros` medem borda superior de 2 px. A home não muda.

**Independent Test**: Asserções de borda em `tests/e2e/cq016-publico.spec.ts`.

- [X] T018 [US4] Acrescentar em `tests/e2e/cq016-publico.spec.ts` a medida dos cinco cards em 1440, 1024 e 390 px e a conferência de que o megafone da home em 1440 continua com `3px`, conforme `contracts/publico.md`
- [X] T019 [US4] Em `src/styles/global.css`, definir `--borda-card: 2px` e a regra só de `.pagina-doar-livros` de `contracts/publico.md`. Não mudar raio, fundo, nem `.megafone-box` global

**Checkpoint**: E2E de borda verde. Home com megafone a 3 px.

---

## Phase 7: User Story 5 - Folga da Transparência (Priority: P2)

**Goal**: A distância cabeçalho → kicker em `/transparencia` iguala `/doar-livros`.

**Independent Test**: Asserção de folga em `tests/e2e/cq016-publico.spec.ts`, tolerância 1 px, rolagem zero.

- [X] T020 [US5] Acrescentar em `tests/e2e/cq016-publico.spec.ts` a comparação de folga em 1440, 1024 e 390 px descrita em `contracts/publico.md`
- [X] T021 [US5] Em `src/pages/transparencia.astro`, trocar o `style="padding-block: 48px"` pela classe `pagina-padrao`. Não somar outro padding. Se a medida ainda divergir de `/doar-livros`, igualar o padding computado dessa página, sem passar de 1 px

**Checkpoint**: Folgas iguais nos três viewports no topo da página.

---

## Phase 8: User Story 6 - Linhas do painel (Priority: P2)

**Goal**: "Nova pessoa", "Novo lançamento" e os meses usam a mesma régua de Configurações.

**Independent Test**: Asserções de `contracts/admin.md` em `tests/e2e/cq016-admin.spec.ts`. O teste já existente de seções de Configurações continua verde.

- [X] T022 [US6] Acrescentar em `tests/e2e/cq016-admin.spec.ts` as medidas de borda, padding e vão de "Nova pessoa", "Novo lançamento" e do primeiro mês, em 1440, 1024 e 390 px
- [X] T023 [US6] Em `src/styles/global.css`, unir `.secao-seguinte` ao seletor de `form.config-secoes > h2:not(:first-of-type)` sem duplicar 32 px, 16 px e 1 px. Colocar a classe nos três alvos de `src/pages/admin/equipe/index.astro` e `src/pages/admin/transparencia/index.astro`. Não classificar o h2 "Contato"

**Checkpoint**: Régua igual à de "PIX" em Configurações. "Contato" sem linha.

---

## Phase 9: Polish

**Purpose**: Evidência visual, portões e regressão do carrossel.

- [X] T024 Gravar os PNG pedidos em `/home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-016/ciclo1/evidencias/`: cabeçalho desktop após rolar com o Pix no menu, cards de Como doar, topo de Transparência, admin Equipe, admin Transparência, tela após salvar, tela após Sair, e a página 403. Não commitar esses PNG no repositório do site
- [X] T025 Rodar `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` e `npm run test:e2e` com `CI=1`. A suíte inclui carrossel, `design-fidelity`, `faixa-nav` e `bypass`. Não editar `src/scripts/carrossel.ts` nem os specs de estante em 390 px para "fazer passar"

---

## Dependencies

- T001 antes de tudo
- T002 antes de T004. T003 antes de T005. T004 e T005 antes de T006. T007 pode seguir T001 e não depende de T004
- US1 (T008–T011) depois de T006 e T007
- US2 (T012–T014) depois de T005 e T006
- US3 (T015–T017) depois de T001. Não paralelizar T016 com T019 ou T023: os três editam `src/styles/global.css`
- US4 depois de T016 (mesmo CSS)
- US5 depois de T001. T020 pode ser escrito junto de T015 no mesmo spec, em sequência
- US6 depois de T016 (mesmo CSS) e pode usar o arquivo de e2e criado em T011
- T024 e T025 por último

## Parallel examples

- T002 e T003 em paralelo (arquivos de teste diferentes)
- T012 e T008 em paralelo depois da fundação (rota de Sair e teste de SQL não compartilham arquivo)
- T017 (design-spec) em paralelo com T012, se o CSS do menu já estiver estável

## Implementation strategy

MVP é a história 1 junto com a fundação: sem salvar, o painel local continua quebrado. Em seguida a história 2, porque é o outro defeito que impede o uso. As histórias 3 a 6 são visíveis e independentes entre si, mas o CSS compartilhado pede a ordem 3 → 4 → 6, com a 5 no meio ou no fim. Não abrir mão do `npm run test:e2e` completo no fim.

## Notas que o implementador não pode ignorar

- Lições do carrossel: não alargar `.secao-painel :focus-visible` de um jeito que a seta perca o contorno dourado `rgb(234, 165, 38)` no painel ou o marinho na estante. Não mexer no poll de resize a 390 px.
- Dois `nav-cta` com `margin-left: auto` não ficam lado a lado. O auto fica no `.nav-acoes`.
- O middleware não pode reemitir o cookie na resposta de `/admin/sair`.
- Preview não ganha bypass. Só o destino de Sair trata preview como "sem Access".
- Não imprimir `.dev.vars`, senha nem e-mail de bypass.
