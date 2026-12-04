# Feature Specification: Refino do carrossel e alinhamento do destaque

**Feature Branch**: `009-carrossel-refino`

**Created**: 2026-11-22

**Status**: Draft

**Input**: User description: "CQ-012 — Na home, o cartaz de adoção fica alinhado com os cartões inteiros dos cães abaixo. Somem a barra de rolagem, os botões Anterior e Próximo e o botão Pausar movimentação. O movimento para sozinho quando o ponteiro ou o foco está em cima. Livros e cães ajudados só mostram cartões inteiros, paginados, com um ponto por página. O grito do megafone em 390 px fica no tamanho que o par de cores já aprovado permite."

## Clarifications

### Session 2026-11-22

Respostas decididas pelo analista neste ciclo (não havia pessoa disponível para escolher). Cada uma já está nos requisitos.

- Q: A fileira pode deixar uma espiada do próximo cartão com um fade creme, dourado ou marinho? → A: Não. Zero fatia visível, em repouso, em qualquer largura pedida. A espiada, mesmo suave, continua sendo um cartão cortado e impede as bordas do cartaz e da fileira de coincidirem. Quem não está na página some por inteiro; os pontos é que mostram que há mais (FR-009, FR-010).
- Q: Quantos cartões inteiros cabem por página? → A: Abaixo de 768 px, um. De 768 px a 1199 px (inclui 768 e cerca de 1024), dois. A partir de 1200 px (inclui 1440), três. Vale para cães ajudados e para Na estante agora. Na última página, se sobram menos cartões do que cabem, eles alargam e encostam nas duas bordas do container. Não fica vão à direita (FR-009, FR-010).
- Q: O cartaz continua trocando a cada 5 segundos, como na CQ-011? → A: Não. O cartaz passa a trocar a cada 6 segundos no relógio do teste. As duas fileiras continuam a cada 5 segundos. O deslize para o lado permanece. Não é um fade (FR-008).
- Q: Sem nenhum cão publicado para adoção, o cartaz mostra os cães ajudados, como uma frase do enunciado da CQ-012 sugere? → A: Não. A regra aprovada na CQ-011 permanece: o cartaz não é desenhado. A fileira Todos os cães ajudados continua. Não se mistura disponível e não disponível no cartaz, porque o cartaz nem aparece. A frase do enunciado que põe ajudados no cartaz reabriria essa regra e contradiz o teste já aprovado que espera ausência de Procura um lar e de Quero conhecer (FR-008).
- Q: Sem o botão Pausar movimentação, como se cumpre a pausa? → A: Desvio aceito pelo Felipe no lugar do botão exigido pelo WCAG 2.2.2. A troca sozinha para com o ponteiro em cima, com o foco dentro da região e enquanto a pessoa arrasta ou aperta um ponto. Ao sair, o intervalo recomeça inteiro. Quem pede menos movimento não vê troca sozinha; a troca manual, se houver, é instantânea. Tester e tester de front-end não reprovam a ausência do botão. Reprovam se a troca sozinha ignorar o ponteiro, o foco ou a preferência por menos movimento (FR-006, FR-007).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver o cartaz alinhado com cartões inteiros (Priority: P1)

A visitante abre a home e, no painel Cães que estamos ajudando, vê o cartaz de adoção com a mesma largura e as mesmas bordas esquerda e direita da fileira de cartões inteiros logo abaixo. Não há um pedaço de cartão cortado na borda, nem uma sobra vazia entre o fim da fileira e o fim do cartaz. Na estante agora segue a mesma regra: só livros inteiros, encostados nas bordas da seção.

**Why this priority**: É o que o Felipe apontou ao ver o preview em cerca de 1024 px. O cartaz passava da fileira e um livro aparecia cortado.

**Independent Test**: Com o seed de exemplo (Mel e Thor para adoção, pelo menos um publicado sem a marca, livros bastantes para mais de uma página), abrir a home em 390, 768, 1024 e 1440 px. Medir o cartaz visível e a união dos cartões de cão inteiros da primeira página: esquerda, direita e largura iguais, tolerância de 1 px. Nenhum cartão de cão ou de livro tem a caixa cortada pelo trilho.

**Acceptance Scenarios**:

1. **Given** a home com cartaz e pelo menos uma página cheia de cães, **When** a visitante olha o painel em 390, 768, 1024 ou 1440 px, **Then** a borda esquerda e a direita do cartaz coincidem com as dos cartões inteiros visíveis, e a largura é a mesma, com tolerância de 1 px.
2. **Given** a fileira de cães ou a estante com mais cartões do que cabem, **When** a página está em repouso, **Then** só aparecem cartões inteiros (foto, nome, capa, título, preço e Reservar por completo) e a última página, mesmo com menos cartões, encosta nas duas bordas.
3. **Given** qualquer uma das três regiões, **When** a visitante olha o trilho, **Then** não há barra de rolagem visível, nem a cinza do navegador nem uma barra desenhada.

---

### User Story 2 - Andar o carrossel só com pontos, arrastar e teclado (Priority: P1)

A visitante não vê Anterior, Próximo nem Pausar movimentação. Os pontos abaixo indicam a página e são clicáveis. O cartaz, quando há mais de um cão para adoção, desliza sozinho cerca de 6 segundos. As fileiras, quando há mais de uma página, andam sozinhas cerca de 5 segundos. Pôr o ponteiro, o foco ou o dedo em cima segura aquela região. Setas do teclado no trilho focado mudam a página. Quem pede menos movimento não vê avanço sozinho.

**Why this priority**: O Felipe pediu para tirar os três botões e a barra, e para a pausa ser automática. Sem isso o refino visual não fecha.

**Independent Test**: Na home, confirmar que nenhum dos três rótulos existe no documento. Com relógio falso, o cartaz troca uma vez em 6 segundos e a fileira em 5, salvo ponteiro, foco ou menos movimento. Um ponto muda a página e anuncia o nome em português.

**Acceptance Scenarios**:

1. **Given** a home com mais de uma página de cães e de livros e mais de um cão no cartaz, **When** a página carrega, **Then** não existem os botões Anterior, Próximo, Pausar movimentação nem Continuar movimentação, e não sobra o espaço da barra deles.
2. **Given** o cartaz em repouso sem ponteiro nem foco, **When** passam 6 segundos no relógio do teste, **Then** o cartaz desliza para o próximo cão disponível. **Given** uma fileira com mais de uma página, **When** passam 5 segundos, **Then** ela avança uma página inteira, não um cartão solto.
3. **Given** o ponteiro sobre uma região, o foco dentro dela ou o dedo em cima, **When** o tempo do relógio passa, **Then** aquela região não anda sozinha. As outras, se não estiverem em interação, continuam. Ao sair, o intervalo daquela região recomeça por inteiro.
4. **Given** mais de uma página, **When** a visitante aciona um ponto ou as setas no trilho focado, **Then** a região vai àquela página e o ponto ativo acompanha. Com uma só página, ou com um só cão no cartaz, não há pontos.
5. **Given** a preferência por menos movimento, **When** o tempo passa, **Then** nada anda sozinho. Um ponto ou uma seta, se existirem, trocam na hora, sem deslize.

---

### User Story 3 - Ler o grito do megafone no celular (Priority: P2)

No celular estreito, a frase marcada "nos chama e traz pra gente!" fica grande o bastante para o par de cores já aprovado (laranja escuro sobre pêssego). O resto do megafone não muda.

**Why this priority**: É a ressalva menor deixada pela CQ-011. Não reabre o megafone; só corrige o tamanho em 390 px.

**Independent Test**: Abrir a home em 390 px e medir a frase marcada: tamanho de pelo menos 24 px. Em 768 e 1440 o tamanho que já passa permanece.

**Acceptance Scenarios**:

1. **Given** a home em 390 px de largura, **When** a visitante lê o megafone, **Then** a frase "nos chama e traz pra gente!" tem tamanho de pelo menos 24 px.
2. **Given** a home em 768 ou 1440 px, **When** a visitante lê a mesma frase, **Then** o tamanho não é reduzido em relação ao que já está no ar (24 px na faixa intermediária e 40 px no largo).

---

### Edge Cases

- Um único cartão na fileira, ou um único cão no cartaz: a região fica parada, sem pontos, sem avanço sozinho, e o cartão ou o cartaz ocupa a largura do container. O cartaz e esse único cartão de cão continuam com as mesmas bordas.
- Nenhum cão publicado para adoção: o cartaz não aparece. A fileira de publicados, se houver, segue a paginação por cartões inteiros. Não há fita Procura um lar nem link Quero conhecer na home.
- Exatamente um publicado para adoção: cartaz fixo, sem pontos e sem troca. A fileira de ajudados pagina à parte.
- Dois ou mais para adoção: o cartaz gira só entre eles. Publicado sem a marca não entra no cartaz. Rascunho não entra no cartaz nem na fileira.
- Última página com menos cartões do que a página cheia: os que restam alargam, ficam inteiros e encostam nas duas bordas. Não se corta o último para "completar" a conta.
- Redimensionar a janela entre as faixas (um, dois ou três por página): a página em repouso continua só com cartões inteiros e os pontos passam a refletir a nova quantidade de páginas.
- Sem JavaScript: não aparece barra, não aparece cartão cortado em repouso, e os links do cartaz e dos cartões continuam no HTML. Pontos e avanço sozinho podem faltar. O trilho, se rolar, encaixa numa página inteira.
- Três regiões não compartilham o relógio. Segurar uma não segura as outras. O avanço sozinho não move o foco do teclado. Tab não fica preso na região.
- Fim da última página: o próximo ponto ou a próxima seta volta à primeira sem duplicar cartões no documento. A volta não desliza a fileira inteira ao contrário.
- Livro que não está disponível, ou cão rascunho, continua fora das fileiras da home. O catálogo, `/adocao`, o admin e Gastos médicos não mudam de regra.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Em 390, 768, 1024 e 1440 px, o cartaz visível (o cartão de destaque, não uma barra de controles) e a união dos cartões de cão inteiros visíveis na página em repouso têm a mesma esquerda, a mesma direita e a mesma largura, com tolerância de 1 px. A borda direita do cartaz não passa do último cartão inteiro e não sobra folga entre o fim dessa fileira e o fim do cartaz.
- **FR-002**: O cartaz, a fileira de cães e a fileira de livros não mostram barra de rolagem, nem a nativa do navegador nem uma estilizada. Um transbordo que pinte barra é falha.
- **FR-003**: Os botões Anterior, Próximo, Pausar movimentação e Continuar movimentação não existem no documento, em nenhuma das três regiões. Não ficam escondidos e não reservam espaço.
- **FR-004**: A navegação manual visível é só pelos pontos, mais o arrastar ou deslizar e o teclado. O trilho focado responde à seta esquerda e à seta direita mudando uma página. Tab entra e sai da região. O foco visível contrasta com o fundo. O avanço sozinho não move o foco.
- **FR-005**: Cada ponto é um botão com nome em português, alvo de pelo menos 24 px de lado e alcançável por teclado. Na fileira, o nome é "Página {n} de {total}" e há um ponto por página. No cartaz, o nome continua "Mostrar {nome do cão}" e há um ponto por cão do destaque. O ponto da posição atual se marca como atual. Com uma só página, ou com o cartaz fixo, não há pontos.
- **FR-006**: A troca sozinha para enquanto o ponteiro está sobre a região, enquanto o foco está dentro dela, ou enquanto um toque ou arraste está em andamento (incluindo apertar um ponto). Ao terminar esses três, o intervalo recomeça por inteiro, se ainda houver o que girar. Segurar uma região não segura as outras.
- **FR-007**: Com preferência por menos movimento, não há troca sozinha. A troca manual, se houver, é instantânea. A ausência do botão de pausa é desvio aceito no lugar do WCAG 2.2.2, coberto pela pausa do FR-006 e por esta preferência. Não é motivo de reprovação. Ignorar o ponteiro, o foco ou a preferência é motivo de reprovação.
- **FR-008**: Quem entra no cartaz não muda em relação à CQ-011. Com dois ou mais publicados para adoção, o cartaz gira só entre eles, deslizando para o lado, a cada 6 segundos no relógio do teste, na ordem da equipe e, no empate, o nome. Com exatamente um, fica fixo, sem pontos e sem giro. Com zero, o cartaz não é desenhado. Nunca se mistura disponível e não disponível no cartaz. A fita Procura um lar, o rótulo Destaque para adoção e os dois caminhos (ficha e `/adocao`) continuam só quando o cartaz existe.
- **FR-009**: Cães ajudados e Na estante agora mostram só cartões inteiros, paginados por página, alinhados ao container da seção. Abaixo de 768 px cabe 1 cartão; de 768 a 1199 px cabem 2; a partir de 1200 px cabem 3. Avançar muda uma página inteira, não um cartão que deixe fatia. Não há espiada nem fade do próximo cartão.
- **FR-010**: Em toda página em repouso, inclusive a última quando tem menos cartões, o primeiro cartão encosta na borda esquerda do container e o último encosta na direita. Nada de capa, título, preço, Reservar ou foto de cão cortado na borda. O cartaz, quando gira, mostra um cartaz inteiro por vez, sem fatia do próximo.
- **FR-011**: Sem JavaScript, não aparece barra nem cartão cortado em repouso. Mostra-se uma página estática de cartões inteiros ou um trilho que encaixa a página, sem barra visível. Pontos e avanço sozinho podem depender de script. Os links continuam no HTML.
- **FR-012**: Na home, em 390 px de largura, a frase marcada "nos chama e traz pra gente!" tem tamanho de pelo menos 24 px. O peso pode continuar 400, porque 24 px regular atende o par laranja escuro sobre pêssego já admitido na design-spec. Em 768 e 1440 px o tamanho não diminui. Não se redesenha o resto do megafone (caixa, ícone, frase ao redor, botão).
- **FR-013**: A seção Cães que estamos ajudando permanece, com o cartaz (quando há adotável) e a fileira refinada. `/adocao` continua com a lista, o estado vazio e Falar com o sebo. O catálogo não vira carrossel. Autenticação, Gastos médicos, a UX do admin, a etiqueta Disponível para adoção e o contraste já aprovado dos botões que permanecem não são reabertos.
- **FR-014**: Os botões que restam (Quero conhecer, Ver os {N} para adoção ou Ver a adoção, Ver estante completa e os pontos) não usam texto da cor do próprio fundo, em repouso, hover, foco, ativo ou visitado. Não há estilo inline nem SVG embutido em endereço `data:`.
- **FR-015**: Os dados continuam de exemplo. O seed mantém pelo menos dois cães publicados para adoção (Mel e Thor no exemplo; Rex e Nina no teste de ponta a ponta), pelo menos um publicado sem a marca, e livros bastantes para mais de uma página na estante da home em 1440 px (três por página, portanto quatro ou mais). Não se usam dados reais. Não há migração.
- **FR-016**: Os testes cobrem o alinhamento de 1 px, a ausência de barra, a ausência dos três botões, a pausa no ponteiro e no foco, zero cartão cortado, pontos por página clicáveis e com nome, os três casos do cartaz (zero, um, dois ou mais), o deslize, os 6 segundos do cartaz e os 5 das fileiras, a preferência por menos movimento e o tamanho do grito em 390 px. Testes que ainda esperam setas ou Pausar/Continuar movimentação passam a esperar este refino. A verificação automática de acessibilidade não aponta violação grave ou crítica na home nem em `/adocao`.
- **FR-017**: A emenda visual entra em `design/design-spec.md` e o `design/frontend.json` registra o refino da home. A emenda nova prevalece sobre as frases da emenda de 2026-11-22 que pediam fatia do cartão seguinte, setas e botão de pausa. Os PNG da Opção A e `figma-fonte/` não são redesenhados: não há quadro novo do Figma. O texto da emenda é a referência deste refino.

### Key Entities

- **Página da fileira**: um conjunto de cartões inteiros mostrados de uma vez. Não é um registro novo. O tamanho do conjunto depende da largura da janela (1, 2 ou 3). A última página pode ter menos cartões e, nesse caso, eles alargam.
- **Ponto**: um controle por página da fileira, ou por cão do cartaz. Não guarda dado. Indica a posição e leva até ela.
- **Cartaz**: o mesmo destaque da CQ-011. Continua sendo um cão publicado e disponível por vez. Não passa a incluir cão sem a marca.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 390, 768, 1024 e 1440 px, a esquerda, a direita e a largura do cartaz e da fileira de cartões de cão inteiros coincidem, com diferença de no máximo 1 px.
- **SC-002**: Nessas quatro larguras, nenhum cartão de cão ou de livro em repouso fica parcialmente visível, e nenhuma das três regiões mostra barra de rolagem.
- **SC-003**: A home não oferece Anterior, Próximo, Pausar movimentação nem Continuar movimentação. Com mais de uma posição, a pessoa muda de página pelo ponto, pelo arrastar ou pelas setas do trilho focado, e o ponto ativo acompanha.
- **SC-004**: Sem interação, o nome do cartaz muda por um deslize em 6 segundos quando há dois ou mais disponíveis, e a fileira muda de página em 5 segundos quando há mais de uma página. Com ponteiro, foco, toque ou preferência por menos movimento, a região observada não muda sozinha nesse intervalo.
- **SC-005**: Em 390 px, a frase marcada do megafone tem pelo menos 24 px. Em 768 e 1440 px ela não fica menor do que hoje.
- **SC-006**: `/adocao` continua abrindo, a home continua sem o título Disponíveis para adoção, e a verificação automática de acessibilidade não aponta problema grave ou crítico na home nem em `/adocao`.
- **SC-007**: Quem usa teclado alcança os pontos e o trilho, ouve ou lê o nome em português, vê o foco e sai com Tab. Com um só item, não há pontos inúteis.

## Assumptions

- A base é a branch `008-destaque-carrossel` no commit `9976da0`, não a `main`. A CQ-011 está aprovada nesse commit e esta feature nasce dali. Stack, scripts de qualidade, CSP, login, Gastos médicos, admin e `/adocao` permanecem.
- Fora deste refino, a home continua fiel à Opção A "Pôster vintage" e à emenda de destaque de 2026-11-22. Não se reabre o rearranjo da home.
- O intervalo do cartaz no teste é 6 segundos exatos. O das fileiras é 5 segundos exatos. Para a pessoa, é cerca disso.
- A quantidade por página usa as faixas já da home: até 767 px, de 768 a 1199 px, e de 1200 px em diante. Cerca de 1024 px cai na faixa do meio (dois cartões).
- Não se acrescenta biblioteca de carrossel. O encaixe continua o da página, com um script curto só onde o carrossel já entra.
- O cartão de livro no celular continua na disposição horizontal que já foi aprovada. Esta feature muda quantos cabem na página, não o miolo do cartão.
- A correção do grito vale para a classe compartilhada do megafone. A página `/doar-livros` usa a mesma caixa; em 390 px a frase também fica com pelo menos 24 px. Não se mexe no resto dessa página.
- As capturas em `CQ-012-refs/` documentam o problema no preview. Não são o alvo visual.
- Não se alteram workflows, `wrangler.jsonc`, segredos nem `core.hooksPath`.
