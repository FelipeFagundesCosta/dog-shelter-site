# Feature Specification: Aba e página de adoção

**Feature Branch**: `006-adocao`

**Created**: 2026-11-21

**Status**: Draft

**Input**: User description: "CQ-009 — Uma aba e uma seção mostram os cães disponíveis para adoção. Em Como doar livros, Entrega, as caixas do que se aceita e o megafone deixam de ficar colados. O indicador passa a se chamar animais ajudados, neutro quanto à espécie. O botão Sair do painel fica legível, porque hoje o texto está da mesma cor do fundo."

## Clarifications

### Session 2026-11-21

Respostas decididas pelo analista neste ciclo (não havia pessoa disponível para escolher). Cada uma já está nos requisitos.

- Q: Onde a aba Adoção entra no menu, e a ficha de um cão disponível marca Adoção ou Cães ajudados? → A: A ordem fica A estante, Como doar, Cães ajudados, Adoção, Transparência, Contato, e o botão Quero doar livros continua por último. A página `/adocao` marca Adoção. A ficha `/caes/{slug}` marca Cães ajudados mesmo quando o cão está disponível para adoção, porque o endereço da ficha continua debaixo de Cães ajudados. O vão entre a marca e A estante e o menu hambúrguer abaixo de 1024 px não mudam (FR-001, FR-002).
- Q: A seção da home some quando não há ninguém disponível, ou mostra o aviso vazio? → A: Some por inteiro, sem título. A página `/adocao` é que mostra o aviso amigável e o caminho de contato. A seção Cães que estamos ajudando não sai e não muda de regra (FR-007, FR-005).
- Q: Quantos animais a home mostra nessa seção, e para onde vai Ver todos? → A: Até três, na mesma ordem da seção Cães que estamos ajudando (a ordem da equipe e, no empate, o nome). Ver todos leva a `/adocao` mesmo quando há um, dois ou três. Quem não cabe nesses três aparece na página (FR-007).
- Q: O interesse em adotar abre um formulário novo? → A: Não. O botão Falar com o sebo leva à página de contato que já existe, com ou sem animais na lista. Não há formulário novo, nem mensagem automática por WhatsApp ou e-mail. O Instagram continua só onde já aparecia (FR-006).
- Q: Qual folga copia o espaçamento de Como doar livros, e de que cor fica o texto de Sair? → A: A folga de referência é a que já existe entre o último passo e as caixas A gente aceita / Não dá pra aceitar. A mesma folga, com tolerância de 2 px, separa essas caixas de Entrega e separa Entrega do megafone, em 1440, 768 e 390 px. As duas caixas não mudam de tamanho nem de alinhamento. A home não ganha essa folga. O texto de Sair fica claro sobre a barra escura em todos os estados, no nível AA de texto normal, com anel de foco visível. O endereço de saída não muda (FR-009, FR-011).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Achar quem está disponível para adoção (Priority: P1)

A visitante vê a aba Adoção no menu do computador e no menu do celular. A aba abre uma página pública que lista só os animais já publicados e marcados como disponíveis para adoção. Cada um mostra foto (ou o lugar de foto que o site já usa), nome, um trecho da história, a etiqueta de adoção que já existe, e leva à ficha do animal. Quem está publicado sem essa marca continua em Cães ajudados. Rascunho não aparece.

**Why this priority**: É o pedido central do Felipe. Sem a aba e a página, o restante da tarefa não entrega a adoção.

**Independent Test**: Com o exemplo que tem pelo menos dois publicados disponíveis, um publicado sem a marca e um rascunho com a marca, abrir `/adocao` no computador e no celular. Os dois disponíveis aparecem com foto ou lugar de foto, nome, história, etiqueta e link para a ficha. O publicado sem marca e o rascunho não aparecem. A aba Adoção está marcada. Na ficha de um disponível, a aba marcada volta a ser Cães ajudados.

**Acceptance Scenarios**:

1. **Given** o menu no computador (1440 px), **When** a visitante lê a navegação, **Then** vê Adoção entre Cães ajudados e Transparência, e o clique abre `/adocao`. Quero doar livros continua o último item. A marca Cão Quixote não cola nos links.
2. **Given** a largura de 390 px ou 768 px e o menu fechado, **When** a visitante abre o hambúrguer, **Then** Adoção está na lista, o cabeçalho fechado continua cabendo em uma linha, e o clique em Adoção abre `/adocao` e fecha o menu.
3. **Given** dois animais publicados e disponíveis, **When** a visitante abre `/adocao`, **Then** os dois aparecem, cada um com foto ou o lugar de foto já usado, nome, história curta, a etiqueta Disponível para adoção, e o nome leva à ficha `/caes/{slug}`.
4. **Given** um animal publicado sem a marca e um rascunho com a marca, **When** a visitante abre `/adocao`, **Then** nenhum dos dois aparece. O publicado sem a marca continua em Cães ajudados e na seção Cães que estamos ajudando.
5. **Given** a visitante está em `/adocao`, **When** ela olha o menu, **Then** Adoção é o item marcado. **Given** ela abre a ficha de um animal disponível, **When** olha o menu, **Then** o item marcado é Cães ajudados.

---

### User Story 2 - Ver alguns disponíveis já na página inicial (Priority: P2)

A página inicial ganha a seção Disponíveis para adoção, no mesmo espírito da faixa de cães que o sebo já ajuda: alguns cartões e um caminho para ver todos. A seção de quem o sebo está ajudando permanece, com a lista de publicados em geral.

**Why this priority**: O Felipe pediu a aba e a seção juntas. A página sozinha já entrega a lista; a seção é o atalho na entrada.

**Independent Test**: Com dois ou três disponíveis, a home mostra o título Disponíveis para adoção, esses cartões (no máximo três) e Ver todos, que abre `/adocao`. Com nenhum disponível, esse título não existe na home. Cães que estamos ajudando continua no lugar, listando publicados.

**Acceptance Scenarios**:

1. **Given** pelo menos um animal publicado e disponível, **When** a visitante lê a home, **Then** vê o título Disponíveis para adoção, até três cartões e o caminho Ver todos para `/adocao`.
2. **Given** mais de três disponíveis, **When** a visitante lê a home, **Then** vê só três, na ordem da equipe, e Ver todos leva ao restante.
3. **Given** nenhum publicado com a marca, **When** a visitante lê a home, **Then** a seção não aparece, nem o título. Cães que estamos ajudando continua.
4. **Given** a home com disponíveis, **When** a visitante compara com Cães que estamos ajudando, **Then** a seção antiga continua mostrando publicados em geral, inclusive quem não está disponível para adoção.

---

### User Story 3 - Separar os blocos de Como doar livros (Priority: P2)

Em Como doar livros, o último passo, as caixas A gente aceita e Não dá pra aceitar, o bloco Entrega e o megafone deixam de se encostar. A folga entre esses blocos é a mesma que já existe entre o passo e as caixas.

**Why this priority**: Na captura do Felipe a caixa A gente aceita encosta em Entrega. É correção pontual; o resto dessa página já foi aprovado.

**Independent Test**: Em 1440, 768 e 390 px, medir a folga entre o último passo e as caixas, entre as caixas e Entrega, e entre Entrega e o megafone. As três folgas diferem no máximo 2 px e nenhuma é zero. As duas caixas continuam com a mesma largura e, de 768 px em diante, a mesma altura.

**Acceptance Scenarios**:

1. **Given** Como doar livros com passo, caixas, Entrega e megafone, **When** a visitante olha em 1440, 768 e 390 px, **Then** há uma folga visível entre as caixas e Entrega e entre Entrega e o megafone, igual à folga que já separa o último passo das caixas.
2. **Given** as duas caixas, **When** a visitante as compara, **Then** continuam com a mesma largura e, lado a lado, a mesma altura e o mesmo alinhamento de topo e base.
3. **Given** a home, **When** a visitante olha Como doar seus livros, **Then** o espaçamento dessa seção não foi alterado por esta correção.
4. **Given** o WhatsApp não está cadastrado e o megafone não aparece, **When** a visitante lê a página, **Then** Entrega continua separado das caixas pela mesma folga, sem um buraco no lugar do megafone.

---

### User Story 4 - Ler animais ajudados (Priority: P2)

O indicador que se chamava animais atendidos passa a se chamar animais ajudados. O texto não trata o número como se o sebo só pudesse ajudar cães. A conta não muda: é a quantidade de registros publicados. O indicador animais para adoção permanece.

**Why this priority**: O Felipe quer o nome neutro porque o sebo também pode ajudar gatos e outros bichos. Não é um cadastro novo de espécies.

**Independent Test**: Na home, o terceiro cartão diz animais ajudados e o quarto continua animais para adoção. Uma busca pelo texto antigo animais atendidos na interface pública e no painel não acha nada. O número do terceiro cartão continua igual à quantidade de publicados. Não surge uma ficha de gato.

**Acceptance Scenarios**:

1. **Given** a faixa de impacto, **When** a visitante lê os quatro cartões, **Then** a ordem é livros vendidos, arrecadados, animais ajudados e animais para adoção.
2. **Given** a interface pública e o painel, **When** a pessoa procura a expressão animais atendidos, **Then** não encontra. Cães ajudados e Cães que estamos ajudando continuam com esses nomes.
3. **Given** três registros publicados, **When** a visitante lê o terceiro cartão, **Then** o número é 3, tenham ou não a marca de adoção.

---

### User Story 5 - Ler o botão Sair (Priority: P1)

No topo do painel, o botão Sair deixa de ser só um contorno. O texto fica legível em repouso, ao passar o mouse, com foco, pressionado e visitado. Os outros botões em pílula do painel não podem ter o texto da mesma cor, ou de cor parecida, que o fundo do próprio botão.

**Why this priority**: O texto invisível impede a pessoa de sair. É falha de contraste, não um redesenho do acesso.

**Independent Test**: Entrar no painel em 1440, 768 e 390 px. O rótulo Sair é legível na barra escura em todos os estados, com anel de foco visível, e o acionamento continua levando à saída já existente. Nenhum botão em pílula do painel (Painel, Livros, Cães, Transparência, Equipe, Configurações, Histórico e os controles dessas páginas) tem o texto da mesma cor do fundo.

**Acceptance Scenarios**:

1. **Given** o topo do painel, **When** a pessoa olha Sair, **Then** lê a palavra Sair, não só o contorno, e o contraste atende o nível AA de texto normal.
2. **Given** o mouse sobre Sair, o foco no botão, o botão pressionado e, se o navegador marcar o link como visitado, **When** a pessoa olha de novo, **Then** o texto continua legível e o anel de foco aparece no foco.
3. **Given** qualquer outro botão em pílula do painel, **When** a pessoa o vê em repouso, hover, foco e pressionado, **Then** o texto não usa a mesma cor nem uma cor parecida com o fundo daquele botão.
4. **Given** o botão Sair, **When** a pessoa o aciona, **Then** o navegador vai para a saída que o painel já usava. O modo de entrar no painel não muda.

---

### Edge Cases

- Nenhum disponível: a home não mostra a seção; `/adocao` mostra o aviso e o botão de contato, sem lista vazia.
- Um só disponível: a home mostra esse um e Ver todos; a página mostra esse um.
- Mais de três: a home mostra três; a página mostra todos.
- Publicado sem a marca: entra em Cães ajudados e em Cães que estamos ajudando; não entra em `/adocao` nem na seção nova.
- Rascunho com a marca ligada: não aparece em lugar público e não entra na conta de animais para adoção.
- Rascunho sem a marca: continua oculto.
- Ficha de slug inexistente ou de rascunho: continua a página de não encontrado.
- Megafone ausente porque não há WhatsApp: a folga entre as caixas e Entrega permanece; não se reserva espaço para o megafone.
- Instagram não cadastrado: Falar com o sebo continua levando ao contato.
- Texto de Sair igual à barra, ou texto escuro sobre o fundo escuro do hover: reprovado.
- Botão do painel que já está legível: não se troca a cor só por trocar.
- De 1024 px em diante, se o espaço de 32 px entre os links fizer a página rolar na horizontal, só esse espaço pode diminuir, até o piso de 16 px, o bastante para a rolagem sumir. O vão da marca até A estante não encolhe. O hambúrguer continua abaixo de 1024 px. O botão Quero doar livros não muda de tamanho.
- Ampliação de texto e teclado: Adoção é alcançável por tabulação, o foco é visível, e a página nova não cria rolagem horizontal em 390, 768 ou 1440 px.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O menu público, no computador e no hambúrguer abaixo de 1024 px, inclui o item Adoção apontando para `/adocao`, entre Cães ajudados e Transparência. A ordem completa é A estante, Como doar, Cães ajudados, Adoção, Transparência, Contato e, por último, Quero doar livros. O vão entre a marca e A estante permanece o já aprovado (56 px, tolerância de 8 px, de 1024 px em diante). O cabeçalho fechado abaixo de 1024 px continua com no máximo 140 px. Os links não colam de novo no nome Cão Quixote.
- **FR-002**: O item da página atual continua com marca-texto. `/adocao` marca Adoção. `/caes` e a ficha `/caes/{slug}` marcam Cães ajudados, esteja o animal disponível para adoção ou não. `/doar` continua sem marcar Como doar. A ficha de um livro continua marcando A estante.
- **FR-003**: A página `/adocao` lista somente registros publicados com a marca de disponível para adoção ligada. Cada item reutiliza o cartão de animal já existente: foto ou o lugar de foto já existente, nome, a história curta já gravada, e a etiqueta Disponível para adoção já existente. O nome leva à ficha `/caes/{slug}`.
- **FR-004**: Registro só publicado, sem a marca, não entra em `/adocao` nem na seção Disponíveis para adoção. Continua em Cães ajudados e em Cães que estamos ajudando. Rascunho não aparece em nenhuma dessas superfícies, mesmo com a marca ligada.
- **FR-005**: Sem nenhum publicado com a marca, `/adocao` mostra um aviso em português, no tom do sebo, neutro quanto à espécie, e não uma lista vazia. O texto exato é: "Nenhum animal está disponível para adoção agora. Quando aparecer um, ele fica aqui."
- **FR-006**: A página `/adocao` oferece o caminho Falar com o sebo para a página de contato já existente, tanto com itens na lista quanto no aviso vazio. Com itens, a frase acima do botão é "Gostou de algum? Fala com o sebo." Não se cria formulário, integração de WhatsApp nem e-mail transacional.
- **FR-007**: A home ganha a seção Disponíveis para adoção depois de Cães que estamos ajudando e antes de Para onde vai cada real. Mostra no máximo três publicados com a marca, na mesma ordem da seção de quem o sebo está ajudando, e o caminho Ver todos para `/adocao`. Com zero, a seção inteira fica de fora, inclusive o título. A seção Cães que estamos ajudando não é removida nem passa a filtrar pela marca.
- **FR-008**: O cartão animais para adoção continua contando só publicados com a marca ligada. O cartão animais ajudados continua contando todos os publicados. Zero aparece como 0. Não se cria cadastro de gatos nem outra espécie nesta tarefa.
- **FR-009**: Em Como doar livros, a folga vertical entre as caixas A gente aceita / Não dá pra aceitar e o bloco Entrega, e a folga entre Entrega e o bloco do megafone, são iguais à folga já existente entre o último passo e essas caixas, com tolerância de 2 px, em 1440, 768 e 390 px. Nenhuma dessas folgas é zero. O tamanho e o alinhamento iguais das duas caixas permanecem. A home não herda essa folga extra. Sem megafone, não há vão fantasma.
- **FR-010**: Onde o rótulo visível era animais atendidos, passa a ser animais ajudados, em minúsculas como os outros rótulos da faixa. A redação desse indicador não diz que o sebo só ajuda cães. Cães ajudados, Cães que estamos ajudando e animais para adoção não são renomeados. A expressão animais atendidos não permanece na interface pública, no painel, nos textos de exemplo visíveis nem nos testes.
- **FR-011**: O botão Sair da barra escura do painel tem o rótulo legível em repouso, hover, foco, pressionado e visitado, com contraste de texto normal no nível AA (pelo menos 4,5 para 1) e anel de foco visível. Nenhum texto de botão usa a mesma cor, ou uma cor de contraste abaixo desse nível, que o fundo do próprio botão, em qualquer desses estados, inclusive nos outros botões em pílula do painel. Botão que já passa não muda de cor. Sair continua levando à saída já existente do portão. O modo de entrar no painel não muda.
- **FR-012**: `/adocao` entra no mapa do site. A página tem um único título principal, idioma português, título de janela, descrição e dados básicos de compartilhamento no mesmo padrão das outras páginas públicas. A verificação automática de acessibilidade não aponta violação grave ou crítica nessa rota. Não há rolagem horizontal em 390, 768 ou 1440 px.
- **FR-013**: Os exemplos e a suíte automática trazem pelo menos dois publicados com a marca, um publicado sem a marca e um rascunho com a marca. São dados de exemplo, não animais reais. O aviso vazio é coberto por um teste que desliga a marca e a restaura em seguida, para não deixar a suíte sem os exemplos.
- **FR-014**: Não se reescrevem as migrações já aplicadas. Não se altera o acesso, o rótulo Gastos médicos, a chave interna dessa categoria, a etiqueta de adoção nem as correções visuais já aprovadas, salvo a folga do FR-009, o rótulo do FR-010 e o contraste do FR-011. A expressão castrações pagas continua ausente. Não há estilo inline novo nem desenho embutido em endereço `data:`. Fluxos de integração, identificadores de publicação e segredos ficam intocados.

### Key Entities *(include if feature involves data)*

- **Animal publicado**: o registro que o site já guarda (hoje, cão). Continua com nome, história, o que foi custeado, foto, visibilidade, ordem e a marca de disponível para adoção. Esta tarefa não acrescenta campo nem espécie nova. Entra na página e na seção de adoção só quando está publicado e com a marca ligada.
- **Indicador da faixa**: número calculado, não gravado. Animais ajudados é a quantidade de registros publicados. Animais para adoção é a quantidade de publicados com a marca ligada.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: No computador, a visitante abre a lista de adoção com um clique em Adoção. No celular, abre com o hambúrguer e um segundo clique. A página mostra os publicados disponíveis do exemplo.
- **SC-002**: Em uma passagem pela página de adoção do exemplo, 100% dos cartões são publicados com a marca, e o publicado sem marca e o rascunho estão ausentes.
- **SC-003**: Com a marca desligada em todos, a home não contém o título Disponíveis para adoção, e a página de adoção mostra a frase do aviso e o botão Falar com o sebo.
- **SC-004**: Em 1440, 768 e 390 px, as três folgas de Como doar livros (passo até as caixas, caixas até Entrega, Entrega até o megafone) diferem no máximo 2 px e nenhuma mede 0.
- **SC-005**: A interface não contém a expressão animais atendidos. O terceiro cartão diz animais ajudados. O quarto continua animais para adoção. Com três publicados no exemplo longo, o terceiro cartão mostra 3.
- **SC-006**: O texto de Sair, em cada estado, tem contraste de pelo menos 4,5 para 1 com o fundo visível do botão. O anel de foco é visível. O destino do botão é o mesmo de antes.
- **SC-007**: A página de adoção tem um único título principal, passa na verificação automática de acessibilidade sem violação grave ou crítica, e não rola na horizontal em 390, 768 ou 1440 px. As páginas já aprovadas não ganham rolagem horizontal nova.
- **SC-008**: Gastos médicos, a etiqueta Disponível para adoção, a ausência de castrações pagas, as caixas de doação do mesmo tamanho e o texto branco dos botões já corrigidos continuam como estavam, fora dos três pontos desta tarefa.

## Assumptions

- A base é a branch `005-gastos-medicos` no commit `872c578`. A `main` ainda não contém o site implementado. A feature continua dessa branch, não de uma `main` vazia.
- A página `/adocao` não tem quadro no cartaz. Segue a linguagem da Opção A com o cartão de animal já existente, em página clara (o mesmo creme das páginas internas), não numa faixa escura. A página de cães atual usa um estilo grudado no HTML; a página nova não copia isso.
- O "resumo" de cada cartão é a história já gravada, a mesma que o cartão já mostra. Não há campo novo de resumo nem corte com reticências.
- A seção da home é clara, para não empilhar duas faixas escuras. O título é um título de seção, não um segundo título principal da home.
- Ver todos é um botão marinho com texto branco, no padrão já aprovado para Ver estante completa.
- Falar com o sebo é um botão primário com texto branco, no padrão já aprovado.
- O terceiro cartão do exemplo longo continua em 3 (Mel, Thor e Luna publicados). O quarto passa de 1 para 2, porque Thor também fica disponível, além de Mel. Luna continua publicada sem a marca. Bidu continua rascunho com a marca, de fora das duas contas públicas de adoção e de fora da lista. A conta de animais ajudados não muda; a de animais para adoção muda porque o exemplo passa a ter dois disponíveis, como a tarefa pediu.
- Na suíte automática, Rex e Nina nascem publicados e disponíveis. Thor nasce publicado sem a marca. Oculto continua rascunho com a marca. Animais ajudados dessa suíte passam a 3; animais para adoção, a 2.
- O espaço de 32 px entre os links continua sendo o alvo. Se, com seis links, a página rolar na horizontal de 1024 px em diante, só esse espaço pode cair, até 16 px, o bastante para a rolagem sumir. O vão da marca até A estante não encolhe. O ponto em que o hambúrguer aparece não muda. O botão Quero doar livros não encolhe. Em 390 e 768 px o item novo fica no menu vertical.
- O texto de Sair usa a cor pêssego já prevista para texto sobre a barra escura. No hover, o fundo do botão pode escurecer para o azul do painel, e o texto continua pêssego. Isso dá contraste acima de 4,5 para 1. Não se inventa cor fora da paleta.
- "Cor parecida" no FR-011 significa contraste abaixo de 4,5 para 1 entre o texto do botão e o fundo efetivo do botão (o fundo pintado do botão, ou a superfície atrás dele quando o botão é transparente).
- Não há pessoa para aprovar um quadro novo no Figma. A emenda escrita na referência visual prevalece sobre o cartaz, que não desenha a aba Adoção.
