---
description: "Task list for aba de adoção, folga, animais ajudados e contraste do Sair"
---

# Tasks: Aba e página de adoção

**Input**: Design documents from `/specs/006-adocao/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: A spec pede unidade, e2e e axe. Os testes vêm antes da implementação de cada história.

**Organization**: Histórias na ordem da spec. US1 e US5 são P1. US2, US3 e US4 são P2.

## Format: `[ID] [P?] [Story] Description`

## Phase 1: Setup

**Purpose**: Registrar a emenda visual que o tester de front-end lê. Não cria app novo.

- [X] T001 Acrescentar ao fim de `design/design-spec.md` a seção "Emenda 2026-11-21 — adoção" com o markdown de `specs/006-adocao/contracts/visual.md`. Em `design/frontend.json`, inserir `{ "nome": "adocao", "path": "/adocao" }` na lista `rotas`, depois de `caes` e antes de `cao`, sem chave `referencias`. Não editar `design/referencias/` nem `design/figma-fonte/`.

---

## Phase 2: Foundational

**Purpose**: Exemplos com dois publicados disponíveis. Bloqueia US1 e US2.

- [X] T002 Em `scripts/seed-exemplo.sql`, trocar o `UPDATE` da marca para `WHERE id IN ('ex-c1', 'ex-c2', 'ex-c4')` (Mel e Thor publicados com marca, Bidu rascunho com marca, Luna sem marca). Em `scripts/seed-e2e.sql`, manter Rex `c1` publicado com marca e Oculto `c2` rascunho com marca; inserir Nina `c3` slug `nina-e2e00003` nome `Nina (exemplo)` publicado ordem 3 com marca, e Thor `c4` slug `thor-e2e00004` nome `Thor (exemplo)` publicado ordem 4 sem marca. História e custeio no mesmo texto curto de Rex. Não usar animal real. Não editar `migrations/`.

**Checkpoint**: Seeds prontos. Nenhuma página nova ainda.

---

## Phase 3: User Story 1 - Achar quem está disponível para adoção (Priority: P1)

**Goal**: Aba Adoção no menu e página `/adocao` só com publicados marcados.

**Independent Test**: Com a suíte, `/adocao` mostra Rex e Nina (foto ou placeholder, nome, história, etiqueta, link da ficha), não mostra Thor nem Oculto, marca Adoção no menu, e a ficha do Rex marca Cães ajudados. Sem `CI`, o aviso vazio fica skipado; com `CI=1`, zera a marca, confere o aviso e restaura.

### Tests for User Story 1

- [X] T003 [P] [US1] Criar `tests/unit/lista-adocao.test.ts`. `SQL_CAES_ADOCAO` e `SQL_CAES_ADOCAO_HOME` exportados de `src/lib/impacto.ts` contêm `publicado = 1` e `disponivel_para_adocao = 1`. Só a de home contém `LIMIT 3`. `SQL_CAES_HOME` não filtra pela marca no `WHERE`. `SQL_ANIMAIS` continua só `publicado = 1`. `SQL_ANIMAIS_ADOCAO` continua com as duas condições. O teste fica vermelho até T005.
- [X] T004 [P] [US1] Criar `tests/e2e/adocao-pagina.spec.ts` conforme `specs/006-adocao/contracts/pagina.md`: menu em 1440 (link Adoção visível, href `/adocao`, vão marca → A estante entre 48 e 72 px), hambúrguer em 390 e 768 (cabeçalho fechado ≤ 140 px, Adoção no menu aberto, clique vai a `/adocao` e `aria-expanded` volta a false), página com um `h1` "Disponíveis para adoção", Rex e Nina com etiqueta e links `/caes/rex-e2e00001` e `/caes/nina-e2e00003`, Thor e Oculto ausentes, "Falar com o sebo" para `/contato`, `aria-current="page"` em Adoção na página e em Cães ajudados na ficha do Rex, `/sitemap.xml` contém `/adocao`, axe sem `serious`/`critical`. O aviso vazio só com `process.env.CI === "1"`, senão `test.skip`: `wrangler d1 execute` em `.wrangler/e2e-state` zera a marca, a home não tem o título "Disponíveis para adoção", `/adocao` tem a frase exata do contrato, e o `finally` restaura `id IN ('c1','c2','c3')`. Não imprimir `.dev.vars`.

### Implementation for User Story 1

- [X] T005 [US1] Em `src/lib/impacto.ts`, exportar `SQL_CAES_ADOCAO` e `SQL_CAES_ADOCAO_HOME` com o SQL de `specs/006-adocao/data-model.md`. Não alterar `SQL_ANIMAIS`, `SQL_ANIMAIS_ADOCAO` nem o `WHERE` de `SQL_CAES_HOME`.
- [X] T006 [US1] Em `src/components/Cabecalho.astro`, inserir `{ href: "/adocao", label: "Adoção" }` depois de Cães ajudados. Não alterar `ativo()`.
- [X] T007 [US1] Criar `src/pages/adocao.astro` como em `specs/006-adocao/contracts/pagina.md`: `Publico`, title e description do contrato, um `h1`, `CaoCard` em `.grade-caes`, `EstadoVazio` com a frase exata, link `btn-prim` "Falar com o sebo" para `/contato`. Sem atributo `style`. Sem formulário. Em `src/styles/global.css`, classe `.pagina-adocao` com `padding-block: 48px`. Não copiar o `style=` de `src/pages/caes/index.astro`.
- [X] T008 [US1] Em `src/pages/sitemap.xml.ts`, incluir `"/adocao"` no array `estaticas`. Não editar `src/pages/robots.txt.ts`.
- [X] T009 [US1] Incluir `"/adocao"` no array `rotas` de `tests/e2e/design-fidelity.spec.ts` e em `rotasAxe` e na lista de hrefs visíveis de `tests/e2e/home-contato.spec.ts`.

**Checkpoint**: US1 testável. A seção da home ainda não existe; o teste de vazio com `CI=1` exige que a home não mostre o título, o que já vale antes de US2.

---

## Phase 4: User Story 5 - Ler o botão Sair (Priority: P1)

**Goal**: Sair legível em todos os estados. Outros botões do painel auditados.

**Independent Test**: No painel, Sair é pêssego sobre a barra, o href continua `/cdn-cgi/access/logout`, e cada `.btn` visível das rotas do painel tem contraste ≥ 4,5:1 em 1440, 768 e 390.

### Tests for User Story 5

- [X] T010 [P] [US5] Estender `tests/unit/botoes-contraste.test.ts`: o seletor `.admin-topo-marinho a.btn-fantasma:any-link` contém `color: var(--pessego)` e o bloco cita `:active` e `:visited`. O seletor genérico `a.btn-fantasma:any-link` continua com `color: var(--marinho)`.
- [X] T011 [P] [US5] Criar `tests/e2e/admin-sair.spec.ts` conforme `specs/006-adocao/contracts/contraste.md`. Entrar por `goto /admin` como `tests/e2e/admin-livros.spec.ts`. Nas três larguras, Sair tem cor `rgb(248, 206, 153)`, href `/cdn-cgi/access/logout` e anel de foco que não é `none`. Em cada rota listada no contrato, cada `.btn` visível tem razão ≥ 4,5 entre o texto e o fundo efetivo, em repouso, hover e foco.

### Implementation for User Story 5

- [X] T012 [US5] Em `src/styles/global.css`, depois do bloco genérico de `a.btn-fantasma:any-link`, colar o override de `specs/006-adocao/contracts/contraste.md`. Não apagar a cor marinho do fantasma público. Não mudar o `href` em `src/layouts/Admin.astro`. Se T011 achar outro botão do painel abaixo de 4,5:1, corrigir só esse, com token já existente.

**Checkpoint**: Sair legível sem mexer no acesso.

---

## Phase 5: User Story 2 - Ver alguns disponíveis já na home (Priority: P2)

**Goal**: Seção Disponíveis para adoção, até três, com Ver todos. Some quando não há ninguém.

**Independent Test**: A home da suíte mostra o `h2`, Rex e Nina, e Ver todos para `/adocao`. Thor pode aparecer em Cães que estamos ajudando. Com a marca zerada (o teste de T004), o `h2` não existe.

### Tests for User Story 2

- [X] T013 [US2] Em `tests/e2e/adocao-pagina.spec.ts`, acrescentar: na home, a `section` que contém o `h2` "Disponíveis para adoção" também contém Rex e Nina e não contém Thor; Ver todos, dentro dessa seção, tem href `/adocao`; o `h2` "Cães que estamos ajudando" continua e a seção dele pode conter Thor.

### Implementation for User Story 2

- [X] T014 [US2] Em `src/pages/index.astro`, depois da `section.secao-painel` e antes da transparência, renderizar a seção só quando `SQL_CAES_ADOCAO_HOME` devolver linhas. `h2` exato "Disponíveis para adoção", link `btn-marinho` "Ver todos" para `/adocao`, `CaoCard` como na faixa de cima. Não mudar `SQL_CAES_HOME` nem o título "Cães que estamos ajudando".

**Checkpoint**: Home e página coerentes.

---

## Phase 6: User Story 3 - Separar os blocos de Como doar livros (Priority: P2)

**Goal**: A folga entre caixas, Entrega e megafone iguala a folga do passo até as caixas.

**Independent Test**: Em 1440, 768 e 390, as três distâncias de `specs/006-adocao/contracts/espacamento.md` diferem no máximo 2 px e nenhuma é 0. As duas caixas continuam do mesmo tamanho.

### Tests for User Story 3

- [X] T015 [US3] Criar `tests/e2e/doar-espacamento.spec.ts` medindo `getBoundingClientRect` como o contrato, nas três larguras, em `/doar-livros`. Falha se alguma distância for 0 ou se a distância 2 ou 3 diferir da referência em mais de 2 px.

### Implementation for User Story 3

- [X] T016 [US3] Em `src/styles/global.css`, acrescentar só as duas regras de `specs/006-adocao/contracts/espacamento.md` (`.pagina-doar-livros .par-caixas` e `.pagina-doar-livros .cartao`). Não alterar `.par-caixas` global, `.caixa-aceita`, `.caixa-recusa`, `.megafone` nem a home. Se a distância do megafone passar de 2 px da referência, ajustar só a margem do cartão dentro de `.pagina-doar-livros`.

**Checkpoint**: Folga igual nas três larguras. Home intocada.

---

## Phase 7: User Story 4 - Ler animais ajudados (Priority: P2)

**Goal**: O rótulo visível deixa de ser "animais atendidos".

**Independent Test**: A home mostra "animais ajudados" e "animais para adoção". Busca por "animais atendidos" em `src/` e `tests/` não acha nada.

### Tests for User Story 4

- [X] T017 [P] [US4] Em `tests/e2e/home-contato.spec.ts`, exigir o texto "animais ajudados" e `not.toContainText("animais atendidos")`. Manter "animais para adoção", "alimentação", "castração", "medicação" e "cuidados".

### Implementation for User Story 4

- [X] T018 [US4] Em `src/pages/index.astro`, trocar o rótulo do terceiro cartão para `animais ajudados`. A legenda continua `publicados`. Não renomear o campo `animaisAtendidos` se nenhum texto visível depender disso. Procurar `animais atendidos` em `src/` e `tests/` e zerar. Não trocar "Cães ajudados", "Cães que estamos ajudando", "Gastos médicos" nem a chave `castracao`.

**Checkpoint**: Rótulo novo. Conta antiga.

---

## Phase 8: Polish

**Purpose**: Caber o menu e não regressar.

- [X] T019 Em 1440 px, se `document.documentElement.scrollWidth` passar de `clientWidth` por causa dos seis links, em `src/styles/global.css` reduzir só o `gap` de `#menu-principal` de 1024 px em diante, piso 16 px, até a rolagem sumir. Não reduzir `margin-left: 44px`. Não mudar o corte do hambúrguer. O teste de vão em `tests/e2e/cabecalho.spec.ts` continua 48–72 px.
- [X] T020 Rodar `npm test`. Se algum teste antigo quebrar por causa de Nina, Thor ou da conta 2, atualizar a asserção sem apagar o teste. Não editar `.github/`, `wrangler.jsonc`, `migrations/0001_init.sql`, `migrations/0002_acesso.sql`, `migrations/0003_adocao.sql`. Não reverter as emendas do analista em `specs/001-site-v1/`, `specs/002-fidelidade-figma/` e `specs/004-ajustes-visuais-adocao/`.

---

## Dependencies & Execution Order

### Phase Dependencies

- T001 não bloqueia código, mas entra no mesmo ciclo.
- T002 bloqueia os e2e de adoção (T004 em diante, na execução).
- US1 depende de T002. US5 não depende de T002 e pode seguir T001, mas o CSS de T012 não deve ser editado ao mesmo tempo que T007 ou T016.
- US2 depende de T005 e de T007 (a página de Ver todos).
- US3 e US4 não dependem da página de adoção. US4 edita `index.astro`, que US2 também edita: fazer T014 antes de T018, ou no mesmo arquivo em sequência.
- T020 por último.

### User Story Dependencies

- **US1 (P1)**: depois de T002. MVP.
- **US5 (P1)**: independente de US1, exceto o arquivo `global.css`.
- **US2 (P2)**: depois de US1 (query e cartão já usados).
- **US3 (P2)**: independente.
- **US4 (P2)**: independente da página; depois de T014 se ambos tocam `index.astro`.

### Parallel Opportunities

- T003 e T004 em paralelo (arquivos novos), antes de T005–T009.
- T010 e T011 em paralelo, antes de T012.
- Não marcar em paralelo tarefas que editam `src/styles/global.css` (T007, T012, T016, T019).

### Parallel Example: User Story 1

```bash
# Testes da história 1, juntos, antes da página existir:
tests/unit/lista-adocao.test.ts
tests/e2e/adocao-pagina.spec.ts
```

---

## Implementation Strategy

Um implementador, nesta ordem: T001 → T002 → T003 → T004 → T005 → T006 → T007 → T008 → T009 → T010 → T011 → T012 → T013 → T014 → T015 → T016 → T017 → T018 → T019 → T020.

MVP é T002–T009 (aba e página). US5 pode entrar logo em seguida porque o defeito do Sair é bloqueante de acessibilidade.

Commits pequenos, Conventional Commits, só nesta branch. Sugestão no prompt do implementador. Sem push.

## Notes

- Não criar migração.
- Não copiar `style=` de `src/pages/caes/index.astro`.
- O teste que zera a marca restaura no `finally` e só roda com `CI=1`.
- Se `npm run test:e2e` cair com `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321`, liberar a porta e repetir. Não é defeito da feature na primeira ocorrência isolada.
