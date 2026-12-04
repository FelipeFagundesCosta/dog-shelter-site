# Feature Specification: UI e UX do painel admin

**Feature Branch**: `007-admin-ux`

**Created**: 2026-11-21

**Status**: Draft

**Input**: User description: "CQ-010 — O miolo do painel deixa de repetir o menu. Os checkboxes de publicado e de adoção deixam de ser barras vazias, e capa e foto ficam compreensíveis. Em Transparência, Incluir não cola no valor e os Excluir encolhem e se separam. Em Configurações, as seções ganham uma linha e mais respiro. Tudo no visual da Opção A, sem reabrir o que a CQ-009 já aprovou."

## Clarifications

### Session 2026-11-21

Respostas decididas pelo analista neste ciclo (não havia pessoa disponível para escolher). Cada uma já está nos requisitos.

- Q: O miolo do painel vira atalhos com número ou só um resumo? → A: Uma frase curta e três cartões com a quantidade real de livros, de cães e de lançamentos de transparência, inclusive rascunhos. Os cartões não são links. O miolo não leva a Equipe, Configurações nem Histórico. A barra lateral continua sendo a única navegação, com os mesmos seis destinos e a mesma ordem (FR-001, FR-002).
- Q: O checkbox vira interruptor ou caixa, e o arquivo mostra o quê antes de escolher? → A: Caixa de verdade, de 16 a 24 px, com o rótulo na mesma linha. Vale para criar e editar livro e cão. A pílula Escolher arquivo permanece como já foi aprovada. Se o registro já tem capa ou foto, a edição mostra uma prévia. O nome do arquivo só aparece depois que a pessoa escolhe um. Antes disso a página não escreve "Nenhum arquivo escolhido", "No file chosen" nem "Choose File" (FR-003, FR-004, FR-005).
- Q: Quão menores ficam os Excluir, e como as seções de Configurações se separam? → A: Cada lançamento é uma linha com descrição, valor alinhado na mesma coluna e um Excluir menor que o Incluir, com pelo menos 12 px até o Excluir seguinte. O Incluir fica a pelo menos 16 px abaixo do campo Valor (R$). Em Configurações, PIX e Doação de livros ganham uma linha de 1 px e pelo menos 32 px entre o campo de cima e o título. Contato, o primeiro bloco, não ganha linha acima. O miolo de cada bloco não muda (FR-006, FR-007, FR-008).
- Q: Os identificadores dos campos mudam? → A: Não. Nomes e ids que já existem permanecem, inclusive publicado, capa e foto, e o que cada um aceita. A exclusão do lançamento continua no mesmo endereço, com a mesma confirmação. Não se cria destino novo (FR-009).
- Q: O que fica de fora se a correção tocar o mesmo arquivo? → A: Adoção, a folga de Como doar livros, animais ajudados, Gastos médicos, a etiqueta de adoção, o contraste de Sair, a entrada no painel, os fluxos de publicação e os segredos. O que já foi aprovado nesses pontos permanece (FR-010, FR-012).

### Session 2026-11-21 — ciclo 2

- Q: O Incluir e o Salvar (branco sobre `#D35013`, 19 px, peso 800, 4,26:1) precisam de um laranja mais escuro para chegar a 4,5:1? → A: Não. Esse rótulo é texto grande. O critério 1.4.3 da WCAG 2.2 (AA) pede 3:1 para texto de pelo menos 14 pt negrito (cerca de 18,67 px) e 4,5:1 para o resto. A referência visual mede branco sobre `--laranja` em 4,26:1 e só autoriza esse par em texto de pelo menos 19 px negrito (desvio aceito 1). O botão primário é fundo `--laranja` com rótulo branco a 19 px. O hover já é `--laranja-escuro` (`#B8460F`, 5,36:1). O pressionado só desce 1 px e conserva o fundo do repouso. Escurecer `--laranja` ou o repouso de `.btn-prim` mudaria o botão primário do site inteiro (Quero doar livros, Reservar, Copiar código PIX) e sairia da Opção A. O Excluir compacto, a 14 px, continua em 4,5:1. O teste deixa de aprovar o primário só porque o texto é branco: passa a medir a razão, com mínimo 3 quando o rótulo é grande e 4,5 quando não é, sem trocar a cor (FR-006, FR-012, SC-005).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Abrir o painel e ver um resumo (Priority: P1)

A pessoa da equipe abre o painel e vê a saudação curta e quantos livros, cães e lançamentos estão cadastrados. As opções Livros, Cães, Transparência, Equipe, Configurações e Histórico aparecem uma vez, na barra lateral. Não há uma segunda lista com marcadores no miolo.

**Why this priority**: É a primeira coisa que o Felipe viu ao abrir o painel. Sem isso, o restante da tarefa não tira a repetição.

**Independent Test**: Com o exemplo carregado, abrir `/admin` em 1440, 768 e 390 px. A barra tem os seis destinos. O miolo tem o título Painel, uma frase e três números que batem com a quantidade de registros, inclusive rascunho. Não há lista nem link no miolo para esses seis destinos.

**Acceptance Scenarios**:

1. **Given** o painel aberto em 1440 px, **When** a pessoa olha a página, **Then** a barra lateral lista Livros, Cães, Transparência, Equipe, Configurações e Histórico, nessa ordem, e o miolo não repete esses seis itens como lista nem como links.
2. **Given** o mesmo painel em 768 e em 390 px, **When** a navegação do painel está no disclosure, **Then** o miolo continua sem essa lista. Não há rolagem horizontal.
3. **Given** o banco de exemplo da suíte automática (4 livros, 4 cães, 3 lançamentos), **When** a pessoa lê os cartões, **Then** os números são 4, 4 e 3. O cão rascunho entra na conta dos cães.
4. **Given** um banco sem livros, sem cães e sem lançamentos, **When** a pessoa abre o painel, **Then** os três cartões mostram 0. A frase e os cartões continuam visíveis.
5. **Given** o miolo, **When** a pessoa tenta clicar num cartão, **Then** o cartão não navega. A barra continua levando aos mesmos endereços de antes.

---

### User Story 2 - Marcar publicado e escolher capa ou foto (Priority: P1)

Em criar e editar livro, e em criar e editar cão, Publicado é uma caixa ao lado da palavra, não uma barra arredondada vazia. No cão, Disponível para adoção é a segunda caixa, do mesmo jeito. Nova capa, Capa, Nova foto e Foto mostram o rótulo e a pílula Escolher arquivo, com folga, e a prévia quando já existe imagem.

**Why this priority**: O Felipe apontou o campo vazio e a capa ruim no livro e as duas seções vazias no cão. A causa é o mesmo visual de campo de texto vazando para a caixa e para o arquivo.

**Independent Test**: Abrir editar livro, novo livro, editar cão e novo cão em 1440, 768 e 390 px. Cada caixa mede entre 16 e 24 px, fica na mesma linha do rótulo e, quando marcada, mostra a marca. A pílula diz Escolher arquivo, não ocupa a largura do título, e um arquivo de teste ainda entra no campo. Salvar e Excluir continuam separados do grupo do arquivo por pelo menos 16 px.

**Acceptance Scenarios**:

1. **Given** um livro de exemplo na edição, **When** a pessoa olha Publicado, **Then** vê uma caixa de 16 a 24 px na mesma linha da palavra Publicado, não uma barra da largura do formulário acima ou abaixo do rótulo. Se o livro está publicado, a marca é visível.
2. **Given** a edição de um cão, **When** a pessoa olha Publicado e Disponível para adoção, **Then** as duas são caixas desse tamanho, cada uma na linha do próprio rótulo, sem barra vazia.
3. **Given** criar livro e criar cão, **When** a pessoa olha as mesmas caixas, **Then** o mesmo visual vale, e os nomes dos campos continuam os de antes.
4. **Given** Nova capa, Capa, Nova foto ou Foto, **When** a pessoa olha o grupo, **Then** vê o rótulo em maiúsculas, a pílula Escolher arquivo (texto branco, raio de pílula, Nunito 800) e pelo menos 8 px entre o rótulo e a pílula. A pílula não estica até a largura do campo de título.
5. **Given** um registro que já tem capa ou foto e um endereço público de mídia, **When** a pessoa abre a edição, **Then** vê uma prévia com texto alternativo, com o lado maior de no máximo 96 px. Sem mídia, não há imagem quebrada.
6. **Given** a pessoa escolhe um arquivo, **When** o campo recebe o arquivo, **Then** o nome do arquivo aparece no grupo. Antes da escolha, a página não contém "Nenhum arquivo escolhido", "No file chosen" nem "Choose File".
7. **Given** o grupo do arquivo, Salvar e Excluir, **When** a pessoa olha em 1440, 768 e 390 px, **Then** há pelo menos 16 px entre o grupo e Salvar e entre Salvar e Excluir, sem rolagem horizontal.

---

### User Story 3 - Incluir e excluir lançamentos sem colar (Priority: P2)

Em Transparência, o botão Incluir não encosta no campo Valor (R$). Na lista do mês, cada lançamento alinha a descrição e o valor, e o Excluir é menor que o Incluir, com folga até o próximo.

**Why this priority**: O Felipe pediu margem no Incluir e Excluir menores para eles deixarem de ficar colados. A ação de apagar não muda.

**Independent Test**: Abrir `/admin/transparencia` com pelo menos dois lançamentos no mesmo mês, em 1440, 768 e 390 px. Medir pelo menos 16 px entre o campo Valor e o Incluir. Os valores do mês compartilham a mesma coluna. Entre um Excluir e o próximo há pelo menos 12 px. O Excluir tem texto de no máximo 14 px e preenchimento vertical de no máximo 8 px, e continua legível sobre o próprio fundo.

**Acceptance Scenarios**:

1. **Given** o formulário de novo lançamento, **When** a pessoa olha Valor (R$) e Incluir, **Then** há pelo menos 16 px entre a base do campo e o topo do botão, nas três larguras.
2. **Given** dois lançamentos no mesmo mês, **When** a pessoa lê a lista, **Then** cada um é uma linha com descrição, valor e Excluir. As bordas esquerdas dos valores diferem no máximo 4 px. Os Excluir não se encostam: há pelo menos 12 px entre um e o próximo.
3. **Given** o Excluir da lista, **When** a pessoa compara com Incluir, **Then** o Excluir é menor (texto até 14 px, preenchimento vertical até 8 px) e o texto não usa a cor do fundo em repouso, hover, foco, pressionado nem visitado.
4. **Given** um lançamento, **When** a pessoa confirma Excluir, **Then** a exclusão segue o mesmo endereço e a mesma confirmação de antes. Nenhum destino novo aparece.
5. **Given** um mês sem lançamentos ou a lista vazia, **When** a pessoa olha o formulário, **Then** o Incluir continua com a mesma folga. Não surge uma pilha de botões vazios.

---

### User Story 4 - Separar as seções de Configurações (Priority: P2)

Em Configurações, Contato, PIX e Doação de livros continuam com os mesmos campos. O que muda é o intervalo: PIX não cola no último campo de Contato, e Doação de livros não cola no último campo de PIX. Uma linha marca a troca de seção.

**Why this priority**: O Felipe disse que cada seção, por dentro, está boa. Falta separação. Não se redesenha o bloco.

**Independent Test**: Abrir `/admin/configuracoes` em 1440, 768 e 390 px. Entre a base do campo Horário e o título PIX há pelo menos 32 px e uma linha de 1 px. O mesmo entre o último campo de PIX e o título Doação de livros. Contato não ganha uma linha entre o título da página e o próprio título. Os rótulos, a ordem e os valores dos campos permanecem.

**Acceptance Scenarios**:

1. **Given** Configurações com Contato preenchido, **When** a pessoa olha Horário e o título PIX, **Then** vê uma linha horizontal de 1 px e pelo menos 32 px entre a base do campo e o título.
2. **Given** o bloco PIX, **When** a pessoa olha o último campo e o título Doação de livros, **Then** a mesma linha e a mesma folga mínima se repetem.
3. **Given** o título Contato, **When** a pessoa olha acima dele, **Then** não há uma linha divisória entre o título da página e Contato.
4. **Given** os campos de Contato, PIX e Doação de livros, **When** a pessoa compara com o que já existia, **Then** rótulos, ordem, tipos e identificadores são os mesmos. Nada de campo novo ou campo removido.
5. **Given** 390 px, **When** a pessoa rola a página, **Then** a linha não provoca rolagem horizontal e o título não encosta no campo de cima.

---

### Edge Cases

- Banco vazio: os três cartões mostram 0. Não se esconde o resumo.
- Caixa desmarcada: continua uma caixa pequena, não uma barra vazia.
- Livro ou cão sem capa e sem foto: não há imagem quebrada nem a frase "Nenhum arquivo escolhido".
- Endereço público de mídia ausente, mesmo com chave gravada: não se desenha a prévia.
- Nome de arquivo longo: o nome quebra dentro do miolo, sem alargar a página.
- Descrição longa de lançamento: a linha quebra e o Excluir continua na linha, sem cobrir o valor.
- Um único lançamento no mês: o Excluir compacto aparece uma vez, com a mesma folga interna da linha.
- Largura 390 px: a lista de lançamentos pode empilhar valor e botão, mas dois Excluir seguidos não ficam com menos de 12 px entre eles, e a página não rola na horizontal.
- Foco por teclado: a caixa, a pílula, Incluir, Excluir e Salvar mostram anel de foco visível.
- O botão Sair da barra escura não é redesenhado. O contraste já aprovado permanece em repouso, hover, foco, pressionado e visitado.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Ao abrir `/admin`, o miolo não contém a lista com marcadores nem um conjunto de links para Livros, Cães, Transparência, Equipe, Configurações e Histórico. A barra lateral (ou o disclosure abaixo de 1024 px) continua com esses seis itens, nessa ordem, nos mesmos endereços. Nenhum destino novo é criado.
- **FR-002**: O miolo mostra um único título principal "Painel", a frase "Resumo do que está cadastrado." e exatamente três cartões: livros cadastrados, cães cadastrados e lançamentos. Cada número é a quantidade de registros daquele tipo no banco, inclusive não publicados. Zero aparece como 0. Os cartões não são links. O visual segue a Opção A: cartão creme-claro, borda marinho, número em destaque laranja, legenda em texto.
- **FR-003**: Em criar e editar livro e em criar e editar cão, cada caixa (Publicado; no cão, também Disponível para adoção) é uma caixa de 16 a 24 px de largura e de altura, na mesma linha do rótulo, com a marca visível quando ligada. Não é uma barra arredondada da largura do formulário. O rótulo não fica só acima nem só abaixo da caixa.
- **FR-004**: Os grupos Capa, Nova capa, Foto e Nova foto mantêm a pílula já aprovada: texto visível "Escolher arquivo", Nunito 800, raio de pílula, texto branco sobre marinho, controle de arquivo oculto com o mesmo id, o mesmo name e o mesmo accept de antes. Anexar um arquivo continua funcionando. A pílula não estica até a largura do campo de título. Há pelo menos 8 px entre o rótulo maiúsculo e a pílula, sem dar margem superior à própria pílula.
- **FR-005**: Se o registro tem capa ou foto e há endereço público de mídia, a edição mostra uma prévia com texto alternativo e lado maior de no máximo 96 px. Depois que a pessoa escolhe um arquivo, o nome dele aparece no grupo. Antes da escolha, o texto da página não contém "Choose File", "No file chosen" nem "Nenhum arquivo escolhido". Sem mídia, não há imagem quebrada.
- **FR-006**: Em `/admin/transparencia`, a distância entre a base do campo Valor (R$) e o topo do botão Incluir é de pelo menos 16 px em 1440, 768 e 390 px. O Incluir é o botão primário da Opção A: texto branco, Nunito 800, 19 px, fundo `--laranja` (`#D35013`) em repouso, foco e pressionado, e fundo `--laranja-escuro` (`#B8460F`) no hover. 19 px com peso 800 é texto grande: o mínimo é 3 para 1. O par branco/`#D35013` mede 4,26:1 e permanece. O hover mede 5,36:1 e permanece. Não se troca o laranja do repouso por um tom mais escuro para perseguir 4,5:1.
- **FR-007**: Cada lançamento do mês é uma linha com descrição, valor e Excluir. Os valores do mesmo mês alinham a borda esquerda com tolerância de 4 px. O Excluir da lista é menor que o Incluir: texto de no máximo 14 px e preenchimento vertical de no máximo 8 px. Há pelo menos 12 px entre um Excluir e o próximo. A cor do texto do Excluir não é a cor do fundo do botão, nem fica abaixo de 4,5 para 1, em nenhum estado. O endereço e a confirmação da exclusão não mudam.
- **FR-008**: Em `/admin/configuracoes`, os títulos depois do primeiro (PIX e Doação de livros) têm uma linha horizontal de 1 px na cor marinho. A folga é medida da base da caixa do último campo da seção anterior até o topo da caixa do título, e é de pelo menos 32 px. A linha é a borda superior desse título. O título Contato não ganha essa linha acima dele. Rótulos, ordem, tipos e identificadores dos campos de Contato, PIX e Doação de livros permanecem.
- **FR-009**: Nenhum id ou name já existente de controle do painel muda. No livro, o publicado continua com id e name `publicado`, e a capa continua com id e name `capa` e accept `image/jpeg,image/png,image/webp`. No cão, os names `publicado` e `disponivel_para_adocao` permanecem, e a foto continua com id e name `foto` e accept `image/*`. Não se acrescenta id onde hoje não há.
- **FR-010**: Não há regressão do que a CQ-009 aprovou: aba e página de adoção, folga de Como doar livros, rótulo animais ajudados, rótulo Gastos médicos, etiqueta Disponível para adoção e o botão Sair (texto e borda pêssego na barra escura; no hover e no pressionado o fundo é o azul do painel; anel de foco pêssego). A entrada no painel não muda.
- **FR-011**: Em 390, 768 e 1440 px, as páginas `/admin`, criar e editar livro, criar e editar cão, `/admin/transparencia` e `/admin/configuracoes` não rolam na horizontal. Cada uma tem um único título principal. Caixa, pílula, Incluir, Excluir e Salvar mostram foco visível. A verificação automática de acessibilidade não aponta violação grave ou crítica nessas rotas.
- **FR-012**: Nenhum texto de botão nessas páginas usa a mesma cor do fundo efetivo do botão, em repouso, hover, foco, pressionado ou visitado. O limiar depende do tamanho. Rótulo com pelo menos 19 px e peso pelo menos 700 fica em pelo menos 3 para 1. Qualquer outro rótulo fica em pelo menos 4,5 para 1. O primário (Incluir, Salvar e os demais com a mesma classe) permanece branco sobre `--laranja` no repouso, no foco e no pressionado, e branco sobre `--laranja-escuro` no hover. Botão que já passa não muda de cor, salvo o Excluir da lista de lançamentos, que só encolhe. Não há estilo inline novo nem desenho embutido em endereço `data:`. Fluxos de integração, identificadores de publicação e segredos ficam intocados.

### Key Entities *(include if feature involves data)*

- **Resumo do painel**: três números calculados na hora, não gravados. Livros cadastrados é a quantidade de livros. Cães cadastrados é a quantidade de cães, publicados ou não. Lançamentos é a quantidade de itens de transparência. Não inclui equipe, configurações nem histórico.
- **Caixa de publicação**: o campo que o livro e o cão já têm para publicado, e o campo que o cão já tem para disponível para adoção. Esta tarefa não muda o valor gravado nem o significado. Só muda como a caixa aparece.
- **Lançamento**: o item de transparência que o painel já lista por mês. Descrição, valor e exclusão continuam os mesmos. Muda a linha e o tamanho do Excluir.
- **Seção de configuração**: Contato, PIX e Doação de livros, na ordem que já existe. Os campos não mudam. Muda só a separação entre uma seção e a seguinte.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 1440, 768 e 390 px, a pessoa vê os seis destinos do painel uma única vez, na navegação. O miolo responde quantos livros, cães e lançamentos existem, sem uma segunda lista. Na suíte automática os números são 4, 4 e 3.
- **SC-002**: Em criar e editar livro e cão, 100% das caixas Publicado e Disponível para adoção medem entre 16 e 24 px e ficam na mesma linha do rótulo. A barra vazia da largura do formulário não aparece.
- **SC-003**: A pílula Escolher arquivo continua dizendo isso, com texto branco e raio de pílula, e um arquivo de teste ainda é aceito pelo campo. Quando já há imagem pública, a prévia aparece. O nome do arquivo aparece só depois da escolha.
- **SC-004**: Em 1440, 768 e 390 px, Incluir fica a pelo menos 16 px de Valor (R$), dois Excluir da lista ficam a pelo menos 12 px um do outro, e PIX e Doação de livros ficam a pelo menos 32 px do campo anterior, com uma linha de 1 px entre as seções.
- **SC-005**: Nenhum botão dessas páginas fica abaixo do limiar AA do próprio texto: 3 para 1 quando o rótulo tem pelo menos 19 px e peso pelo menos 700, e 4,5 para 1 nos demais. O primário branco sobre `#D35013` a 19 px (4,26:1) conta como aprovado e não muda de cor. Sair continua pêssego sobre a barra escura, como já aprovado.
- **SC-006**: Quem usa teclado alcança cada caixa e a pílula e vê o foco. A verificação automática não aponta violação grave ou crítica em `/admin`, na edição de livro, na edição de cão, em Transparência e em Configurações. Não há rolagem horizontal nessas rotas nas três larguras.

## Assumptions

- A base é a branch `006-adocao` no commit `1929c5b`. A `main` ainda não contém o site implementado. A feature continua dessa branch, não de uma `main` vazia.
- Prioridade P1 ou P2 aqui é só a ordem de entrega. As quatro histórias são obrigatórias no aceite. Faltar qualquer uma reprova, nas três larguras.
- "Cor parecida" significa a mesma cor, ou um contraste abaixo do limiar AA, entre o texto do botão e o fundo efetivo (o fundo pintado, ou a superfície atrás quando o botão é transparente). Texto grande (pelo menos 19 px e peso pelo menos 700) tem limiar 3 para 1. O resto tem limiar 4,5 para 1. Branco sobre `#D35013` a 19 px e peso 800 (4,26:1) é o botão primário da Opção A e não é defeito.
- Os cartões não repetem o menu porque não são links e as legendas são "livros cadastrados", "cães cadastrados" e "lançamentos", não os seis rótulos da barra.
- A caixa é a caixa nativa do navegador, pintada com a cor marinho da paleta. Não é um interruptor. Não se desenha um tique com imagem embutida em `data:`.
- A folga de 8 px acima da pílula fica no grupo ou no rótulo. A própria pílula continua sem margem superior, para não desfazer a pílula já aprovada.
- O Excluir compacto vale só para os botões da lista de lançamentos. O link Excluir livro e o link Excluir do cão continuam no tamanho atual.
- No celular, o alvo do Excluir compacto fica com pelo menos 24 px nos dois eixos. A folga de 12 px entre um e outro cobre o pedido de separação. Não se volta ao botão grande para perseguir 44 px, porque foi esse tamanho que colou os Excluir.
- A linha entre seções é marinho, 1 px, na largura do conteúdo. O primeiro título, Contato, não a recebe.
- A frase do miolo é exatamente "Resumo do que está cadastrado."
- Na suíte automática o exemplo tem 4 livros, 4 cães (um deles rascunho) e 3 lançamentos. No exemplo longo do sebo são 16 livros, 4 cães e 12 lançamentos. Os cartões mostram o que estiver no banco daquela execução, não um número fixo escrito na página.
- Não há quadro novo no Figma para estas telas. A emenda escrita na referência visual prevalece. PNG e a fonte do Figma não mudam.
- Não há pessoa para escolher entre cartão-link e cartão estático, nem entre interruptor e caixa. As decisões desta sessão são as que valem.
