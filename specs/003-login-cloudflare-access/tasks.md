# Tasks: Login do painel via Cloudflare Access

**Input**: Design documents from `/specs/003-login-cloudflare-access/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/acesso.md, quickstart.md

**Tests**: Obrigatórios. Os casos estão em `contracts/acesso.md`. Não apague teste sem o substituto descrito na mesma tarefa.

**Organization**: Por história de usuário, depois do que bloqueia todas.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode andar em paralelo (arquivos diferentes, sem depender de tarefa incompleta)
- **[Story]**: [US1] … [US5]

## Path Conventions

- Projeto único: `src/`, `tests/`, `migrations/`, `scripts/` na raiz do repositório `dog-shelter-site`

## Phase 1: Setup

**Purpose**: Tirar a senha dos scripts e documentar as variáveis, sem tocar em `wrangler.jsonc` nem em `.github/workflows/`.

- [x] T001 Reescrever `.dev.vars.example`: remover `PASSWORD_PEPPER`. Documentar `ACCESS_TEAM_DOMAIN` (hostname, sem `https://`), `ACCESS_AUD` e `ACCESS_DEV_BYPASS_EMAIL=dev-admin@test.local`, com o comentário de que o bypass só vale com `AMBIENTE=local` e que preview/produção quem preenche é o Felipe.
- [x] T002 [P] Apagar `scripts/seed-admin.mjs` e `scripts/seed-admin-dev.mjs`. Criar `scripts/seed-admin.sql` (`INSERT OR IGNORE` de `dev-admin@test.local`, nome `Admin local`, `ativo=1`, sem colunas de senha) e `scripts/seed-e2e-admin.sql` (e-mail `e2e-admin@test.local`, nome `E2E Admin`). Em `package.json`, trocar `seed:admin:dev` para `wrangler d1 execute DB --local --persist-to .wrangler/state --file scripts/seed-admin.sql`. Em `scripts/dev-local.mjs`, se `.dev.vars` não existir, copiar `.dev.vars.example`; não gerar senha nem pepper.

---

## Phase 2: Foundational

**Purpose**: Schema e tipos. Nenhuma página nova funciona antes disto.

**⚠️ CRITICAL**: As histórias abaixo dependem desta fase.

- [x] T003 Criar `migrations/0002_acesso.sql`: dropar `sessoes`, `tentativas_login` e `tentativas_login_ip`; recriar `admins` só com `id`, `nome`, `email`, `ativo`, `criado_em`, `atualizado_em` (regras em `data-model.md`); copiar as linhas com `lower(email)`. Não dropar `auditoria` e não mudar o `CHECK` dela. Não editar `migrations/0001_init.sql`.
- [x] T004 Em `src/env.d.ts`, tirar `PASSWORD_PEPPER` de `AppEnv`. Acrescentar `ACCESS_TEAM_DOMAIN?`, `ACCESS_AUD?` e `ACCESS_DEV_BYPASS_EMAIL?` como `string` opcional na interseção. Trocar `Locals.sessao` por `admin?: { id: string; email: string; nome: string }` e `csrf?: string`. Não editar `wrangler.jsonc`.

**Checkpoint**: `npm run db:migrate:local` aplica a 0002 em um banco novo.

---

## Phase 3: User Story 1 - Entrar com a conta Google (Priority: P1) 🎯 MVP

**Goal**: `/admin/**` só abre para prova válida de membro ativo, sem senha e sem sessão. Sair aponta para o logout do Access. Gravações continuam com CSRF.

**Independent Test**: Com bypass local e o admin do seed, abrir `/admin` e ver o e-mail no topo. O link Sair tem `href="/cdn-cgi/access/logout"`. Postar um formulário sem `csrf` devolve 403 `Forbidden`.

- [x] T005 [P] [US1] Criar `tests/unit/acesso.test.ts` com os casos de JWT da tabela em `contracts/acesso.md` (válido, assinatura errada, `aud` errado, expirado, ausente, `type` diferente de `app`, `iss` errado, `alg` `none`, e-mail com maiúsculas). Chave RSA gerada no teste. Relógio injetado. Não usar rede.
- [x] T006 [US1] Implementar `src/lib/auth/acesso.ts` até `tests/unit/acesso.test.ts` passar: verificação WebCrypto RS256, cache de JWKS (1 h, um refresh se o `kid` faltar, reuso de no máximo 7 dias se o `fetch` falhar), hostname só `*.cloudflareaccess.com`, `iss` com `https://` prefixado, `aud` string ou lista, folga de 60 s, `type === "app"`. Funções puras recebem as chaves; o `fetch` é separado e não vaza exceção no corpo.
- [x] T007 [US1] Em `src/lib/auth/csrf.ts`, manter `csrfValido`. Acrescentar geração de 32 bytes base64url e o nome `__Host-cq_csrf` com HttpOnly, Secure, SameSite=Lax, Path=/, sem Domain.
- [x] T008 [US1] Reescrever `src/middleware.ts`: para caminho `/admin`, seguir a ordem do contrato (bypass local, senão JWT, senão 403 genérico; e-mail inativo ou ausente = 403 claro). Preencher `locals.admin` e `locals.csrf`. Não redirecionar para `/admin/login`. Manter os cabeçalhos de segurança que já existem, inclusive CSP.
- [x] T009 [US1] Atualizar `src/lib/admin/csrf-post.ts` para usar `locals.admin` e `locals.csrf`. CSRF ruim continua `new Response("Forbidden", { status: 403 })`.
- [x] T010 [US1] Apagar `src/lib/auth/session.ts`, `src/lib/auth/rate-limit.ts`, `src/pages/admin/login.astro`, `src/pages/admin/senha.astro`, `src/pages/admin/logout.ts`, `tests/unit/password.test.ts` e `tests/unit/session.test.ts`. Deixar `password.ts` e `login.ts` até T019, porque `src/pages/admin/equipe/index.astro` ainda os importa. O `npm run build` só volta a fechar depois de T019.
- [x] T011 [US1] Trocar `Astro.locals.sessao` / `context.locals.sessao` por `locals.admin` e o csrf por `locals.csrf` nestes arquivos: `src/pages/admin/transparencia/index.astro`, `src/pages/admin/transparencia/[id]/excluir.ts`, `src/pages/admin/livros/novo.astro`, `src/pages/admin/livros/[id].astro`, `src/pages/admin/livros/[id]/excluir.astro`, `src/pages/admin/caes/novo.astro`, `src/pages/admin/caes/[id].astro`, `src/pages/admin/caes/[id]/excluir.astro`, `src/pages/admin/configuracoes.astro`. A auditoria recebe `admin.id` e `admin.email`.
- [x] T012 [US1] Em `src/layouts/Admin.astro`, mostrar `locals.admin.email` e substituir o formulário de logout por `<a class="btn btn-fantasma" href="/cdn-cgi/access/logout">Sair</a>`.

**Checkpoint**: Não resta `locals.sessao` nas páginas já migradas. `password.ts` ainda existe até T019; não rode o portão de build como prova do MVP antes de T019.

---

## Phase 4: User Story 2 - Recusar quem não pode entrar (Priority: P1)

**Goal**: As duas frases da spec, no cartão do pôster, status 403, sem campo de senha.

**Independent Test**: Com o cabeçalho `x-cq-ignorar-bypass: 1` no ambiente local, `GET /admin` é 403 e o corpo contém `Não foi possível confirmar o seu acesso.` e um único `h1` "Acesso negado". Não contém `senha`.

- [x] T013 [US2] No HTML montado por `src/lib/auth/acesso.ts` (ou componente Astro chamado por ele), implementar o cartão descrito em `contracts/acesso.md`: `lang="pt-BR"`, title, description, Open Graph, `noindex`, logo, um `h1`, as duas frases literais, link "Voltar ao início". Sem `form` e sem `input`.
- [x] T014 [P] [US2] Em `src/styles/global.css`, manter as medidas de `.pagina-login` e `.login-cartao` (fundo `--creme`, cartão `--creme-claro`, borda 2 px `--marinho`, raio 24 px, máximo 400 px, `h1` 2.75 rem a partir de 1200 px). Pode renomear as classes para `.pagina-acesso` e `.acesso-cartao` se o HTML usar os nomes novos.
- [x] T015 [P] [US2] Em `design/design-spec.md`, na linha do Admin, substituir a frase do login ("H1 ENTRAR", campos e botão) pela tela de acesso negado: mesmo cartão, H1 "ACESSO NEGADO", parágrafo, link "Voltar ao início", sem campos. O restante do painel fica.
- [x] T016 [P] [US2] Em `design/frontend.json`, remover `admin.loginPath`, `credenciais`, `campoEmail`, `campoSenha` e `enviar`. Tirar `"auth": true` de todas as rotas (o auditor não pode procurar formulário de senha; com bypass no `dev:local` ele abre `/admin` direto). Remover a rota `admin-login`.

**Checkpoint**: A recusa genérica e a clara diferem só pelo parágrafo.

---

## Phase 5: User Story 3 - Cuidar da equipe sem senha (Priority: P1)

**Goal**: Incluir com nome e e-mail, desativar, reativar, remover com confirmação, e recusar o último ativo.

**Independent Test**: No painel, o formulário de nova pessoa não tem senha. Desativar ou remover a si mesmo sendo o único ativo mostra a frase correspondente e a pessoa continua na lista.

- [x] T017 [P] [US3] Reescrever `tests/unit/ultimo-admin.test.ts`: `changes === 0` devolve `Não é possível desativar o último acesso ativo.` ou `Não é possível remover o último acesso ativo.` conforme a operação; `changes === 1` segue; as sentenças SQL exportadas contêm `COUNT(*)` e `ativo = 1`; id inexistente não usa essa frase (`Pessoa não encontrada.`).
- [x] T018 [US3] Criar `src/lib/auth/equipe.ts` com desativar, reativar e remover usando o SQL de `data-model.md` e a auditoria `acao=equipe`.
- [x] T019 [US3] Reescrever `src/pages/admin/equipe/index.astro`: sem senha, sem senha temporária, sem `troca_obrigatoria`. Campos nome e e-mail. Botões Desativar, Reativar e um link Remover para a confirmação. Frases `Informe o nome com 2 a 80 caracteres.`, `Informe um e-mail válido.` e `Já existe uma pessoa com esse e-mail.` Quando nada mais importar `src/lib/auth/password.ts` nem `src/lib/auth/login.ts`, apagar os dois arquivos.
- [x] T020 [US3] Criar `src/pages/admin/equipe/[id]/excluir.astro` no padrão visual de `src/pages/admin/livros/[id]/excluir.astro`, com CSRF, botão de perigo e cancelar. Confirmar antes de apagar. Último ativo não é apagado.

**Checkpoint**: `npm test` cobre último admin, JWT e bypass.

---

## Phase 6: User Story 4 - Privacidade e autoria (Priority: P2)

**Goal**: O aviso cita Google e Cloudflare Access. O histórico grava o e-mail de quem agiu.

**Independent Test**: `/privacidade` contém "conta Google" e "Cloudflare Access". Depois de criar uma pessoa na equipe, `/admin/historico` mostra `e2e-admin@test.local`.

- [x] T021 [US4] Atualizar o texto de `src/pages/privacidade.astro` para dizer que a equipe entra com a conta Google por meio do Cloudflare Access, que o site guarda nome e e-mail dessas pessoas, que a visitante não é cadastrada e que o contato está em `/contato`. Manter um único `h1`, o kicker e `lang` do layout público.

**Checkpoint**: Nenhuma gravação de auditoria nova usa a ação `senha` nem a entidade `sessao`.

---

## Phase 7: User Story 5 - Atalho só no computador local (Priority: P2)

**Goal**: O bypass autentica o e2e no local e é ignorado em preview e produção. O cabeçalho local só desliga o bypass.

**Independent Test**: `tests/unit/bypass.test.ts` passa nos cinco casos do contrato. O e2e abre `/admin` sem formulário de login e, com `x-cq-ignorar-bypass: 1`, vê a frase genérica.

- [x] T022 [P] [US5] Criar `tests/unit/bypass.test.ts` com a tabela do contrato (`local` usa, `preview` e `producao` ignoram, cabeçalho `1` no local desliga, o mesmo cabeçalho em `preview` não autentica).
- [x] T023 [US5] Se `src/lib/auth/acesso.ts` ainda não cobrir o bypass, completar a função até T022 passar. Não ler `ACCESS_DEV_BYPASS_EMAIL` quando `AMBIENTE` não é `local`.
- [x] T024 [US5] Reescrever `tests/e2e/global-setup.ts`: `.dev.vars` só com `ACCESS_DEV_BYPASS_EMAIL=e2e-admin@test.local` (sem pepper). Migrar com `--persist-to .wrangler/e2e-state`. Inserir o admin com `scripts/seed-e2e-admin.sql`. Não chamar script de senha.
- [x] T025 [US5] Atualizar `tests/e2e/admin-livros.spec.ts`, `tests/e2e/equipe.spec.ts`, `tests/e2e/design-fidelity.spec.ts` e `tests/e2e/home-contato.spec.ts` conforme `contracts/acesso.md` (sem senha, CSRF no cookie `__Host-cq_csrf`, recusa via cabeçalho, axe da recusa, h1 44 px no cartão em 1440, privacidade com as duas expressões, equipe sem campo senha, histórico sem célula `login (sessao)`).

**Checkpoint**: `npm run test:e2e` verde.

---

## Phase 8: Polish

**Purpose**: Tipos gerados e varredura final.

- [x] T026 Mover `.dev.vars` para fora da pasta, rodar `npx wrangler types` e só então devolver o arquivo. O `worker-configuration.d.ts` commitado não pode conter `PASSWORD_PEPPER` nem chaves `ACCESS_*` (elas ficam só em `src/env.d.ts`). Não editar `wrangler.jsonc` para forçar o tipo.
- [x] T027 Procurar em `src/` e `tests/` por `PASSWORD_PEPPER`, `locals.sessao`, `senha_hash`, `/admin/login` e `/admin/senha`. O que restar e for desta feature, zerar. Não alterar `.github/workflows/` nem os blocos `env`, bindings ou IDs de `wrangler.jsonc`.

---

## Phase 9: Correção ciclo 2

**Purpose**: O ciclo 1 passou em `gates.sh` e reprovou no tester e no tester de front-end. Esta fase fecha esses defeitos. T020 e T026 permanecem marcadas; o que faltou está aqui. Decisões no `plan.md`, itens 11 a 18.

- [x] T028 [US3] Em `src/pages/admin/equipe/[id]/excluir.astro`, quando `removerMembro` devolve `ok: false`, guardar `r.msg`, responder 400 e não dar `return` vazio (o Astro trata isso como `undefined` e responde 500 com corpo vazio). O template desenha `<div class="msg-erro">` com essa frase. Redirect 303 só quando `ok`. A frase do último ativo continua `Não é possível remover o último acesso ativo.` e a linha permanece.
- [x] T029 [US2] Servir Lilita One 400, Alegreya 400 e Nunito 800 na recusa: copiar os `.woff2` latin e latin-ext de `@fontsource` para `public/fonts/` e declará-los em `public/acesso-negado.css` com `@font-face` e `font-display: swap`. `h1` com `font-weight: 400`. Parágrafo Alegreya 17 px, line-height 1,45, peso 400. Hover do fantasma com fundo `--papel` `#F2DCB5`. `:focus-visible` com outline 3 px `#0F2A48` e offset 2 px. Sem URL `/_astro/` e sem fonte externa.
- [x] T030 [P] No painel (`src/layouts/Admin.astro`, `src/styles/global.css`, tabelas em `src/pages/admin/{equipe,livros,caes}/` e `historico.astro`): trocar `style` inline por classe (a CSP `style-src 'self'` descarta o atributo). E-mail do topo em Nunito e `--pessego` `#F8CE99`. Foco em `.admin-topo-marinho` com outline `--pessego`. Logo do admin 44×44 em qualquer largura; a marca pública ≥ 1024 px continua 64. Filhos de `.admin-shell` com `min-width: 0`. Tabelas dentro de `.tabela-rolar` (`overflow-x: auto`; tabela `width: max-content; min-width: 100%`). Não tirar `overflow-x: clip` do `html`. Summary "Seções" e `.admin-menu a`, inclusive `aria-current`, com altura mínima 44 px e o item ativo sem `display: inline`. `.msg-erro` e `.erros` com ícone Lucide `x` de 18 px em `--laranja-tinta`.
- [x] T031 Acrescentar Playwright, sem apagar os testes que já passam: POST de confirmação do último ativo responde 400, mostra a frase e a pessoa continua; a recusa carrega as três faces (`document.fonts.check`) e o canvas de Lilita/Nunito difere do fallback; e-mail do topo é pêssego em Nunito; foco de Sair é pêssego; logo do admin é 44 px em 1440 e a logo pública continua 64; em 390 o `main` de equipe, livros, cães e histórico não passa da viewport e a última célula é alcançável na rolagem da tabela; summary e links do menu ≥ 44 px; a mensagem de nome curto mostra o ícone.
- [x] T032 Com `.dev.vars` fora da raiz, rodar `npx wrangler types`. O `worker-configuration.d.ts` commitado não contém `ACCESS_DEV_BYPASS_EMAIL`, `ACCESS_TEAM_DOMAIN` nem `ACCESS_AUD`. Não editar `wrangler.jsonc`. A ordem de tirar `.dev.vars` antes dos gates não alcança o `gates.sh` do orquestrador; isso é a Phase 10.

---

## Phase 10: Correção da retomada (harness)

**Purpose**: No ciclo 1 da retomada o tester, o tester de front-end e o `gates.sh` passaram, e o harness reprovou. `npm run typecheck` reescreve `worker-configuration.d.ts` quando `.dev.vars` está na raiz, e não houve commit depois de `a27a7cd` (`BASE_SHA`). Decisão 19 no `plan.md`. F1 e F2 do front (ícones em `data:` e check do PIX) ficam de fora: são menores e o front aprovou.

- [x] T033 `scripts/gerar-tipos.mjs` gera `worker-configuration.d.ts` sem ler `.dev.vars` e devolve o arquivo no `finally`, com os mesmos bytes. `package.json`: `typecheck` e `dev` chamam esse script no lugar de `wrangler types` cru. O `.d.ts` commitado continua sem `ACCESS_DEV_BYPASS_EMAIL`, `ACCESS_TEAM_DOMAIN` e `ACCESS_AUD`; não commitar o diff que o Wrangler gravou com a chave. Teste em `tests/unit/gerar-tipos.test.ts`: com `.dev.vars` contendo `ACCESS_DEV_BYPASS_EMAIL`, o script deixa `git diff -- worker-configuration.d.ts` vazio e não altera o conteúdo de `.dev.vars`. Não editar `wrangler.jsonc` nem `.github/workflows/`.

---

## Dependencies & Execution Order

- **Phase 1** antes da Phase 2.
- **Phase 2** antes das histórias. T003 e T004 podem ir em paralelo.
- **US1** antes de US2, US3, US4 e US5 (o middleware e o fim da sessão são o chão).
- **US2** pode seguir em paralelo com **US3** depois de US1 (arquivos diferentes: CSS/design vs equipe), mas US5 e2e espera US2 e US3 porque os specs cobrem recusa e equipe.
- **US4** (texto de privacidade) pode ir em paralelo com US3.
- **US5** por último entre as histórias: o `global-setup` e os e2e assumem o painel, a equipe e a recusa prontos.
- **Phase 9** depois das anteriores. T028, T029 e T030 podem ir em paralelo (arquivos diferentes). T031 espera os três. T032 fecha a geração manual dos tipos.
- **Phase 10** (T033) é o único trabalho da retomada no ciclo 2. Depende de T032 já concluída. Não reabre T028–T031.

## Parallel Example: User Story 1

```text
T005 tests/unit/acesso.test.ts  (junto com T001 e T002 já feitos)
# depois, em sequência:
T006 acesso.ts → T007 csrf → T008 middleware → T009 csrf-post
→ T010 apagar senha → T011 páginas → T012 layout
```

## Implementation Strategy

MVP é a Phase 1 + Phase 2 + US1: dá para abrir o painel no local com bypass e a prova real fica testada no Vitest. US2 trava a frase e o cartão. US3 devolve a gestão da equipe. US4 e US5 fecham privacidade, autoria e a prova de que o bypass morre fora do local. A Phase 9 fecha a reprovação visual e funcional do ciclo 1 sem reabrir o JWT. A Phase 10 fecha o harness da retomada: o `typecheck` deixa de sujar `worker-configuration.d.ts` com `.dev.vars` presente.

## Notes

- Não instalar `jose`. Não usar `ctx.access`.
- Frases da spec são literais, inclusive os acentos.
- O implementador commita na branch `003-login-cloudflare-access`, em commits pequenos (Conventional Commits), sem push. Sugestões de mensagem estão no prompt do implementador.
