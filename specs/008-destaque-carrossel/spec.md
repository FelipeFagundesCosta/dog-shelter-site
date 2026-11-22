# Feature Specification: Destaque para adoção e carrossel na home

**Feature Branch**: `008-destaque-carrossel`

**Created**: 2026-11-22

**Status**: Draft

**Input**: User description: "CQ-011 — O Felipe escolheu a Opção 3 dos estudos visuais. Na home, o destaque dentro de Cães que estamos ajudando é sempre um cão publicado para adoção, quando houver algum, e troca deslizando para o lado. Embaixo, os cães ajudados passam em carrossel, sozinhos e também pela pessoa. O mesmo efeito vale para os livros de Na estante agora. A seção separada Disponíveis para adoção sai da home. A página /adocao continua."

## Clarifications

### Session 2026-11-22

Respostas decididas pelo analista neste ciclo (não havia pessoa disponível para escolher). Cada uma já está nos requisitos.

- Q: Se não houver nenhum cão publicado para adoção, o destaque mostra um cão ajudado sem a fita, ou some? → A: O bloco de destaque some por inteiro. Não se coloca no cartaz um cão que não está para adoção e não se inventa um cão. O painel Cães que estamos ajudando continua, com o subtítulo e o carrossel de quem está publicado. Se não houver nenhum cão publicado, ficam o kicker e o título do painel, sem cartaz, sem subtítulo e sem controles de carrossel (FR-006, FR-010).
- Q: Os chips da Opção 3 (sexo, porte, castrada, vacinada) entram no cartaz? → A: Não. O cadastro não tem esses fatos. Não se cria coluna nem migração para encher o cartaz. A fita Procura um lar marca o destaque. A etiqueta Disponível para adoção que já existe continua nos cartões da fileira, quando a marca estiver ligada (FR-009, FR-011).
- Q: Para onde vão os botões do destaque? → A: Quero conhecer {nome} abre a ficha `/caes/{slug}`. O segundo botão abre `/adocao`: com um disponível, o texto é Ver a adoção; com mais de um, Ver os {N} para adoção. N é a quantidade de cães publicados com a marca, não a de rascunhos. Não há formulário novo, nem WhatsApp ou e-mail novo (FR-008).
- Q: Com vários disponíveis, o destaque troca como, e o que faz a preferência por menos movimento? → A: Troca no mesmo cartaz, deslizando para o lado, cerca de 5 segundos, na ordem da equipe e, no empate, o nome. Não é um fade. Com menos movimento pedido, a troca automática e o deslize ficam desligados: permanece o primeiro, e as setas, se houver mais de um, trocam na hora. Passar o ponteiro, o foco, o arrastar e o botão Pausar movimentação seguram a troca (FR-004, FR-005, FR-018).
- Q: Com um só item, ou com todos cabendo na fileira, o carrossel finge um loop? → A: Não. Setas, pontos e avanço automático ficam escondidos. A fileira continua uma lista. Para a fileira de cães poder andar em 1440 px, o exemplo passa a ter quatro cães publicados (Mel e Thor para adoção, Luna e Nino sem a marca). O teste ponta a ponta ganha a Luna publicada sem a marca e mais um livro disponível, para a estante da home também transbordar. Rascunho continua de fora (FR-013, FR-020).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver um cão para adoção em destaque (Priority: P1)

A visitante abre a home e, dentro do painel marinho Cães que estamos ajudando, vê um cartaz grande do cão que está para adoção. A seção clara que hoje se chama Disponíveis para adoção não existe mais na home. A página `/adocao` continua no menu e no endereço dela.

O cartaz tem a foto (ou o lugar de foto que o site já usa) à esquerda no computador e em cima no celular, a fita Procura um lar, o rótulo Destaque para adoção, o nome, um trecho da história já cadastrada e dois botões no formato de pílula da marca. Se houver mais de um cão publicado para adoção, o mesmo cartaz troca de um para o outro deslizando para o lado. O cão do cartaz é sempre um publicado com a marca de adoção, nunca um rascunho e nunca um publicado sem a marca, enquanto existir pelo menos um nessa condição.

**Why this priority**: É o pedido central do Felipe. Sem o cartaz no lugar da Opção 3, a fileira de baixo não entrega o que ele escolheu.

**Independent Test**: Com Mel e Thor publicados para adoção, Luna publicada sem a marca e Bidu rascunho com a marca, abrir a home em 1440, 768 e 390 px. Não existe o título Disponíveis para adoção. Dentro de Cães que estamos ajudando, o cartaz mostra Mel (a primeira da ordem), a fita, o rótulo, o nome, o trecho da história e os dois caminhos. Thor entra no mesmo cartaz deslizando, cerca de 5 segundos depois, se a pessoa não estiver interagindo e não tiver pedido menos movimento. Luna e Bidu não ocupam o cartaz. Quero conhecer Mel abre a ficha. O outro botão abre `/adocao`.

**Acceptance Scenarios**:

1. **Given** a home com pelo menos um cão publicado para adoção, **When** a visitante lê a página em 1440, 768 e 390 px, **Then** não há seção nem título Disponíveis para adoção, e o painel Cães que estamos ajudando continua visível.
2. **Given** Mel (ordem 1) e Thor (ordem 2) publicados para adoção, e Luna publicada sem a marca, **When** a home abre, **Then** o cartaz mostra Mel, com foto ou o lugar de foto, a fita Procura um lar, o texto Destaque para adoção, o nome em letra de cartaz, um trecho da história e os dois botões.
3. **Given** o cartaz em Mel e mais de um disponível, **When** passam cerca de 5 segundos sem ponteiro, foco ou pausa, **Then** o cartaz passa a Thor deslizando para o lado, e não por um simples aparecimento no lugar.
4. **Given** o cartaz, **When** a visitante aciona Quero conhecer {nome}, **Then** abre `/caes/{slug}` desse cão. **When** aciona o segundo botão, **Then** abre `/adocao`. Com dois disponíveis o texto é Ver os 2 para adoção. Com um só, Ver a adoção.
5. **Given** Bidu rascunho mesmo com a marca de adoção, **When** a visitante lê o cartaz e a fileira, **Then** Bidu não aparece.
6. **Given** a pessoa pediu menos movimento, **When** a home fica aberta, **Then** o cartaz não troca sozinho e não desliza. Com mais de um disponível, Anterior e Próximo trocam na hora.
7. **Given** nenhum cão publicado para adoção, e pelo menos um publicado sem a marca, **When** a visitante lê a home, **Then** o cartaz, a fita e os botões de adoção não aparecem. O painel e a fileira de cães publicados continuam.

---

### User Story 2 - Percorrer os cães ajudados (Priority: P1)

Embaixo do cartaz, ainda dentro do painel, a visitante vê o subtítulo Todos os cães ajudados e uma fileira horizontal com os cães publicados. Quem está para adoção vem primeiro e leva a etiqueta Disponível para adoção. Cada cartão leva à ficha. A fileira anda sozinha cerca de 5 segundos, pausa quando a pessoa está em cima, com o foco ou mexendo, e também obedece setas, arrastar ou deslizar o dedo, e pontos do item visível. Com os scripts desligados, a fileira continua rolando para o lado e encaixando o cartão.

**Why this priority**: O Felipe pediu a parte de baixo junto com o destaque. A fileira é o lugar dos cães ajudados que não cabem no cartaz, inclusive quem não está para adoção.

**Independent Test**: Com quatro publicados (dois para adoção e dois sem a marca), a fileira mostra os dois disponíveis primeiro, com a etiqueta, e os outros depois, sem a etiqueta. Em 1440 px cabem cerca de três cartões e o quarto fica para o avanço revelar. Setas, pontos e o avanço de cerca de 5 segundos funcionam. Com um único publicado, não há setas, pontos nem avanço sozinho.

**Acceptance Scenarios**:

1. **Given** Mel e Thor para adoção e Luna e Nino só publicados, **When** a visitante olha a fileira, **Then** a ordem é Mel, Thor, Luna, Nino. Mel e Thor têm a etiqueta Disponível para adoção. Luna e Nino não têm. Cada nome abre `/caes/{slug}`.
2. **Given** a fileira com mais cartões do que cabem, **When** passam cerca de 5 segundos sem interação, **Then** a fileira anda um cartão para o lado. Setas anterior e próximo, o arrastar e os pontos fazem o mesmo caminho, e o ponto do item da frente acompanha.
3. **Given** o ponteiro sobre a fileira, o foco dentro dela, o dedo arrastando ou o botão Pausar movimentação acionado, **When** o tempo passa, **Then** a fileira não anda sozinha. Continuar movimentação devolve o avanço. O foco não salta de elemento quando a fileira anda.
4. **Given** um único cão publicado, **When** a visitante olha a fileira, **Then** vê esse cartão, sem setas, sem pontos e sem avanço sozinho.
5. **Given** os scripts desligados e mais de um cão, **When** a visitante rola a fileira para o lado, **Then** os cartões encaixam em sequência e a página não quebra. O cartaz, se houver disponíveis, também pode ser rolado para o lado.
6. **Given** a fileira no painel, **When** a visitante usa o teclado, **Then** a região se anuncia como carrossel, os botões têm nome em português, o foco é visível, e Tab entra e sai da região sem ficar preso.

---

### User Story 3 - Ver a estante agora em carrossel (Priority: P2)

A fileira Na estante agora usa o mesmo jeito de carrossel da fileira de cães: avanço sozinho, pausa, setas, arrastar com encaixe, pontos, menos movimento, teclado e lista rolável sem scripts. Os cartões de livro continuam com título, autor, preço e a linha alinhada entre os cartões. O botão Ver estante completa continua levando a `/catalogo`. O catálogo em si não muda.

**Why this priority**: O Felipe pediu o mesmo efeito para os livros. A estante completa e o cartão já aprovados permanecem; muda o movimento da fileira da home.

**Independent Test**: Na home, Na estante agora é um carrossel com os mesmos controles da fileira de cães, não uma segunda invenção. Em 1440 e 768 px as linhas horizontais dos cartões visíveis continuam alinhadas (diferença de no máximo 1 px). Em 390 px o cartão de livro continua em linha, com o título visível. Ver estante completa abre `/catalogo`.

**Acceptance Scenarios**:

1. **Given** pelo menos quatro livros publicados e disponíveis, **When** a visitante lê Na estante agora em 1440 px, **Then** vê cerca de três cartões e um pedaço do seguinte, e a fileira anda sozinha cerca de 5 segundos, com setas e pontos.
2. **Given** dois cartões de livro lado a lado em 1440 ou 768 px, **When** se medem as linhas horizontais internas, **Then** os topos diferem no máximo 1 px. O título longo de exemplo continua visível.
3. **Given** a largura de 390 px, **When** a visitante olha o primeiro cartão da estante, **Then** foto e texto ficam na mesma linha e o título é visível.
4. **Given** o botão Ver estante completa, **When** a visitante o aciona, **Then** abre `/catalogo`.
5. **Given** menos movimento, ou os scripts desligados, **When** a visitante usa a fileira de livros, **Then** valem as mesmas regras da fileira de cães: sem avanço sozinho no primeiro caso, e lista rolável que encaixa no segundo.

---

### Edge Cases

- Nenhum cão publicado: o painel mostra o kicker Ajuda direta e o título Cães que estamos ajudando, sem cartaz, sem Todos os cães ajudados e sem setas ou pontos.
- Cães publicados, nenhum para adoção: sem cartaz e sem fita. A fileira lista esses publicados. `/adocao` mostra o aviso vazio que já existe e o caminho Falar com o sebo para `/contato`.
- Um único disponível e outros publicados sem a marca: o cartaz não anda sozinho e não tem setas. A fileira de baixo anda, se não couberem todos.
- Um único publicado, e ele está para adoção: cartaz e fileira ficam parados, sem setas, pontos ou avanço sozinho. Os dois botões do cartaz existem. O segundo diz Ver a adoção.
- Rascunho com a marca de adoção: não entra no cartaz, na fileira nem na conta do botão Ver os {N}.
- História longa: o cartaz mostra no máximo 180 caracteres, cortando no último espaço antes do limite e acrescentando reticências. A história inteira continua na ficha e no cartão da fileira, como hoje. História vazia não ocorre: o cadastro exige texto.
- Último item e Próximo: a fileira volta ao primeiro sem duplicar cartões no documento. Anterior no primeiro vai ao último.
- A pessoa pede menos movimento depois que a página já andou: o avanço sozinho para e a próxima troca manual não desliza.
- Três regiões (cartaz, cães, livros) não compartilham o relógio. Pausar uma não pausa as outras.
- O avanço sozinho não move o foco do teclado.
- Livro reservado, vendido ou rascunho continua fora de Na estante agora, como hoje.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A home não tem seção, título ou botão Ver todos da antiga faixa Disponíveis para adoção. O caminho para a lista completa de adoção fica no menu Adoção, na página `/adocao` e, quando o cartaz existe, no segundo botão do cartaz.
- **FR-002**: O painel Cães que estamos ajudando permanece na mesma posição da home (depois de Como doar seus livros e antes de Para onde vai cada real), com o kicker Ajuda direta e o título atual. O cartaz e a fileira de cães vivem dentro desse painel.
- **FR-003**: Havendo ao menos um cão publicado com a marca de adoção, o cartaz mostra somente cães nessa condição. Rascunho não entra, mesmo com a marca. Publicado sem a marca não entra no cartaz.
- **FR-004**: Com dois ou mais nessa condição, o mesmo cartaz troca cerca de a cada 5 segundos (5 segundos exatos no relógio do teste). A troca desliza para o lado: o próximo entra pela direita. A ordem é a ordem da equipe e, no empate, o nome em português. A primeira pintura mostra o primeiro, sem animação. Não se usa só um fade.
- **FR-005**: Com preferência por menos movimento, o cartaz não troca sozinho e não anima o deslize. Mostra o primeiro. Se houver mais de um, Anterior e Próximo trocam na hora.
- **FR-006**: Sem nenhum cão publicado para adoção, o bloco do cartaz não é desenhado. Não se inventa cão nem se reaproveita um publicado sem a marca no cartaz.
- **FR-007**: O cartaz segue a Opção 3 e os tokens já da marca. Foto ou o lugar de foto à esquerda a partir de 768 px e acima abaixo disso. Fita Procura um lar no canto da foto. Rótulo Destaque para adoção. Nome em letra de cartaz. Trecho da história. Botões em pílula. Fundo claro, borda dourada, raio grande, dentro do painel marinho. O subtítulo Todos os cães ajudados fica abaixo do cartaz, em letra de cartaz clara.
- **FR-008**: O botão principal diz Quero conhecer {nome} e abre `/caes/{slug}`. O segundo abre `/adocao`. O texto do segundo é Ver a adoção quando há um publicado com a marca, e Ver os {N} para adoção quando há mais de um. Não há formulário, destino ou integração novos.
- **FR-009**: O cartaz não mostra chips de sexo, porte, castração ou vacina. Não se cria coluna, migração ou dado inventado. A fita Procura um lar é o sinal de adoção do cartaz. A etiqueta Disponível para adoção não se repete em cima da fita; ela continua nos cartões da fileira.
- **FR-010**: Abaixo do cartaz (ou abaixo do título do painel, se o cartaz não existir) fica o subtítulo Todos os cães ajudados e a fileira de todos os cães publicados, quando houver pelo menos um. Sem nenhum publicado, não há subtítulo nem fileira.
- **FR-011**: A fileira ordena primeiro quem tem a marca de adoção e depois os demais. Dentro de cada grupo, vale a ordem da equipe e, no empate, o nome. A etiqueta aparece só com a marca ligada. O cartão é o cartão de cão já usado no site e o nome abre a ficha. Não há limite de três.
- **FR-012**: Fileira de cães e fileira de livros são o mesmo tipo de carrossel. Cada uma avança sozinha cerca de 5 segundos, um item por vez, quando há o que revelar. Pausa com o ponteiro em cima, com o foco dentro, enquanto a pessoa arrasta, e quando Pausar movimentação foi acionado, até Continuar movimentação. Tem setas anterior e próximo, arrastar ou deslizar com encaixe no item, e um ponto por item, marcando o item da frente. No fim, Próximo volta ao início sem clonar itens.
- **FR-013**: Com um único item, ou com todos os itens visíveis sem transbordo, a região não mostra setas, pontos, pausa nem avanço sozinho. Não se duplica item para fingir loop.
- **FR-014**: Na estante agora usa esse mesmo carrossel. Continuam o título da seção, o botão Ver estante completa para `/catalogo`, e o cartão com título, autor, preço e a linha interna alinhada (topos com diferença de no máximo 1 px entre os cartões da fileira, em 1440 e 768 px). Em 390 px o cartão de livro permanece em linha. A fileira da home deixa de ser uma grade fixa de quatro colunas: em 1440 px mostra cerca de três cartões e um pedaço do seguinte, para poder andar. O catálogo `/catalogo` não muda de grade.
- **FR-015**: `/adocao` continua com a lista só de publicados com a marca, a etiqueta, o estado vazio, o botão Falar com o sebo para `/contato` e a aba Adoção no menu. A home é que muda.
- **FR-016**: Não se acrescenta biblioteca de carrossel. O encaixe do arrastar é o da página, e o avanço sozinho é um script curto só da home.
- **FR-017**: Sem scripts, cartaz (quando há mais de um disponível), fileira de cães e fileira de livros são listas horizontais que a pessoa rola e que encaixam o item. Setas, pontos, pausa e avanço sozinho podem depender de script. Sem script eles não aparecem e não quebram o resto da página. O cartaz e os links continuam no HTML.
- **FR-018**: Cada região com mais de um item tem `aria-roledescription="carousel"` e um nome em português (Destaque para adoção, Cães ajudados ou Livros na estante). Os botões se chamam Anterior, Próximo, Pausar movimentação, Continuar movimentação e Mostrar {nome ou título}. O foco visível contrasta com o fundo. Tab não fica preso na região. O avanço sozinho não move o foco. Pausar uma região não pausa as outras.
- **FR-019**: Nenhum texto de botão usa a cor do próprio fundo, em repouso, hover, foco, ativo ou visitado. No cartaz, o botão principal reaproveita o primário já aprovado (texto branco). O segundo botão tem texto marinho sobre o fundo claro. A fita tem texto branco sobre o laranja, em tamanho de texto grande (24 px). O rótulo Destaque para adoção usa o laranja-tinta já usado nos kickers sobre fundo claro, não o laranja vivo. Setas e pontos do painel marinho usam creme, pêssego ou dourado de forma que o contraste mínimo de componente seja 3:1; o laranja vivo não serve de ponto em cima do painel. Na faixa clara dos livros, setas e pontos usam marinho ou laranja-tinta. O botão Sair do painel admin não muda.
- **FR-020**: Os dados continuam de exemplo. O seed de exemplo mantém Mel e Thor publicados para adoção, Luna publicada sem a marca e Bidu rascunho com a marca, e ganha Nino (exemplo) publicado sem a marca, para a fileira transbordar em 1440 px. O seed dos testes ponta a ponta mantém Rex e Nina publicados para adoção, Thor publicado sem a marca e Oculto rascunho, e ganha Luna (exemplo) publicada sem a marca e um livro publicado disponível a mais. Nomes levam (exemplo). Não se usam dados reais.
- **FR-021**: O comportamento dos três itens (cartaz, cães, livros) vale em 1440, 768 e 390 px. Em 1440 a fileira de cães mostra cerca de três cartões. Abaixo de 768 px mostra um cartão e um pedaço do seguinte. O cartaz empilha a foto em cima do texto abaixo de 768 px.
- **FR-022**: A emenda visual desta home entra em `design/design-spec.md` e em `design/frontend.json`, com as imagens da Opção 3 copiadas para `design/referencias/`. O restante da Opção A, a página `/adocao`, Gastos médicos, o painel admin e o contraste já aprovado não são redesenhados.
- **FR-023**: Testes automatizados cobrem o cartaz com e sem adotável, a ordem da fileira, o avanço com relógio falso, a pausa, o teclado, a preferência por menos movimento, o carrossel de livros, a ausência da seção antiga na home, e a acessibilidade sem violação grave na home e em `/adocao`. Testes que ainda esperam a seção Disponíveis para adoção na home, o limite de três cães ou a grade fixa de quatro livros na home passam a esperar este arranjo.

### Key Entities *(include if feature involves data)*

- **Cão**: registro já existente. Entram no cartaz e nas fileiras o nome, o endereço da ficha, a história, a foto (se houver), o que o sebo custeou (só no cartão da fileira, como hoje), a ordem da equipe, se está publicado e se está disponível para adoção. Não há sexo, porte, castração nem vacina.
- **Destaque**: um cão publicado e disponível por vez, escolhido entre esses registros. Não é um registro novo.
- **Livro da estante da home**: livro já publicado e disponível, como na fileira atual. Título, autor, preço e a linha do cartão não mudam de significado. A fileira passa a poder mostrar até oito, os mais recentes primeiro, em vez de quatro parados.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 1440, 768 e 390 px, uma visitante encontra o cão em destaque dentro de Cães que estamos ajudando e não encontra o título Disponíveis para adoção na home.
- **SC-002**: Com dois ou mais disponíveis, o nome do cartaz muda por um deslize lateral em até 6 segundos, salvo se a pessoa estiver com o ponteiro, o foco, a pausa ou a preferência por menos movimento.
- **SC-003**: A partir do cartaz, a pessoa abre a ficha daquele cão e a página de adoção, sem preencher formulário novo.
- **SC-004**: A fileira de cães e a de livros andam um item a cerca de cada 5 segundos quando há o que revelar, e também pelas setas, pelo arrastar e pelos pontos. Com um só item, nenhum desses controles aparece.
- **SC-005**: Com os scripts desligados, as duas fileiras ainda rolam para o lado e encaixam o item. Os links do cartaz continuam presentes.
- **SC-006**: Quem usa teclado chega aos botões, lê os nomes em português, vê o foco e sai da região com Tab. A verificação automática de acessibilidade não aponta problema grave ou crítico na home nem em `/adocao`.
- **SC-007**: `/adocao` continua listando só publicados disponíveis, com o aviso vazio e Falar com o sebo quando não há nenhum.
- **SC-008**: Nenhum rótulo de botão fica da cor do fundo. A fita e o rótulo do cartaz permanecem legíveis no nível de contraste do texto (texto grande pelo menos 3:1, texto comum pelo menos 4,5:1).

## Assumptions

- A base é a branch `007-admin-ux` no commit `1c97c4f`. A stack, os scripts de qualidade, a CSP, o login, Gastos médicos e o painel admin permanecem. Esta feature não adiciona dependência.
- Esta feature substitui, só na home, a seção separada Disponíveis para adoção da feature 006 e da emenda de adoção em `design/design-spec.md`. A página `/adocao`, a aba, a etiqueta, os indicadores e o botão Sair não mudam de regra.
- O intervalo de teste é 5 segundos. Para a pessoa, é cerca de 5 segundos.
- O trecho do cartaz tem no máximo 180 caracteres.
- Não há migração de banco. Os seeds só ganham linhas de exemplo para a fileira poder ser testada.
- As imagens de referência da Opção 3 são as duas do enunciado da CQ-011. O gerador que as produziu descreve medidas; não é código do site.
- Onde a Opção 3 desenha chips de fatos que o cadastro não tem, o cartaz fica sem esses chips. Onde a Opção 3 usa laranja vivo em texto pequeno sobre creme, o rótulo usa o laranja-tinta já aprovado nos kickers, porque o laranja vivo sobre creme fica em 3,56:1, abaixo de 4,5:1.
