# Feature Specification: Ajustes de contato, admin e animais

**Feature Branch**: `016-ajustes-contato-admin`

**Created**: 2026-12-19

**Status**: Draft

**Input**: User description: "CQ-020 — Lote de ajustes de contato, admin e animais (6 itens + rotas públicas). Instagram como meio padrão de reserva; tirar Endereço e Horário das opções públicas de contato; mostrar erro ao cadastrar animal; renomear cães para animais em rotas, tabela e textos; aumentar o nome do autor na ficha do livro; categorias Transporte e Hospedagem na transparência."

## Clarifications

### Session 2026-12-19

- Q: O seed de teste deve gravar um Instagram de exemplo, e o teste «contato sem invenção» passa a quantos «Ainda não informado»? → A: O seed de teste grava `instagram_url = '@caoquixote.exemplo'`. WhatsApp, Instagram e e-mail ficam: WhatsApp preenchido, Instagram preenchido, e-mail vazio. Sem os cartões Endereço e Horário, o teste passa a esperar **1** «Ainda não informado» (só o e-mail). O enunciado falava em 2 porque o seed atual ainda deixa o Instagram vazio; com Instagram no seed, 2 deixaria de ser verdade.
- Q: Qual texto exato do aviso para citar o código do livro? → A: Na ficha, perto do botão de reserva: «Cite o código do livro na mensagem (DM).» No passo «2. Reserve» de Como comprar: «Chame no Instagram para reservar e cite o código do livro».
- Q: Os nomes internos de arquivo, classe CSS e chave de mídia também mudam? → A: Rotas, tabela, textos visíveis e o cartão (`CaoCard` → `AnimalCard`) mudam. Arquivo `src/lib/caes.ts`, classes `.cao-card` / `.grade-caes` / `.carrossel-caes`, atributo `data-resumo="caes"` e prefixo de mídia `caes/` podem ficar. As consultas passam a usar a tabela `animais`.
- Q: Qual a ordem das categorias nas barras? → A: Alimentação, Gastos médicos, Medicamentos, Cuidados básicos, Transporte, Hospedagem, Outros.
- Q: A falha pré-existente da folga do cabeçalho a 1024 px rolado entra nesta entrega? → A: Não. O teste `cabecalho-disposicao-cq019c` e o CSS do cabeçalho não mudam para corrigir essa folga. Só o rótulo/href do menu, se o teste citar «Cães ajudados».

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Reservar pelo Instagram (Priority: P1)

Quem encontra um livro disponível na estante, na home ou na ficha reserva pelo Instagram do sebo, não pelo WhatsApp. O botão da ficha diz «Reservar pelo Instagram (sai do site)». Perto dele, o site pede para citar o código do livro na mensagem. Os cartões anunciam Instagram no nome acessível. O megafone da home e de doar livros diz «Chamar no Instagram (sai do site)». Como comprar diz para chamar no Instagram e citar o código. Sem Instagram configurado, esses botões somem. Livro que não está disponível continua sem botão de reserva. O WhatsApp continua só em Contato e no rodapé.

**Why this priority**: É o caminho de compra. Hoje o site manda a pessoa para o WhatsApp em vários lugares.

**Independent Test**: Com Instagram de exemplo no cadastro de teste, abrir a ficha de um livro disponível, a estante, a home e doar livros. Os CTAs de reserva e o megafone apontam para o Instagram. Contato e rodapé ainda mostram WhatsApp. Sem Instagram, os CTAs de reserva somem.

**Acceptance Scenarios**:

1. **Given** um livro disponível e Instagram configurado, **When** a pessoa abre a ficha, **Then** vê o botão «Reservar pelo Instagram (sai do site)» apontando para o perfil configurado, o aviso para citar o código na DM, e nenhum link `wa.me` nessa ficha.
2. **Given** o mesmo cadastro, **When** a pessoa vê um cartão de livro disponível na home ou na estante, **Then** o botão Reservar aponta para o Instagram e o nome acessível cita Instagram.
3. **Given** Instagram configurado, **When** a pessoa abre a home ou doar livros, **Then** o megafone diz «Chamar no Instagram (sai do site)» e aponta para o Instagram.
4. **Given** Instagram não configurado, **When** a pessoa abre a ficha de um livro disponível, **Then** não há botão de reserva.
5. **Given** um livro reservado, **When** a pessoa abre a ficha, **Then** não há botão de reserva, mesmo com Instagram configurado.
6. **Given** WhatsApp configurado, **When** a pessoa abre Contato ou o rodapé, **Then** o WhatsApp continua visível. Fora dessas duas superfícies, não há link `wa.me`.

---

### User Story 2 - Contato sem Endereço e Horário (Priority: P1)

Quem abre Contato ou o rodapé completo vê WhatsApp, Instagram e e-mail. Endereço e Horário deixam de aparecer nessas listas. A equipe ainda edita Endereço e Horário no painel. Como comprar continua citando o ponto de coleta.

**Why this priority**: Pedido direto do Felipe; a página pública não deve oferecer esses dois dados como canal de contato.

**Independent Test**: Abrir `/contato` e uma página com rodapé completo. Não há rótulo Endereço nem Horário. Abrir Configurações no painel: os dois campos continuam. Abrir a ficha de um livro: o ponto de coleta de Como comprar permanece.

**Acceptance Scenarios**:

1. **Given** a página Contato, **When** a pessoa lê os cartões, **Then** não vê «Endereço» nem «Horário».
2. **Given** o rodapé completo, **When** a pessoa lê o bloco Contato, **Then** não vê «Endereço» nem «Horário».
3. **Given** o painel em Configurações, **When** a equipe abre o formulário, **Then** os campos Endereço e Horário continuam editáveis.
4. **Given** a ficha de um livro, **When** a pessoa lê Como comprar, **Then** o passo de retirada ainda fala do ponto de coleta.

---

### User Story 3 - Erro visível ao cadastrar animal (Priority: P1)

A equipe tenta cadastrar ou editar um animal com foto inválida (arquivo que não é JPEG, PNG ou WebP, ou acima de 5 MB) ou com nome, história ou custeado fora do limite. O formulário volta com status 400, mensagem visível no mesmo padrão do novo livro, e os valores digitados preservados. Não há erro 500. O campo de foto aceita só JPEG, PNG e WebP e o formulário deixa claro o limite de 5 MB.

**Why this priority**: Hoje o cadastro falha em silêncio: a pessoa perde o que digitou e não sabe o motivo.

**Independent Test**: No painel, enviar novo animal com um arquivo de texto ou GIF e campos válidos. A mensagem de foto inválida aparece. Enviar nome com 81 caracteres. A resposta é 400 com mensagem, não 500.

**Acceptance Scenarios**:

1. **Given** o formulário de novo animal, **When** a equipe envia foto inválida e campos válidos, **Then** a página responde 400, mostra a mensagem de erro e não grava o animal.
2. **Given** o mesmo formulário, **When** a equipe envia nome com mais de 80 caracteres (ou história > 5000, ou custeado > 2000), **Then** a página responde 400 com mensagem, sem erro 500.
3. **Given** a edição de um animal, **When** a equipe envia foto inválida, **Then** a mensagem aparece e a foto anterior permanece.
4. **Given** o formulário de novo animal ou de edição, **When** a equipe olha o campo de foto, **Then** o seletor aceita só `image/jpeg,image/png,image/webp` e o texto do limite de 5 MB está visível.
5. **Given** um envio recusado, **When** o formulário reaparece, **Then** nome, história e custeado digitados continuam preenchidos.

---

### User Story 4 - Animais no lugar de cães (Priority: P1)

O conjunto de animais acolhidos passa a se chamar animais nas rotas públicas, no painel, na tabela e nos textos visíveis. A lista pública fica em `/animais` e a ficha em `/animais/<apelido>`. O painel usa `/admin/animais`. As rotas antigas `/caes` e `/admin/caes` deixam de existir, sem redirecionamento. O nome «Cão Quixote» e o texto alternativo da ilustração do cão leitor permanecem. O histórico interno continua marcando a entidade `cao`.

**Why this priority**: Decisão posterior do Felipe: renomear rotas e tabela, inclusive páginas públicas, sem páginas legadas.

**Independent Test**: Abrir `/animais`, a ficha do Rex de exemplo, o menu e `/admin/animais`. Os textos falam em animais. `/caes` e `/admin/caes` respondem 404. O sitemap lista `/animais`.

**Acceptance Scenarios**:

1. **Given** o site publicado em teste, **When** a pessoa abre `/animais`, **Then** vê o título «Animais — Cão Quixote», o h1 «Animais ajudados» e os animais publicados.
2. **Given** a ficha `/animais/rex-e2e00001`, **When** a pessoa lê a página, **Then** o kicker diz «Animal ajudado», o link de volta aponta para `/animais`, e o canonical acompanha o caminho novo.
3. **Given** o menu, **When** a pessoa lê os links, **Then** o rótulo é «Animais ajudados» e o destino é `/animais`.
4. **Given** `/caes`, `/caes/rex-e2e00001`, `/admin/caes` e `/admin/caes/novo`, **When** alguém abre esses endereços, **Then** a resposta é 404, sem redirecionar para as rotas novas.
5. **Given** o painel, **When** a equipe lê o menu, a lista, o novo, a edição, a exclusão e o resumo, **Then** os textos visíveis falam em animais («Animais», «Novo animal», «Editar animal», «Excluir animal», «animais cadastrados»). «Painel Cão Quixote» permanece.
6. **Given** a home, **When** a pessoa lê a seção de ajuda, **Then** vê «Animais que estamos ajudando», «Todos os animais ajudados» e os rótulos do carrossel com «Animais». A meta description diz «ajudamos animais de rua».
7. **Given** um animal sem foto, **When** a pessoa vê o cartão ou a ficha, **Then** o lugar da foto diz «foto do animal».
8. **Given** a ilustração do cão leitor na home e no 404, **When** a pessoa lê o texto alternativo, **Then** continua «Ilustração de um cão lendo um livro».

---

### User Story 5 - Autor maior na ficha do livro (Priority: P2)

Quem abre a ficha de um livro lê o nome do autor maior do que hoje, ainda menor que o título.

**Why this priority**: Ajuste visual pedido; não bloqueia reserva nem cadastro.

**Independent Test**: Abrir a ficha em 1440, 768 e 390. O autor está visivelmente maior que 1,25 rem e menor que o título.

**Acceptance Scenarios**:

1. **Given** a ficha de um livro, **When** a pessoa lê o autor, **Then** o tamanho da letra é maior que o atual (1,25 rem) e menor que o do título, nas três larguras de referência.

---

### User Story 6 - Transporte e Hospedagem na transparência (Priority: P2)

A equipe lança gastos de Transporte e Hospedagem. As barras públicas mostram essas categorias quando há valor no mês. Categoria inválida no envio do painel volta 400.

**Why this priority**: Completa o relatório de gastos; não bloqueia o restante do lote.

**Independent Test**: No painel, incluir um lançamento de Transporte e outro de Hospedagem. Abrir Transparência e ver os dois rótulos nas barras.

**Acceptance Scenarios**:

1. **Given** o formulário de transparência, **When** a equipe abre a lista de categorias, **Then** vê Transporte e Hospedagem além das cinco atuais.
2. **Given** um lançamento de Transporte e outro de Hospedagem no mesmo mês, **When** a pessoa abre a página pública de transparência, **Then** as barras mostram «Transporte» e «Hospedagem».
3. **Given** um envio com categoria fora da lista, **When** o painel recebe o formulário, **Then** responde 400 e não grava o item.

---

### Edge Cases

- Instagram gravado como `@usuario`, `usuario` ou URL completa gera o mesmo perfil `https://instagram.com/usuario`. Valor vazio ou só espaços equivale a Instagram ausente.
- Sem Instagram, o ícone da faixa do topo também some, como hoje.
- Foto HEIC/HEIF de celular é recusada com mensagem; o seletor de arquivo já não a oferece.
- Nome, história ou custeado só com espaços conta como vazio (obrigatório).
- Animal não publicado continua fora da lista pública e do sitemap.
- Categoria antiga (`alimentacao`, `castracao`, `medicamentos`, `cuidados`, `outros`) continua válida depois da migration.
- Livro novo: o formulário já limita título, autor e gênero no campo; o servidor ainda não valida esses tetos. Fora desta entrega: só registrar.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Os CTAs de reserva da ficha, dos cartões da home e da estante, o megafone da home e de doar livros, e o passo «2. Reserve» DEVEM usar o Instagram configurado. NÃO DEVEM apontar para `wa.me`.
- **FR-002**: O sistema DEVE montar a URL do Instagram a partir da configuração, aceitando `@usuario`, usuário puro ou URL completa. Cabeçalho, rodapé, Contato e os CTAs novos DEVEM usar essa mesma montagem. NÃO DEVE haver usuário fixo no código.
- **FR-003**: Sem Instagram configurado, os CTAs de Instagram (reserva, megafone, ícone da faixa) DEVEM sumir. Livro não disponível NÃO DEVE mostrar botão de reserva.
- **FR-004**: O botão da ficha DEVE dizer «Reservar pelo Instagram (sai do site)». Perto dele DEVE aparecer «Cite o código do livro na mensagem (DM).» O nome acessível do Reservar nos cartões DEVE citar Instagram. O megafone DEVE dizer «Chamar no Instagram (sai do site)». Como comprar DEVE dizer «Chame no Instagram para reservar e cite o código do livro».
- **FR-005**: Links `wa.me` DEVEM existir só em `/contato` e no rodapé (compacto e completo), quando o WhatsApp estiver configurado.
- **FR-006**: `/contato` e o rodapé completo NÃO DEVEM mostrar Endereço nem Horário. O painel DEVE continuar permitindo editá-los. Como comprar DEVE manter o ponto de coleta.
- **FR-007**: Novo animal e edição DEVEM mostrar erros no formulário (bloco de erros visível), responder 400 (não 500) para foto inválida e para nome fora de 1–80, história fora de 1–5000 ou custeado fora de 1–2000, e preservar os valores digitados.
- **FR-008**: O campo de foto do animal (novo e edição) DEVE aceitar só `image/jpeg,image/png,image/webp` e o formulário DEVE deixar visível o limite de 5 MB.
- **FR-009**: A tabela de animais DEVE passar a se chamar `animais`, com dados, unicidade de apelido e restrições preservados, por migration nova. Migrations antigas NÃO DEVEM ser editadas.
- **FR-010**: As rotas públicas DEVEM ser `/animais` e `/animais/<apelido>`. As rotas do painel DEVEM ser `/admin/animais`, `/admin/animais/novo`, `/admin/animais/<id>` e `/admin/animais/<id>/excluir`. `/caes`, `/caes/<apelido>`, `/admin/caes` e `/admin/caes/*` DEVEM responder 404, sem redirecionamento.
- **FR-011**: Textos visíveis do painel e do site, quando o assunto é o conjunto de animais acolhidos, DEVEM usar «Animais» / «animal» conforme o pedido. «Cão Quixote» e o texto alternativo «Ilustração de um cão lendo um livro» DEVEM permanecer. O histórico interno DEVE continuar gravando a entidade `cao`.
- **FR-012**: O sitemap DEVE listar `/animais` e as fichas `/animais/<apelido>` dos publicados, e NÃO DEVE listar `/caes`.
- **FR-013**: O nome do autor na ficha do livro DEVE ficar visivelmente maior que 1,25 rem e ainda menor que o título.
- **FR-014**: A transparência DEVE aceitar e exibir as categorias Transporte e Hospedagem no painel e nas barras públicas. Categoria inválida no envio do painel DEVE responder 400.
- **FR-015**: A referência de design (`design/design-spec.md` e `design/frontend.json`) DEVE registrar as rotas e os rótulos novos, e a troca dos CTAs de WhatsApp pelos de Instagram nas páginas sem mockup. Os PNG históricos do Figma NÃO precisam ser redesenhados.

### Key Entities

- **Animal**: animal acolhido; nome (1–80), história (1–5000), custeado (1–2000), apelido único, foto opcional, publicado, disponível para adoção, ordem.
- **Configuração do site**: WhatsApp, Instagram, e-mail, endereço, horário e demais dados já existentes. Endereço e horário continuam gravados; deixam de aparecer em Contato e no rodapé.
- **Item de transparência**: lançamento mensal com categoria entre alimentação, castração, medicamentos, cuidados, transporte, hospedagem e outros.
- **Livro**: item da estante; a reserva passa a usar o Instagram. Código do livro deve ser citado na DM.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 100% das páginas públicas de teste, links `wa.me` aparecem só em Contato e no rodapé.
- **SC-002**: Com Instagram de exemplo, 100% dos CTAs de reserva e dos megafones de teste apontam para o Instagram e citam a saída do site.
- **SC-003**: Sem Instagram, a ficha de um livro disponível não mostra botão de reserva.
- **SC-004**: Contato e rodapé completo não mostram os rótulos Endereço e Horário; Configurações ainda os edita.
- **SC-005**: Cadastro ou edição de animal com foto inválida ou campo acima do limite mostra mensagem e responde 400 em 100% dos casos de teste, sem 500.
- **SC-006**: `/animais` e `/admin/animais` respondem 200; `/caes` e `/admin/caes` respondem 404.
- **SC-007**: O autor na ficha mede mais que 20 px e menos que o título em 1440, 768 e 390 px.
- **SC-008**: Um lançamento de Transporte e outro de Hospedagem aparecem com esses rótulos nas barras públicas.
- **SC-009**: Os portões lint, typecheck, testes unitários, build e e2e passam, salvo a falha pré-existente da folga do cabeçalho a 1024 px rolado, que deve ser relatada e não alterada.

## Assumptions

- A base é a branch `015-preparo-deploy` no commit `4000c27`. A branch desta feature é `016-ajustes-contato-admin`. A 015 não recebe commits.
- Não há deploy anterior das rotas `/caes`; por isso não há redirecionamento.
- O binding de mídia continua `MEDIA`; o helper de gravação continua o já existente.
- O seed de teste passa a ter Instagram de exemplo para os botões aparecerem no fluxo padrão.
- Nomes internos (`src/lib/caes.ts`, classes CSS `cao-*`, prefixo de mídia `caes/`) podem permanecer.
- A falha da folga do cabeçalho a 1024 px rolado é pré-existente e fica fora.
- Fora de escopo: push, PR, merge, deploy, migrations remotas, workflows, `wrangler.jsonc`, Cloudflare, segredos, preview da porta 4400.
