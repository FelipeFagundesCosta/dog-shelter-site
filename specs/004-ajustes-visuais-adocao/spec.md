# Feature Specification: Ajustes visuais e animais para adoção

**Feature Branch**: `004-ajustes-visuais-adocao`

**Created**: 2026-11-21

**Status**: Draft

**Input**: User description: "CQ-007 — Corrigir oito falhas visuais da Opção A (caixas de doação, fileira de livros, texto dos botões, fio do hero, faixa do topo e navegação) e trocar o indicador castrações pagas por animais para adoção, com etiqueta gravável no painel. A categoria de gasto Castração permanece."

## Clarifications

### Session 2026-11-21

Decisões do analista neste ciclo (não havia pessoa para escolher). Cada uma já está nos requisitos.

- Q: As caixas "A gente aceita" e "Não dá pra aceitar" precisam da mesma altura também quando empilham no celular? → A: Abaixo de 768 px elas ocupam a largura inteira da coluna, com a mesma borda esquerda e a mesma borda direita, e a altura segue o conteúdo. De 768 px em diante ficam lado a lado, com a mesma largura e a mesma altura, topo e base alinhados. Vale na home e em Como doar livros.
- Q: Como alinhar o fio do preço quando um título é mais longo, sem cortar o título? → A: O cartão da fileira estica até a altura do mais alto. O fio e o preço descem juntos até o fundo. O título quebra em linhas inteiras; não se corta com reticências. Abaixo de 768 px cada livro é uma linha sozinha, e o alinhamento entre vizinhos não se aplica.
- Q: O texto azul no clique é uma cor nova ou a cor de link já visitado? → A: É a cor boina (`#284C7A`) que o link visitado impõe por cima do branco do botão. Branco sobre laranja queimado fica em 4,26:1 (vale para o texto grande de 19 px já aprovado, limiar 3:1). Boina sobre laranja fica em 2,05:1 e boina sobre marinho em 1,66:1. O texto do botão primário e do botão marinho permanece branco em todos os estados. O fantasma permanece marinho. O destrutivo permanece na tinta laranja.
- Q: O fio do hero deve mudar de lugar em relação ao cartaz? → A: Continua entre a coluna de texto (até 520 px) e o painel do mascote, num vão próprio de 80 px, centrado nesse vão, sem ser coberto pelo azul do painel. Some, como hoje, abaixo de 1200 px, quando o hero empilha.
- Q: Quanto a navegação se afasta de "Cão Quixote", e isso vale no tablet? → A: Em 1024 px ou mais, o vão entre a marca e o primeiro link ("A estante") é 56 px. O botão "Quero doar livros" continua à direita. Abaixo de 1024 px o menu hambúrguer não muda e o cabeçalho fechado continua com no máximo 140 px. Em 768 px os cinco links não cabem numa linha só sem quebrar essa regra, então não se força linha única.
- Q: A faixa do topo alinha Instagram também no celular? → A: Só em 1024 px ou mais, onde "Doe via PIX", o ícone e o arroba aparecem juntos. Abaixo disso a faixa continua só com a frase curta, e "Doe via PIX" fica no menu, como já aprovado.
- Q: Qual é o texto e a cor da etiqueta de adoção? → A: O texto visível é "Disponível para adoção", no mesmo formato das etiquetas do cartaz (pílula, caixa-alta, 12 px). Fundo pêssego e texto marinho (9,88:1). Branco sobre laranja queimado a 12 px ficaria em 4,26:1 e não serve para texto pequeno.
- Q: O que diz a legenda do quarto cartão, e quem entra na conta? → A: Rótulo "animais para adoção", legenda "disponíveis". A conta é só cão publicado com a marca ligada. Rascunho não entra, mesmo com a marca ligada. Zero aparece como zero. "Animais atendidos" continua a ser todos os cães publicados.
- Q: Qual cão de exemplo nasce com a marca? → A: No exemplo longo, Mel ligada e Bidu (oculto) também ligado, para provar que oculto não entra na conta: o quarto número é 1, não 2. Na suíte automática, Rex ligado e um cão oculto extra ligado, que não aparece no site. Não são animais reais.

### Session 2026-11-21 (emenda 005)

A feature `005-gastos-medicos` não reabre as correções visuais nem a etiqueta. Só o nome público da categoria de gasto muda.

- Q: O nome público "Castração" continua obrigatório nesta spec? → A: Não. A feature 005 troca só esse nome visível para "Gastos médicos". A categoria não é removida. O indicador "castrações pagas" continua ausente. Marca-texto, rodapé e histórias continuam. FR-013, FR-019 (no trecho que exigia o texto "Castração"), SC-008 e a entidade "Lançamento de transparência" ficam superados só nesse rótulo. O restante desta spec não se reabre.

### Session 2026-11-21 (emenda 006)

A feature `006-adocao` não reabre as correções visuais nem a etiqueta. Muda o rótulo do terceiro cartão e quantos exemplos nascem disponíveis.

- Q: "Animais atendidos" e a conta 1 do exemplo longo continuam obrigatórios nesta spec? → A: Não. O rótulo visível passa a "animais ajudados". A conta continua todos os publicados (3 no exemplo longo). O quarto número continua "animais para adoção", e no exemplo longo passa a 2: Mel e Thor publicados com a marca. Luna continua publicada sem a marca. Bidu continua oculto com a marca. A frase desta spec que dizia "o quarto número é 1, não 2" fica superada só nessa conta. A etiqueta, as caixas, o fio, a faixa e o vão da marca não se reabrem. O detalhe está em `specs/006-adocao/spec.md`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ler o botão em qualquer estado (Priority: P1)

A visitante aciona "Ver a estante", "Ver estante completa", "Reservar", "Doe via PIX" e os demais botões do site. O texto não vira azul sobre laranja nem azul sobre marinho. Continua branco nos botões de cor cheia e marinho no botão de contorno, antes do clique, por cima, com foco, pressionado e depois de visitado.

**Why this priority**: Texto ilegível impede doar, reservar e abrir a estante. A falha está em todas as páginas que usam botão.

**Independent Test**: Nas rotas início, estante, doar livros, transparência e doar via PIX, em 1440, 768 e 390 px, medir a cor do texto do botão em repouso, hover, foco, pressionado e visitado. Primário e marinho permanecem branco. O anel de foco permanece visível.

**Acceptance Scenarios**:

1. **Given** a home em 1440 px, **When** a visitante olha "Ver a estante" e "Doe via PIX" da seção "Para onde vai cada real", **Then** o texto é branco sobre o fundo do botão, inclusive depois de já ter aberto esses destinos.
2. **Given** a estante com um livro disponível, **When** a visitante pressiona "Reservar" ou "Ver estante completa", **Then** o texto não troca para azul e o contraste do branco sobre marinho permanece acima de 4,5:1.
3. **Given** o foco pelo teclado num botão marinho, **When** o anel aparece, **Then** ele é pêssego, com 3 px, e não some no fundo marinho. No botão laranja e no fantasma o anel continua marinho.
4. **Given** um botão fantasma ("Como doar", "Ver relatório"), **When** a visitante passa o mouse ou já visitou o destino, **Then** o texto continua marinho sobre creme ou papel, nunca boina sobre um fundo da mesma família.

---

### User Story 2 - Caixas de doação do mesmo tamanho (Priority: P1)

A visitante compara "A gente aceita" e "Não dá pra aceitar" na home e na página Como doar livros. As duas caixas alinham pela esquerda e pela direita. No computador e no tablet largo elas também têm a mesma altura, mesmo quando uma lista é mais curta.

**Why this priority**: É a primeira correção pedida nas capturas e aparece nas duas superfícies que explicam a doação de livros.

**Independent Test**: Com as duas listas preenchidas, medir as caixas em 1440 e 768 px (mesma largura, mesma altura, mesmo topo) e em 390 px (mesma largura e mesmas bordas laterais).

**Acceptance Scenarios**:

1. **Given** a home com as duas listas, **When** a largura é 1440 ou 768 px, **Then** as caixas têm a mesma largura e a mesma altura, com diferença de no máximo 1 px no topo, na base e na largura.
2. **Given** a página Como doar livros, **When** a largura é 1440 ou 768 px, **Then** o mesmo alinhamento da home se repete, e as caixas não ficam uma embaixo da outra.
3. **Given** qualquer uma das duas páginas em 390 px, **When** as caixas empilham, **Then** as duas ocupam a largura da coluna, com a mesma borda esquerda e a mesma borda direita, sem uma delas recuada.
4. **Given** uma lista mais curta que a outra, **When** as caixas estão lado a lado, **Then** a caixa mais vazia ainda ocupa a altura da irmã.

---

### User Story 3 - Preço alinhado na fileira de livros (Priority: P1)

Na home ("Na estante agora") e na estante, um título longo deixa o cartão mais alto, mas o fio que separa título e autor do preço fica na mesma altura em todos os cartões daquela fileira. O título continua legível por inteiro.

**Why this priority**: A fileira torta é visível na captura da estante e se repete na home.

**Independent Test**: Numa fileira com um título de duas linhas ou mais e um título de uma linha, em 1440 e 768 px, a coordenada vertical do fio difere no máximo 1 px entre os cartões da mesma fileira. Em 390 px o livro é uma linha sozinha e o título não é cortado.

**Acceptance Scenarios**:

1. **Given** dois cartões vizinhos na mesma fileira, um com título longo, **When** a visitante olha o fio acima do preço, **Then** os fios começam na mesma altura.
2. **Given** o título longo, **When** ele não cabe numa linha, **Then** ele quebra e permanece inteiro, sem reticências e sem sumir.
3. **Given** a largura de 390 px, **When** os livros viram linhas, **Then** cada linha continua com capa, título, autor, preço e reserva, e não há corte novo do título.

---

### User Story 4 - Fio do hero no meio do vão (Priority: P2)

Na home larga, o fio vertical entre o texto e o cão leitor fica no centro do espaço que separa as duas colunas. O quadrado azul do mascote não cobre o fio nem o empurra para cima do texto.

**Why this priority**: O hero é a primeira imagem da home. A correção é local e não muda o texto nem a ilustração.

**Independent Test**: Em 1440 px, a distância do fio até a coluna de texto e a distância do fio até o painel azul diferem no máximo 2 px. Abaixo de 1200 px o fio vertical não aparece e a página não rola na horizontal.

**Acceptance Scenarios**:

1. **Given** a home em 1440 px, **When** a visitante olha o hero, **Then** o fio de 2 px está no centro de um vão de 80 px entre o texto e o painel, e o azul do painel não o atravessa.
2. **Given** a home em 768 ou 390 px, **When** o hero empilha, **Then** não há fio vertical solto e o cão continua dentro do painel.
3. **Given** o marca-texto do hero, **When** a visitante lê a causa, **Then** o texto continua "alimentação, castração, medicação & cuidados básicos".

---

### User Story 5 - Faixa do topo e navegação com respiro (Priority: P2)

Na faixa azul, "Doe via PIX", o ícone do Instagram e o arroba ficam na mesma linha. Na barra de baixo, os links não encostam em "Cão Quixote" e também não fogem para o canto direito.

**Why this priority**: O cabeçalho aparece em todas as páginas públicas. O hambúrguer já aprovado não pode quebrar.

**Independent Test**: Em 1440 px, com Instagram cadastrado, os centros verticais dos três itens da faixa diferem no máximo 2 px. O vão entre a marca e "A estante" mede 56 px, com tolerância de 8 px. Em 390 e 768 px o botão de menu continua no lugar e o cabeçalho fechado não passa de 140 px.

**Acceptance Scenarios**:

1. **Given** um Instagram cadastrado e largura de 1440 px, **When** a visitante olha a faixa, **Then** "Doe via PIX", o ícone e o arroba compartilham a mesma linha, sem um deles mais alto ou mais baixo.
2. **Given** a mesma largura, **When** a visitante olha a navegação, **Then** há um vão perceptível (56 px) entre "Cão Quixote" e "A estante", e "Quero doar livros" continua à direita.
3. **Given** largura de 768 ou 390 px e o menu fechado, **When** a visitante olha o topo, **Then** vê a frase curta, a marca e o botão de menu, sem os cinco links numa linha quebrada, e a altura do cabeçalho não passa de 140 px.
4. **Given** o menu aberto abaixo de 1024 px, **When** a visitante aciona o botão, Esc ou um link, **Then** o painel abre e fecha como hoje, com o rótulo "Abrir menu" ou "Fechar menu".

---

### User Story 6 - Animais para adoção no lugar de castrações pagas (Priority: P1)

A faixa de impacto deixa de contar castrações pagas. O quarto cartão passa a ser "animais para adoção": cães publicados que a equipe marcou como disponíveis. No cartão e na página do cão aparece uma etiqueta. Cão sem a marca, ou ainda oculto, não mostra etiqueta e não entra no número.

**Why this priority**: O número antigo não representa o trabalho do sebo, porque a castração às vezes é gratuita. A etiqueta é o que torna o número verificável.

**Independent Test**: Com o exemplo longo, a home mostra 1 livro vendido, R$ 21,00, 3 animais atendidos e 1 animal para adoção. Mel tem a etiqueta; Bidu não aparece. No painel, a marca liga e desliga. A página de transparência continua mostrando a categoria "Castração".

**Acceptance Scenarios**:

1. **Given** a home, **When** a visitante lê os quatro cartões, **Then** a ordem é livros vendidos, arrecadados, animais atendidos e animais para adoção, e em lugar nenhum se lê "castrações pagas".
2. **Given** nenhum cão publicado com a marca, **When** a visitante lê o quarto cartão, **Then** o número é 0.
3. **Given** um cão publicado com a marca e um oculto com a marca, **When** a visitante abre a home, a lista de cães e a página do cão publicado, **Then** só o publicado mostra a etiqueta, e o quarto número não inclui o oculto.
4. **Given** a pessoa da equipe no formulário de cão novo, **When** ela não mexe na marca, **Then** a marca nasce desligada. Ao editar, ela liga, grava, vê a etiqueta no site, desliga e a etiqueta some.
5. **Given** a transparência de novembro de 2025 do exemplo, **When** a visitante lê as barras, **Then** a categoria "Castração" continua visível, e o marca-texto do hero e o rodapé continuam falando de castração como destino do dinheiro.
6. **Given** a lista do painel, **When** a equipe olha os cães, **Then** dá para ver quem está marcado, sem abrir cada ficha.

---

### Edge Cases

- Lista de aceitos ou de recusados com uma linha só e a outra com várias: lado a lado, as caixas ainda têm a mesma altura.
- Título de livro numa única palavra mais larga que o cartão: a palavra pode quebrar no meio para não estourar a página; o título não some.
- Fileira com um único cartão: não há vizinho para alinhar; o cartão apenas não corta o título.
- Instagram vazio: a faixa mostra a frase e "Doe via PIX" sem ícone nem arroba, e esses dois não ficam desalinhados entre si. Não se inventa um @.
- Cão publicado sem a marca: cartão e ficha iguais aos de hoje, sem etiqueta.
- Cão oculto com a marca: fora da home, da lista, da ficha e da conta. A ficha pública continua como página inexistente.
- Marca ligada e depois o cão é ocultado: a etiqueta e a conta deixam de incluí-lo na hora em que ele deixa de estar publicado.
- Todos os cães desmarcados: o quarto número é 0, não um traço nem um espaço vazio.
- Botão que é um controle (Copiar, Salvar, Aplicar) e não um link: o texto também não muda de cor ao pressionar.
- Botão destrutivo (Excluir): o texto continua na tinta laranja, não vira azul de link visitado.
- Largura 768 px: menu hambúrguer, caixas lado a lado, livros em duas colunas. Largura 390 px: caixas empilhadas, livros em linha, fio do hero ausente.
- Os dois desvios que ficaram de fora continuam de fora: ícones em `data:` bloqueados pela política de segurança (caixa de filtro, seta de ordenação, X de erro no painel) e o visto do PIX que aparece antes do clique.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O texto dos botões primário (laranja) e marinho permanece branco em repouso, hover, foco, pressionado e visitado. O texto do botão fantasma permanece marinho. O texto do botão destrutivo permanece na tinta laranja. Nenhum desses textos usa a cor boina nem outra cor próxima do fundo daquele estado.
- **FR-002**: O contraste do texto do botão contra o fundo daquele estado é de pelo menos 4,5:1 para texto pequeno e de pelo menos 3:1 para texto grande (19 px ou mais, em negrito). O branco sobre laranja queimado (`#D35013`) mede 4,26:1 e só vale no botão primário já desenhado a 19 px em negrito. O branco sobre marinho mede 14,53:1 e o branco sobre o painel (hover do marinho) mede 12,63:1. O marinho sobre pêssego da etiqueta mede 9,88:1. Boina sobre laranja (2,05:1) e boina sobre marinho (1,66:1) não podem aparecer em botão.
- **FR-003**: Todo botão mantém anel de foco visível de 3 px com afastamento de 2 px: marinho sobre o botão laranja, o fantasma e o destrutivo; pêssego sobre o botão marinho. Hover pode escurecer o fundo (laranja para laranja escuro, marinho para painel, fantasma para papel) e o pressionado pode descer 1 px. O texto não acompanha essa troca virando outra cor.
- **FR-004**: "A gente aceita" e "Não dá pra aceitar" aparecem na home e em Como doar livros. De 768 px em diante elas dividem a mesma linha, com a mesma largura, a mesma altura, o mesmo topo e a mesma base (diferença máxima de 1 px). Abaixo de 768 px cada uma ocupa a largura da coluna, alinhada à outra nas bordas laterais. Uma lista mais curta não encolhe a caixa quando as duas estão lado a lado.
- **FR-005**: Na home e na estante, de 768 px em diante, o fio acima do preço fica na mesma altura em todos os cartões da mesma fileira (diferença máxima de 1 px), mesmo quando os títulos ocupam números de linhas diferentes. O mecanismo é esticar o cartão até a altura da fileira e empurrar o fio, junto com o preço, para o fundo. Não se usa uma altura fixa de título.
- **FR-006**: Título de livro não é cortado com reticências nem escondido para forçar o alinhamento. Abaixo de 768 px o cartão continua no formato de linha já aprovado (capa 72 por 104 px, título ao lado, botão redondo de reservar).
- **FR-007**: Em 1200 px ou mais, o fio vertical do hero tem 2 px, cor marinho, e fica centrado num vão de 80 px entre a coluna de texto (no máximo 520 px) e o painel do mascote. A distância até cada coluna difere no máximo 2 px. O painel azul não cobre o fio. A ilustração continua o arquivo atual, 430 por 548 px, com respiro de 24 px. Abaixo de 1200 px o fio vertical não é desenhado.
- **FR-008**: Em 1024 px ou mais, "Doe via PIX", o ícone do Instagram e o arroba (quando o Instagram existe) têm o centro vertical na mesma linha, com diferença máxima de 2 px. Abaixo de 1024 px a faixa continua só com a frase curta, e "Doe via PIX" continua no menu aberto. Não se inventa Instagram vazio.
- **FR-009**: Em 1024 px ou mais, o espaço entre a borda direita da marca "Cão Quixote" e a borda esquerda de "A estante" mede 56 px (tolerância de 8 px para cada lado). Os links não vão para o canto direito. "Quero doar livros" permanece à direita. O vão de 32 px entre os links não muda.
- **FR-010**: Abaixo de 1024 px o menu continua hambúrguer: botão de 44 px, `aria-expanded`, rótulos "Abrir menu" e "Fechar menu", Esc e o clique no link fecham, e o cabeçalho fechado tem no máximo 140 px. Nenhuma página das rotas já listadas ganha rolagem horizontal em 390, 768 ou 1440 px.
- **FR-011**: A faixa de impacto mostra, nesta ordem: livros vendidos (desde o início), arrecadados (em vendas), animais atendidos (publicados) e animais para adoção (disponíveis). Os três primeiros cálculos não mudam. O quarto é a quantidade de cães publicados com a marca de adoção ligada. Zero aparece como 0.
- **FR-012**: A expressão "castrações pagas" não aparece na interface pública, no painel, nos testes nem na cópia operacional. O cálculo antigo, que contava lançamentos de transparência da categoria castração, deixa de alimentar a home.
- **FR-013**: A categoria de gasto permanece no cadastro, no seletor do painel, nas barras de "Para onde vai cada real" e nos exemplos de gasto. Permanecem também o marca-texto do hero ("alimentação, castração, medicação & cuidados básicos"), o rodapé que descreve o destino do dinheiro e as histórias que dizem que um cão foi castrado. Esses textos não viram "adoção". Superada em 2026-11-21 pela feature 005 só no rótulo visível, que passa a "Gastos médicos", e no teste que deixa de exigir o texto "Castração". A categoria não sai.
- **FR-014**: Cada cão ganha a marca inteira "disponível para adoção", só 0 ou 1, nascendo em 0 nos cães que já existem e nos novos. A marca entra numa migração nova, a seguinte à de acesso, sem reescrever as migrações já aplicadas. Cães já gravados ficam desligados até a equipe ligar.
- **FR-015**: No formulário de criar e de editar cão, ao lado de "Publicado", há a opção "Disponível para adoção", desligada por padrão na criação e refletindo o valor gravado na edição. Desligar grava 0. A lista de cães do painel mostra se a marca está ligada.
- **FR-016**: No site público, o cão publicado com a marca ligada mostra a etiqueta "Disponível para adoção" no cartão (home e lista de cães) e na página do cão. A etiqueta usa o formato das etiquetas do cartaz: pílula, caixa-alta, 12 px, fundo pêssego, texto marinho. Cão sem a marca não mostra a etiqueta. A etiqueta não substitui o nome do cão no título da página.
- **FR-017**: A home continua mostrando no máximo três cães publicados. A etiqueta aparece neles quando a marca está ligada. A conta do quarto cartão inclui todos os publicados com a marca, não só os três da vitrine. Oculto não entra na vitrine nem na conta.
- **FR-018**: Os dados continuam de exemplo. No exemplo longo, Mel (publicada) fica ligada e Bidu (oculto) fica ligado; Thor e Luna ficam desligados. Na suíte automática, Rex fica ligado e existe um cão oculto ligado que o público não vê. Não se usa animal real nem dado pessoal novo.
- **FR-019**: Cada comportamento novo tem teste automático não interativo: a cor do texto dos botões, o tamanho das caixas, o fio dos cartões, o vão da navegação, a ausência de "castrações pagas", a etiqueta, o padrão desligado e a conta que ignora ocultos. A suíte que já existia continua passando. Superada em 2026-11-21 pela feature 005 a exigência do texto "Castração" na transparência: o teste passa a exigir "Gastos médicos".
- **FR-020**: Não se altera o modelo de entrada da equipe, os fluxos de publicação, a política de segurança (sem estilo inline, sem ícone em `data:` novo), os workflows, os vínculos e identificadores de publicação, nem segredos. Reserva, PIX, catálogo e cães já publicados continuam com as mesmas regras, fora a etiqueta e o quarto número.
- **FR-021**: A referência visual registra, por escrito, que o quarto cartão e as oito correções são pedido de 21/11/2026 e prevalecem sobre o cartaz original nesses pontos. Os quadros do cartaz não são redesenhados. Fora desses pontos, a Opção A continua valendo, inclusive os desvios já aceitos.
- **FR-022**: As oito correções e a regra de contraste são conferidas em 1440, 768 e 390 px. Onde uma correção só existe numa faixa de largura (fio do hero, trio da faixa, vão da navegação, altura comum das caixas, fio alinhado dos livros), as outras larguras conferem que o comportamento já aprovado daquela faixa não quebrou.
- **FR-023**: Continuam de fora, sem tentativa de correção neste ciclo: ícones SVG embutidos como `data:` que a política de segurança bloqueia (caixa do filtro, seta de ordenação e o X de erro no painel) e o visto do PIX que aparece antes do clique.

### Key Entities

- **Cão ajudado**: passa a ter a marca "disponível para adoção" (ligada ou desligada). Desligada é o padrão. Só combina com "publicado" para aparecer no site e na conta. Nome, história, custeio, foto e ordem não mudam.
- **Indicador de impacto**: número da home, não gravado. Livros vendidos, arrecadados, animais atendidos e animais para adoção. O quarto deixou de ser a contagem de lançamentos de castração.
- **Lançamento de transparência**: a categoria continua um destino de dinheiro, não um indicador da faixa. Superado no rótulo em 2026-11-21 pela feature 005: o nome público passa a "Gastos médicos".
- **Etiqueta de adoção**: apresentação visual, não um registro próprio. Existe na tela só enquanto o cão está publicado e com a marca ligada.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 100% dos botões primários e marinhos das rotas início, estante, doar livros, transparência e doar via PIX, o texto permanece branco em repouso, hover, foco, pressionado e visitado. O branco sobre marinho fica em pelo menos 4,5:1 (medido 14,53:1). O branco sobre laranja queimado no botão de 19 px fica em pelo menos 3:1 (medido 4,26:1).
- **SC-002**: Em 1440 e 768 px, as duas caixas de doação, na home e em Como doar livros, diferem no máximo 1 px em largura, altura e topo. Em 390 px diferem no máximo 1 px na borda esquerda e na largura.
- **SC-003**: Em 1440 e 768 px, numa fileira com títulos de alturas diferentes, os fios acima do preço diferem no máximo 1 px. O título longo permanece inteiro.
- **SC-004**: Em 1440 px, as duas distâncias do fio do hero (até o texto e até o painel) diferem no máximo 2 px, e o painel não cobre o fio. Em 768 e 390 px o fio vertical não aparece.
- **SC-005**: Em 1440 px, com Instagram cadastrado, os centros verticais de "Doe via PIX", do ícone e do arroba diferem no máximo 2 px. O vão entre a marca e "A estante" fica entre 48 e 72 px. Em 390 e 768 px o cabeçalho fechado tem no máximo 140 px e o menu hambúrguer abre e fecha.
- **SC-006**: Nenhuma tela pública nem do painel, e nenhum teste automático, contém a expressão "castrações pagas". A home do exemplo longo mostra 1 livro vendido, R$ 21,00 arrecadados, 3 animais atendidos e 1 animal para adoção.
- **SC-007**: A etiqueta aparece no cartão e na ficha só do cão publicado com a marca ligada. Um oculto com a marca não aparece e não aumenta o número. Desligar a marca remove a etiqueta. Cão novo sem a opção marcada grava desligado.
- **SC-008**: O marca-texto do hero continua com a palavra "castração". Superado em 2026-11-21 pela feature 005 o rótulo da categoria na transparência, que passa a "Gastos médicos" no lugar de "Castração".
- **SC-009**: A verificação automática de acessibilidade das rotas já avaliadas não aponta falha grave ou crítica nova. As páginas já medidas continuam com pelo menos 90 em desempenho, acessibilidade, boas práticas e SEO. Não há rolagem horizontal em 390, 768 e 1440 px.
- **SC-010**: Busca, reserva, PIX, entrada da equipe, último membro ativo e página inexistente continuam passando sem mudança de regra.

## Assumptions

- A base desta feature é a branch `003-login-cloudflare-access` no commit `5de9574`, não a `main`. A `main` ainda não contém o site implementado.
- A stack permanece a do repositório: Astro 5, TypeScript estrito, Cloudflare (D1, R2, Access), Vitest, Playwright e axe. Não se adiciona dependência.
- O branco sobre laranja queimado a 19 px em negrito já é o botão primário aprovado na constituição visual (limiar de texto grande, 3:1). Este ciclo não escurece o laranja de repouso para perseguir 4,5:1, porque isso afastaria o botão do cartaz. O que se corrige é o texto boina, que fica abaixo de 3:1.
- A leitura automática da cor de um link visitado é limitada pelo navegador. O teste automático confere o texto da regra de estilo e as cores que o navegador deixa medir (repouso, hover, foco, pressionado). A pessoa que testa o visual confere o visitado com os olhos.
- A suíte automática não cadastra Instagram, porque o contato de exemplo da suíte precisa continuar com quatro "Ainda não informado". O alinhamento do trio da faixa é conferido no exemplo longo, que tem `@caoquixote.exemplo`, e por uma checagem da regra de estilo na suíte.
- "Um pouco para a direita" foi fixado em 56 px para ser medível. Não é centralizar os links no vão inteiro nem encostá-los no botão da direita.
- O exemplo longo, depois da mudança, tem um animal para adoção (Mel), não dois: Bidu está oculto.
- Volume segue o da v1: até 100 cães. Não se cria índice novo para a conta.

## Out of Scope

- Redesenhar os quadros PNG do cartaz ou trocar a ilustração do cão leitor.
- Remover a categoria de gasto Castração ou reescrever textos que descrevem o destino do dinheiro.
- Corrigir ícones `data:` bloqueados pela política de segurança e o visto do PIX antes do clique.
- Mudar autenticação, workflows, vínculos de publicação, segredos ou o esquema além da marca nova no cão.
- Pagamento, carrinho, newsletter, formulário público de adoção ou pedido de adoção com dados da visitante. A etiqueta só informa; não abre um fluxo de adoção.
- Empurrar os links da navegação para a extrema direita ou mostrar o menu horizontal abaixo de 1024 px.
