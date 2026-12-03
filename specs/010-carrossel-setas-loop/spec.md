# Feature Specification: Setas e loop contínuo dos carrosséis

**Feature Branch**: `010-carrossel-setas-loop`

**Created**: 2026-12-01

**Status**: Draft

**Input**: User description: "CQ-013 — Trazer setas Anterior e Próximo ao lado do conteúdo dos carrosséis da home. Na estante, os livros passam um a um e a fileira mantém sempre 3 cartões inteiros no desktop (1024 e 1440). A volta do último para o primeiro desliza para a frente, sem rebobinar. A base é a CQ-012 aprovada (branch 009-carrossel-refino, commit cf62603)."

## Clarifications

### Session 2026-12-01

Respostas decididas pelo analista neste ciclo (não havia pessoa disponível para escolher). Cada uma já está nos requisitos.

- Q: "Todos os cães ajudados" é carrossel ou grade na home? → A: É carrossel (a fileira horizontal já aprovada dentro do painel). Recebe as mesmas setas, o passo de um cartão e o loop contínuo. A quantidade visível dele não muda: 1 abaixo de 768 px, 2 de 768 a 1199 px, 3 a partir de 1200 px. A página `/caes` continua grade e fica fora desta tarefa (FR-001, FR-011).
- Q: Em 1024 px, a estante mostra 2 ou 3 livros? → A: Três. O print do Felipe em cerca de 1024 px é o caso a corrigir. A estante mostra 1 abaixo de 768 px, 2 de 768 a 1023 px e 3 a partir de 1024 px (1024 e 1440). A fileira de cães não acompanha esse corte: em 1024 ela continua com 2, como na CQ-012 (FR-010, FR-011).
- Q: O que significa cada ponto? → A: Um ponto por posição inicial. N livros geram N pontos; N cães na fileira geram N pontos; N cartazes geram N pontos. O ponto ativo é o do primeiro item visível. O nome é "Mostrar a partir de {título}" na estante, "Mostrar a partir de {nome}" na fileira de cães e "Mostrar {nome}" no cartaz. Não é mais um ponto por página (FR-013).
- Q: A seta pode cobrir o cartão? → A: Só a borda. Título, preço, Reservar, nome do cão e os botões do cartaz ficam inteiros, sem interseção com a seta. A seta cabe na tela e não cria rolagem horizontal. O cartaz e a fileira de cães continuam com a mesma esquerda, a mesma direita e a mesma largura, tolerância de 1 px (FR-007, FR-008).
- Q: Para onde vai o clique num ponto que não é o vizinho? → A: Pelo arco mais curto do loop. Do último ponto ao primeiro, o arco mais curto é um passo para a frente, o mesmo deslize contínuo da seta Próximo. Empate de distância resolve para a frente (FR-016).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Setas ao lado do que está passando (Priority: P1)

A visitante, na home, encontra um botão Anterior à esquerda e um botão Próximo à direita de cada carrossel que realmente gira: o cartaz de adoção, a fileira Todos os cães ajudados e Na estante agora. As setas ficam na altura do meio do trilho, não numa barra acima do cartaz ou da estante. Um clique anda um item e o intervalo da troca sozinha recomeça por inteiro.

**Why this priority**: É o pedido literal do Felipe depois de ver o preview da CQ-012. Sem as setas, a pessoa depende só dos pontos, do arrastar e do teclado.

**Independent Test**: Com o seed em que o cartaz, a fileira de cães e a estante giram, abrir a home em 1440, 1024, 768 e 390 px. Em cada região que gira, há um botão de nome Anterior e outro de nome Próximo, os dois com pelo menos 44 px de lado, ao lado do trilho (um à esquerda, outro à direita), nunca acima, nunca desabilitados. Clicar Próximo troca o primeiro item visível pelo seguinte. Com um único cão no cartaz, esse cartaz não tem setas nem pontos.

**Acceptance Scenarios**:

1. **Given** a home com cartaz, fileira de cães e estante em giro, **When** a página carrega em 1440, 1024, 768 ou 390 px, **Then** cada uma dessas três regiões tem Anterior à esquerda do trilho e Próximo à direita, centralizados na vertical do trilho, e não existe barra de setas acima do conteúdo.
2. **Given** uma dessas setas, **When** a visitante olha o nome acessível, o alvo e o foco, **Then** o nome é Anterior ou Próximo, o alvo tem pelo menos 44 px nos dois eixos, o foco visível desenha um contorno claro (marinho sobre o claro, dourado sobre o painel) e Enter ou Espaço acionam o botão.
3. **Given** a estante parada no primeiro livro, **When** a visitante clica Próximo, **Then** o primeiro livro visível passa a ser o segundo, os cartões continuam inteiros e o temporizador da troca sozinha recomeça do zero.
4. **Given** o cartaz com um só cão publicado para adoção, ou uma fileira com tantos itens quantos cabem na tela (ou menos), **When** a página carrega, **Then** essa região não mostra Anterior, Próximo nem pontos, e não reserva o espaço de um botão desabilitado.
5. **Given** as setas visíveis, **When** se mede o cartaz e a união dos cartões de cão inteiros, **Then** esquerda, direita e largura continuam iguais, tolerância de 1 px, nas quatro larguras. Título, preço, Reservar, nome do cão e botões do cartaz não ficam debaixo da seta. A página não ganha rolagem horizontal.

---

### User Story 2 - Livros um a um, fileira sempre cheia (Priority: P1)

Na estante agora, cada passo (seta, troca sozinha, arrastar curto ou seta do teclado no trilho focado) revela o livro seguinte e esconde o primeiro, um por vez. No desktop largo a fileira mostra sempre três livros inteiros, também na posição que antes era a "última página" incompleta. No tablet cabem dois; no celular, um. A fileira de cães também anda um cartão por vez, mas guarda a quantidade já aprovada.

**Why this priority**: O print em cerca de 1024 px mostrava só Dom Quixote e O Mulato, com três pontos de página. A página incompleta quebra a estante.

**Independent Test**: Com pelo menos quatro livros disponíveis na home (o seed de teste já tem quatro; o de exemplo continua com a estante limitada aos oito mais recentes disponíveis). Em 1024 e 1440, depois de cada Próximo e de cada Anterior, contar três `.livro-card` inteiros dentro do trilho da estante, inclusive depois de tantos passos quantos são os livros. Em 768, contar dois. Em 390, contar um. Na fileira de cães, em 1024, continuar contando dois.

**Acceptance Scenarios**:

1. **Given** a estante com mais livros do que cabem, **When** a visitante avança um passo em 1024 ou 1440 px, **Then** o primeiro livro visível muda exatamente um título e três livros inteiros permanecem visíveis.
2. **Given** a mesma estante em 768 px, **When** ela avança um passo, **Then** dois livros inteiros permanecem visíveis. Em 390 px, permanece um.
3. **Given** oito livros e três vagas, **When** a visitante chega à posição em que o primeiro visível é o oitavo, **Then** ainda aparecem três livros inteiros (o oitavo e os dois primeiros), não dois.
4. **Given** a fileira de cães com mais cartões do que cabem, **When** se mede em repouso, **Then** cabem 1 abaixo de 768 px, 2 de 768 a 1199 px e 3 a partir de 1200 px, em qualquer posição, e cada passo muda só o primeiro cartão.
5. **Given** menos itens do que vagas (dois livros numa estante de três vagas, ou um cartaz), **When** a página carrega, **Then** os cartões inteiros ficam alinhados ao começo do trilho, na largura normal de uma vaga, sem esticar até a borda oposta, sem setas, sem pontos e sem troca sozinha.

---

### User Story 3 - A volta continua para a frente (Priority: P1)

Quando o último item dá lugar ao primeiro, a fileira desliza para a frente, como uma fita sem fim. Não rebobina até o início e não salta. No sentido contrário, a fita desliza para trás. Quem pede menos movimento vê a troca imediata, no lugar certo, sem animação. Uma cópia usada só para a passagem não é lida nem focada.

**Why this priority**: O Felipe descreveu a volta da última parte à primeira como pouco fluida e sem aparência de continuidade. É o terceiro item obrigatório do pedido.

**Independent Test**: Na estante e no cartaz, a partir da última posição, disparar Próximo, a troca sozinha e (na estante) um arrastar curto. Durante o deslize, o movimento segue um só sentido e a distância percorrida na animação é a de um cartão, não a de uma volta inteira para trás. Ao assentar, o primeiro item e o primeiro ponto estão ativos. O caminho inverso, com Anterior, assenta no último. Repetir com menos movimento: a posição troca na hora, sem deslize, e o item certo aparece.

**Acceptance Scenarios**:

1. **Given** a estante na última posição inicial, **When** a visitante clica Próximo, espera a troca sozinha ou arrasta para o próximo, **Then** a fileira segue para a frente e, ao parar, o primeiro livro visível é o primeiro da lista e o ponto desse livro está atual.
2. **Given** a estante na primeira posição, **When** a visitante clica Anterior, **Then** a fileira segue para trás e, ao parar, o primeiro livro visível é o último da lista.
3. **Given** o mesmo percurso no cartaz com dois ou mais cães, **When** a volta acontece, **Then** o cartaz também segue em frente (ou para trás, no Anterior) e mostra o cão certo, um cartaz inteiro, sem cartaz cortado e sem vão vazio.
4. **Given** a preferência por menos movimento, **When** a visitante usa a seta ou um ponto, **Then** a posição troca na hora, sem animação e sem troca sozinha, e o ponto ativo acompanha.
5. **Given** a passagem em que uma cópia do primeiro item ocupa o lugar visual do início, **When** se percorre a região com teclado ou leitor de tela, **Then** essa cópia não recebe foco, não é anunciada, não duplica identificador e não ganha ponto próprio.

---

### Edge Cases

- Zero cães publicados para adoção: o cartaz não é desenhado. A fileira Todos os cães ajudados permanece. Não se mistura disponível e não disponível no cartaz.
- Um cão no cartaz: cartaz fixo, sem setas, sem pontos, sem troca sozinha.
- Dois ou mais no cartaz: giram só entre eles, um cartaz inteiro por vez, com setas, pontos e loop.
- Itens em número igual às vagas: a região não gira. Três livros em 1440 ficam os três, parados, sem setas e sem pontos.
- Itens a menos que as vagas: mesma regra, cartões na largura normal, alinhados ao começo, sem esticar.
- A home continua mostrando no máximo os oito livros disponíveis mais recentes. O seed de exemplo não é reduzido. O seed de teste já tem quatro disponíveis, o bastante para girar com três vagas.
- Redimensionar entre 390, 768, 1024 e 1440 no meio do giro não deixa cartão cortado em repouso nem ponto apontando para outro item.
- Vários cliques rápidos em Próximo não dessincronizam o ponto ativo e o primeiro item visível.
- Um arrastar menor que o gesto de passo não troca o item e não impede o clique em Reservar, Quero conhecer ou Ver a adoção.
- Ponteiro em cima, foco dentro da região ou dedo ainda apertado seguram a troca sozinha. Ao sair, o intervalo inteiro (6 s no cartaz, 5 s nas fileiras) recomeça.
- Sem JavaScript, a primeira janela de cartões inteiros aparece, sem barra de rolagem e sem setas ou pontos mortos.
- A seta não fica `disabled` em região que gira. Em região que não gira, o botão não está na árvore acessível.
- Pausar movimentação e Continuar movimentação continuam ausentes.
- A fileira de cães em 1024 px mostra dois cartões, não três. Só a estante passa a três a partir de 1024 px.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A home tem três regiões de carrossel: o cartaz "Destaque para adoção", a fileira "Todos os cães ajudados" e "Na estante agora". As três, quando giram, ganham Anterior e Próximo. A página `/caes` permanece grade. A página `/adocao` não muda.
- **FR-002**: Anterior fica à esquerda do trilho e Próximo à direita, os dois centrados na vertical do trilho (não da faixa de pontos). Não voltam para uma barra acima do cartaz, da fileira ou da estante.
- **FR-003**: Cada seta é um botão com nome acessível exatamente "Anterior" ou "Próximo", em português. O alvo de toque tem pelo menos 44 px nos dois eixos. O foco visível tem contorno de contraste pelo menos 3:1 com o que está em volta (marinho no claro, dourado no painel). Enter e Espaço acionam. A ordem de tabulação é Anterior, trilho, Próximo, pontos.
- **FR-004**: Em região que gira, as setas nunca ficam desabilitadas. Em região que não gira, elas não aparecem e não ficam só escondidas com `disabled`.
- **FR-005**: Acionar a seta, a seta do teclado no trilho focado, um arrastar curto ou a troca sozinha move exatamente uma posição e, se a troca sozinha estiver valendo, reinicia o intervalo por inteiro.
- **FR-006**: A seta parece um selo do pôster: círculo, fundo creme, borda marinho, sombra sólida sem desfoque na cor marinho, marca decorativa em marinho. O contraste da marca sobre o fundo é pelo menos 3:1 em repouso, hover, foco e ativo. No hover o fundo pode ir ao dourado, com a marca ainda em marinho. Não há estado desabilitado.
- **FR-007**: As setas não deslocam o alinhamento do cartaz com a união dos cartões de cão inteiros. Esquerda, direita e largura continuam iguais, tolerância de 1 px, em 390, 768, 1024 e 1440 px.
- **FR-008**: A seta não cobre título do livro, preço, Reservar, nome do cão nem os botões do cartaz (Quero conhecer e o link de adoção). Pode sobrepor só a borda externa do cartão. As duas setas cabem inteiras na viewport. A página não ganha rolagem horizontal em 390, 768, 1024 nem 1440 px.
- **FR-009**: Na estante, no cartaz e na fileira de cães, o passo é um item. Não é uma página inteira. Vale para seta, troca sozinha, arrastar curto e setas do teclado no trilho focado.
- **FR-010**: A estante, quando gira, mostra sempre só cartões inteiros: 1 abaixo de 768 px, 2 de 768 px a 1023 px, 3 a partir de 1024 px. Isso vale em toda posição de repouso, inclusive na volta. Não há fatia, fade de espiada nem cartão cortado.
- **FR-011**: A fileira de cães, quando gira, anda um cartão por passo e mostra 1 abaixo de 768 px, 2 de 768 px a 1199 px e 3 a partir de 1200 px, em toda posição de repouso. A regra antiga de alargar os cartões que sobravam na última página deixa de valer: a janela fica cheia pelo loop. Com itens de menos, os cartões não esticam.
- **FR-012**: O cartaz mostra um cartaz inteiro por vez. Quem entra nele não muda: dois ou mais disponíveis giram só entre eles; um fica fixo; zero não desenha o cartaz; nunca se mistura disponível com não disponível.
- **FR-013**: Cada região que gira tem um ponto por item, não por página. O ponto ativo (`aria-current`) é o do primeiro item visível. Os nomes são "Mostrar a partir de {título}" na estante, "Mostrar a partir de {nome}" na fileira de cães e "Mostrar {nome}" no cartaz. O grupo de pontos tem nome acessível. Clicar o ponto leva àquela posição inicial pelo arco mais curto do loop; empate anda para a frente. Região que não gira não tem pontos.
- **FR-014**: Se a quantidade de itens é menor ou igual à de vagas, a região não gira, não troca sozinha e não mostra setas nem pontos. Os cartões inteiros usam a largura normal de uma vaga e alinham ao começo do trilho.
- **FR-015**: A passagem do último item ao primeiro, por seta Próximo, troca sozinha, arrastar ou teclado, desliza para a frente. A passagem do primeiro ao último desliza para trás. Durante o deslize o movimento não inverte e não percorre mais do que um item. Ao assentar, a janela visível e o ponto ativo são os da posição de destino. Não há piscada, vão vazio nem cartão cortado em repouso.
- **FR-016**: Uma cópia de item usada só para dar continuidade à fita não é alcançável por leitor de tela nem por teclado, não duplica identificador, não conta como ponto e não entra na contagem de itens da região.
- **FR-017**: Nenhuma das três regiões mostra barra de rolagem.
- **FR-018**: Não existem os botões Pausar movimentação nem Continuar movimentação. A troca sozinha para com o ponteiro em cima, com o foco dentro da região e enquanto o dedo ou o ponteiro está apertado. Ao soltar e ao sair, o intervalo recomeça inteiro: cerca de 6 segundos no cartaz e cerca de 5 segundos nas fileiras. Quem pede menos movimento não tem troca sozinha.
- **FR-019**: Com preferência por menos movimento, setas e pontos trocam a posição na hora, sem animação de deslize. O destino é o mesmo do loop. Não há um salto que mostre outra janela no meio do caminho.
- **FR-020**: Sem JavaScript, a primeira janela de cartões inteiros fica visível, sem barra de rolagem e sem setas ou pontos que não funcionam.
- **FR-021**: No trilho focado, a seta do teclado para a direita avança uma posição e a da esquerda recua uma. Tab não fica preso: dá para sair da região. Os pontos são alcançáveis por teclado.
- **FR-022**: Um arrastar horizontal curto, a partir de cerca de 40 px, conta como um passo naquele sentido. Um movimento menor não troca a posição e não cancela o clique nos links do cartão.
- **FR-023**: Continuam valendo, sem regressão: megafone (a frase marcada em 390 px com pelo menos 24 px), alinhamento cartaz × fileira de cães, regra de quem entra no cartaz, ausência de barra, pausa no ponteiro e no foco, `/adocao` utilizável, e verificação automática de acessibilidade sem violação grave ou crítica na home e em `/adocao`.
- **FR-024**: Os testes que ainda exigem a ausência de Anterior e Próximo passam a exigir a presença nas regiões que giram e a ausência nas que não giram. A ausência de Pausar movimentação e de Continuar movimentação continua exigida. A suíte cobre setas, rótulos, foco, clique, teclado, passo de um item, três livros inteiros em 1024 e 1440, a contagem das outras larguras, o loop nos dois sentidos com e sem menos movimento, cópia fora da árvore acessível, pontos e `aria-current`, zero cartão cortado, pausa por ponteiro e por foco, e os três casos do cartaz (zero, um, dois ou mais).
- **FR-025**: Não entra biblioteca de carrossel. Não há atributo de estilo no HTML, nem SVG embutido em `data:`. Não se alteram workflows, `wrangler.jsonc`, autenticação, Gastos médicos, a UX do admin nem a regra de quem vai no cartaz.

### Key Entities

- **Região**: cartaz, fileira de cães ou estante. Tem um nome acessível, uma lista ordenada de itens reais e, quando gira, duas setas e um ponto por item.
- **Item**: um cartaz, um cartão de cão ou um cartão de livro. A ordem é a que a home já publica hoje (livros: até oito disponíveis, do número mais alto ao mais baixo; cães da fileira: disponíveis primeiro, depois ordem e nome; cartaz: só os disponíveis, na mesma ordem da fileira).
- **Posição inicial**: o índice do primeiro item visível. Vai de 0 até N−1, com N igual à quantidade de itens reais. O passo soma ou tira 1, dando a volta.
- **Janela**: os cartões inteiros visíveis a partir da posição inicial. O tamanho é 1 no cartaz; na estante e na fileira de cães depende da largura, como em FR-010 e FR-011. Quando a janela atravessa o fim da lista, ela continua com os primeiros itens, sempre cheia.
- **Cópia de passagem**: repetição visual de um item real, usada só para o deslize não ter fim. Não é item, não é ponto e não é foco.
- **Seta**: Anterior ou Próximo. Existe na árvore acessível somente quando a região gira.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 1440, 1024, 768 e 390 px, cada região que gira oferece Anterior e Próximo ao lado do trilho, com nome exato, alvo de pelo menos 44 px, foco visível e sem estado desabilitado. Um acionamento troca exatamente um item.
- **SC-002**: Na estante, toda posição de repouso mostra 3 livros inteiros em 1024 e 1440 px, 2 em 768 px e 1 em 390 px, quando há mais livros do que vagas. O primeiro título muda um a um.
- **SC-003**: A volta do último ao primeiro, e a do primeiro ao último, termina na janela certa com o ponto certo. Durante o deslize o movimento não volta atrás e não percorre mais de um item. Em repouso não sobra cartão cortado nem vão.
- **SC-004**: Com um só cão no cartaz, não há seta, ponto nem troca sozinha. Com dois ou mais, o cartaz troca um cão por vez e dá a volta para a frente. Com zero, o cartaz não existe.
- **SC-005**: Não há botão Pausar movimentação. Ponteiro ou foco dentro da região seguram a troca sozinha por um intervalo cheio (6 s no cartaz, 5 s nas fileiras). Menos movimento tira a troca sozinha e a animação, e a seta ainda leva ao item certo.
- **SC-006**: Cartaz e fileira de cães permanecem alinhados a 1 px nas quatro larguras. A página não rola na horizontal. A frase marcada do megafone em 390 px tem pelo menos 24 px. A verificação automática de acessibilidade não aponta violação grave ou crítica na home nem em `/adocao`.
- **SC-007**: Dá para operar setas, trilho e pontos pelo teclado, e sair da região com Tab. A cópia de passagem não é anunciada nem focada.

## Assumptions

- A base de código é a branch `009-carrossel-refino` no commit `cf62603`, não a `main`. A CQ-012 está aprovada e só existe nesse commit local. A constituição pede branch a partir da `main`; esta tarefa manda partir da base aprovada, e essa ordem prevalece.
- Autoplay da faixa ~7,5 s (7500 ms) e do cartaz ~9 s (9000 ms), CQ-015 (+50% sobre CQ-012).
- O gesto curto que conta como passo começa em 40 px na horizontal. Abaixo disso o clique no link do cartão segue válido.
- A sombra da seta é sólida e sem desfoque, coerente com o pôster (a design-spec proíbe sombra difusa, não o deslocamento chapado).
- O limite de oito livros na home (`publicado` e `disponivel`) não muda. "Hoje 8" no enunciado é esse limite, não a quantidade do seed de teste.
- Fora dos requisitos acima, a Opção A e o que a CQ-011 e a CQ-012 aprovaram permanecem: tag de adoção, contraste dos botões, UX do admin, Gastos médicos, autenticação e o texto do megafone.
- Não há lição automática registrada para este repositório. Nada a conciliar com a constituição.
