# Feature Specification: Fidelidade estrita ao pôster vintage

**Feature Branch**: `002-fidelidade-figma`

**Created**: 2026-11-20

**Status**: Draft

**Input**: User description: "Levar todas as páginas públicas e do admin do Cão Quixote à fidelidade estrita com a Opção A Pôster vintage (referência em design/), sem perder funcionalidade, rotas ou dados de exemplo já publicados."

## Clarifications

### Session 2026-11-20

Respostas decididas pelo analista neste ciclo (não havia pessoa disponível para escolher). Cada uma já está refletida nos requisitos e nas premissas.

- Q: De onde vêm os quatro números da faixa de impacto se o site não guarda "livros vendidos", "arrecadados", "animais atendidos" nem "castrações pagas"? → A: São calculados do que já existe, sem coluna nova: livros vendidos = quantidade de livros com status vendido; arrecadados = soma dos preços desses livros; animais atendidos = quantidade de cães publicados; castrações pagas = quantidade de lançamentos de transparência na categoria castração. Zero aparece como zero. Os números 412, R$ 3.480, 37 e 18 do cartaz são só ilustração e não podem ser exibidos no lugar do cálculo (FR-008). Superseded em 2026-11-21 só no quarto número: ver a sessão dessa data. Os três primeiros cálculos permanecem.
- Q: Os três passos e as listas "aceita / não aceita" da home copiam o texto do cartaz ou o que a equipe gravou? → A: A forma é a do cartaz (cartões numerados e duas caixas). O texto é o que está em "como doar" no painel, uma linha por item. Se a equipe ainda não publicou o conjunto completo, a seção mostra o aviso já existente e não inventa os passos do cartaz (FR-010).
- Q: O cartão do cão mostra um valor em reais à direita, mas o cadastro só tem o texto "o que a renda custeou". O que aparece? → A: Só esse texto, sob o rótulo "O sebo custeou". Não se inventa um valor em reais (FR-011).
- Q: O cartaz filtra o estado em três opções ("Marcas de uso") e tem um atalho "Clássicos". O catálogo de hoje tem quatro estados e os gêneros vêm dos livros publicados. O que prevalece? → A: Continuam os quatro estados e os mesmos parâmetros de endereço (gênero, estado, preço mínimo, preço máximo, disponibilidade, busca e página). "Marcas de uso" é só o visual das etiquetas Regular e Gasto. O atalho "Clássicos" só aparece se existir livro publicado nesse gênero (FR-016, FR-018).
- Q: O link "Doe via PIX" cabe na faixa do topo no celular sem estourar a altura do cabeçalho? → A: Em largura de computador (1024 px ou mais) o link fica na faixa do topo, ao lado do Instagram. Abaixo disso a faixa fica numa linha só com o texto curto, e "Doe via PIX" entra no menu aberto, no rodapé e na seção de transparência. O cabeçalho fechado, com a faixa, mede no máximo 140 px (FR-003, FR-005).

### Session 2026-11-21

Emenda da feature `004-ajustes-visuais-adocao`. O quarto indicador deixa de ser "castrações pagas". O restante desta spec continua valendo.

- Q: O quarto número da faixa ainda é a quantidade de lançamentos de castração? → A: Não. Desde 21/11/2026 o quarto número é "animais para adoção": cães publicados marcados como disponíveis para adoção. A resposta de 20/11/2026 vale só para os três primeiros números (livros vendidos, arrecadados, animais atendidos). A categoria de gasto continua existindo e os textos que descrevem o destino do dinheiro não mudam. O detalhe está em `specs/004-ajustes-visuais-adocao/spec.md`. Superada em 2026-11-21 só no nome público da categoria: ver a emenda 005 abaixo.

Emenda da feature `005-gastos-medicos`. O nome público da categoria que o cartaz chama de Castração passa a Gastos médicos. O restante desta spec continua valendo.

- Q: As barras de "Para onde vai cada real" continuam com o rótulo Castração? → A: Não. Desde 21/11/2026 esse rótulo é "Gastos médicos", com cruz médica no lugar da tesoura. A ordem e as porcentagens não mudam. Alimentação, Medicamentos, Cuidados básicos e Outros não mudam de nome. Marca-texto, rodapé e histórias não mudam. O cartaz e os PNG não são redesenhados; a emenda em `design/design-spec.md` prevalece nesse ponto. O detalhe está em `specs/005-gastos-medicos/spec.md` (FR-012).

Decisões da CQ-004 (fidelidade residual), tomadas pelo analista. Cada uma já está nos requisitos.

- Q: Como o nome do autor nas capas laranja fica legível no nível AA sem inventar cor? → A: Continua creme, na face Alegreya, porém em negrito a 19 px, só nas capas laranja (`#D35013`) e laranja-escura (`#B8460F`). A 15 px nenhuma cor da paleta chega a 4,5:1 sobre `#D35013` (o branco fica em 4,26:1). 18 px em negrito ainda conta como texto pequeno na leitura automática de contraste. 19 px em negrito conta como texto grande (limiar 3:1), e o creme passa (3,56:1 e 4,47:1). O título dessas capas não muda. As outras capas continuam com o autor a 15 px (FR-023, FR-036).
- Q: A ilustração do cão leitor deve ser outro arquivo ou só ocupar o retângulo do cartaz? → A: O arquivo atual permanece. Em tela larga de 1440 px o desenho ocupa 430 por 548 px dentro do painel. No celular continua cabendo no painel de 380 px (FR-007).
- Q: O cartão da estante que estica além de 282 px vira exceção escrita ou volta à medida do cartaz? → A: Volta a no máximo 282 px na estante larga, a mesma largura dos quatro cartões da home. O filtro continua com 260 px. Não se registra exceção para 301 px (FR-039).
- Q: No tablet, o recuo de 40 px vale também para a faixa marinho do topo? → A: Não. Só a barra da marca e do menu alinha os 40 px com o miolo. A faixa do topo fica como está. Abaixo de 768 px o recuo continua 20 px; de 1024 px em diante continua 96 px (FR-039).
- Q: A página de entrada do painel ganha descrição e dados de compartilhamento, e as páginas internas do painel também? → A: Só a página de entrada. Ela continua de fora dos índices de busca. As páginas internas do painel ficam para outro ciclo (FR-040).

Decisões da CQ-004 ciclo 2, tomadas pelo analista depois do ciclo 1 reprovado (HEAD `c35b690`). Gates passaram. Cada decisão já está nos requisitos.

- Q: O grito do megafone em 768 px (22 px, peso 400, `#B8460F` sobre `#F8CE99`, 3,64:1) passa a exceção ou cresce até texto grande? → A: Cresce. De 768 a 1199 px fica em 24 px, peso 400. No axe 4.14.1, `pt = ceil(px * 72) / 96` e o peso regular é texto pequeno só quando esse valor é menor que 18. 24 px dá 18 pt exatos e o limiar cai para 3:1; 3,64:1 passa. Abaixo de 768 px continua 22 px (desvio aceito 2). De 1200 px em diante continua 40 px (FR-041).
- Q: O título da capa da linha a 12 px falha contraste sobre verde, laranja e laranja-escuro. Muda a cor, o tamanho, ou vira desvio? → A: Vira o desvio aceito 6. A caixa continua 72×104, padding 8, Lilita One 12 px peso 400, creme, alinhado à base. Nenhuma cor da paleta atinge 4,5:1 sobre `#D35013` (branco fica em 4,26:1, creme em 3,56:1). 12 px negrito ainda é texto pequeno (9 pt; o limiar de negrito é 14 pt). 24 px ou 19 px negrito passariam no limiar de texto grande e cortariam o título nessa caixa. Sobre `#5E7A5A` o branco passa (4,76:1) e sobre `#B8460F` osso, creme-claro e branco passam, mas o script pinta o título de creme em toda capa e `#D35013` continuaria reprovando. A leitura automática pode marcar falha grave só nesse título, só abaixo de 768 px, e só nessas três capas (FR-037).
- Q: O cabeçalho da estante encosta na borda da viewport. O recuo de 96/40/20 px vale para ele? → A: Vale. O atalho `padding` que zera os lados sai. O respiro vertical fica 48 px no topo e 32 px na base, como o frame. O corpo da estante não muda (FR-042).
- Q: O número do círculo da paginação a 17 px volta para 16 px neste ciclo? → A: Sim. É o tamanho já escrito na referência. O círculo continua 44 px (FR-043).

### Session 2026-11-21

Decisões da CQ-006, tomadas pelo analista. A CQ-004-retomada esgotou os ciclos em 2026-11-21 com HEAD `b9805be`. O título da capa da linha já cabe na caixa, e o seletor de arquivo já não é o botão nativo. Restam duas divergências maiores. Cada decisão já está nos requisitos.

- Q: Na página de livro novo, em 390 px, a pílula e o campo de título medem a mesma largura. «No máximo a largura do título» aceita essa igualdade? → A: Não. A pílula fica só na largura do texto «Escolher arquivo» e, nas três larguras (390, 768 e 1440), essa largura é menor que a do campo de título. Igualar os dois em 390 px continua sendo a barra esticada (FR-045).
- Q: O texto visível «Escolher arquivo» vale só no livro novo, e os rótulos de campo também perdem a caixa-alta? → A: O texto visível da pílula é «Escolher arquivo» nas quatro páginas de envio (livro novo, edição de livro, cão novo, edição de cão) e nas três larguras. Os rótulos de campo («Capa», «Nova capa», «Foto», «Nova foto») continuam em caixa-alta (FR-044).
- Q: O encolhimento da pílula vale para as quatro páginas? → A: Só a página de livro novo estica a pílula. As outras três já ficam na largura do texto e assim permanecem. A faixa em branco de 16 px acima da pílula, que só aparece no livro novo, sai junto: a pílula encosta como nas outras três páginas (FR-045).

### Session 2026-11-21

Emenda da feature `006-adocao`. O menu ganha Adoção. O terceiro cartão da faixa muda de rótulo. O restante desta spec continua valendo.

- Q: O menu continua só com os cinco links do cartaz? → A: Não. Entra "Adoção" (`/adocao`) entre "Cães ajudados" e "Transparência", no computador e no menu do celular. A ficha de um cão continua marcando "Cães ajudados". O vão da marca até "A estante" não muda (FR-002, FR-006).
- Q: O terceiro cartão continua "animais atendidos"? → A: Não. O rótulo visível passa a "animais ajudados". A conta continua a quantidade de cães publicados. "Animais para adoção" não muda de conta. O exemplo longo, depois desta emenda, mostra 3 e 2, porque Thor também fica disponível além de Mel (FR-008). O detalhe está em `specs/006-adocao/spec.md`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Chegar e se orientar pelo pôster (Priority: P1)

Uma pessoa abre qualquer página pública e reconhece na hora o cartaz do Cão Quixote: faixa marinho no topo, marca com o logo, os caminhos do menu e o botão de doar livros, fio sob a navegação e rodapé marinho com contato. No celular o cabeçalho cabe numa linha e um botão abre o menu. Emenda 2026-11-21 (006): os caminhos passam a seis, com Adoção entre Cães ajudados e Transparência.

**Why this priority**: Sem essa casca, home e catálogo não passam na comparação com a referência, e o celular hoje quebra o menu em duas linhas.

**Independent Test**: Abrir Contato em 1440 px e em 390 px. No largo, os links do menu e "Quero doar livros" estão visíveis sem abrir nada. No estreito, o cabeçalho fechado tem no máximo 140 px de altura, nenhum link do menu aparece, e o botão abre e fecha a lista. Emenda 2026-11-21 (006): o link Adoção entra nessa lista.

**Acceptance Scenarios**:

1. **Given** uma página pública em 1440 px, **When** a visitante olha o topo, **Then** vê a frase "Todo livro vendido vira cuidado para um animal comunitário.", o Instagram somente se houver endereço cadastrado, o link "Doe via PIX" para `/doar`, o logo, "CÃO QUIXOTE" e "SEBO SOLIDÁRIO", os links "A estante", "Como doar", "Cães ajudados", "Adoção", "Transparência" e "Contato", e o botão "Quero doar livros". Emenda 2026-11-21 (006): Adoção aponta para `/adocao`.
2. **Given** a mesma página abaixo de 1024 px com o menu fechado, **When** a visitante olha o topo, **Then** a faixa diz "Todo livro vendido vira cuidado animal.", o logo e o nome cabem na mesma linha do botão de menu, e a altura do cabeçalho inteiro é de no máximo 140 px.
3. **Given** o menu fechado abaixo de 1024 px, **When** a visitante aciona o botão, **Then** ele anuncia "Fechar menu", a lista mostra os links do menu (incluindo Adoção, emenda 2026-11-21), "Doe via PIX" e "Quero doar livros" em largura total, e Esc, o botão ou um link fecham o painel. Com o menu fechado o botão anuncia "Abrir menu".
4. **Given** a página "A estante", **When** a visitante observa a navegação, **Then** "A estante" é o item ativo (marca-texto) e os demais não são.
5. **Given** qualquer página pública, **When** a visitante chega ao fim, **Then** o rodapé marinho mostra a marca, o texto do sebo, o bloco "CONTATO" só com os dados que existem e a linha de copyright com o link Privacidade.
6. **Given** um campo de contato vazio, **When** a visitante está fora da página Contato, **Then** o rodapé e a faixa não inventam telefone, @ ou endereço e não repetem a frase "Ainda não informado".

---

### User Story 2 - Ler a home como o cartaz (Priority: P1)

A visitante abre a página inicial e percorre, nesta ordem, o hero em forma de pôster, os quatro números de impacto, a estante com livros de verdade, como doar, os cães publicados, para onde vai o dinheiro, a chamada do WhatsApp e o rodapé. No computador o hero parece o recorte da referência; no celular a mesma história empilha numa coluna.

**Why this priority**: A home é a página que o Felipe comparou com o Figma e a que hoje menos se parece com a escolha dele.

**Independent Test**: Com os dados de exemplo publicados, abrir `/` em 1440 px e em 390 px e conferir a ordem das seções, o título do hero, quatro livros disponíveis mais recentes, três cães publicados e números que batem com o cálculo da clarificação — não com 412 ou R$ 3.480.

**Acceptance Scenarios**:

1. **Given** a home no computador, **When** a visitante lê o hero, **Then** o único título principal é "SEUS LIVROS PARADOS PODEM SER MAIS ÚTEIS DO QUE VOCÊ IMAGINA!" em caixa-alta, enorme e centralizado, com traços laranja dos dois lados, um fio grosso abaixo, a chamada "Aqui você doa, a gente vende e algum animal comunitário se beneficia!", a frase "Todo dinheiro arrecadado vira" e o marca-texto "alimentação, castração, medicação & cuidados básicos!", os botões "Ver a estante" e "Como doar", e o painel escuro com o cão leitor.
2. **Given** a home no celular, **When** a visitante lê o mesmo hero, **Then** o título cabe na largura, os botões ocupam a largura útil e o painel do cão vem abaixo do texto, sem rolagem horizontal.
3. **Given** livros e cães de exemplo publicados, **When** a visitante vê "Na estante agora" e "Cães que estamos ajudando", **Then** aparecem até quatro livros disponíveis mais recentes e até três cães publicados, com título, autor ou história e preço ou custeio vindos do cadastro. Foto existente substitui o bloco colorido ou o espaço "foto do cão".
4. **Given** nenhum livro vendido e nenhum cão publicado marcado para adoção, **When** a visitante lê o impacto, **Then** vê 0 livros vendidos, R$ 0,00 arrecadados, a quantidade real de cães publicados e 0 animais para adoção. Emenda 2026-11-21: o quarto número deixou de ser "castrações pagas".
5. **Given** lançamentos de transparência em mais de um mês, **When** a visitante lê "Para onde vai cada real", **Then** o valor grande e as barras são do mês mais recente, cada categoria com a parte dela nesse mês, e o botão leva à página de transparência com o nome desse mês.
6. **Given** WhatsApp cadastrado, **When** a visitante aciona "Chamar no WhatsApp", **Then** abre a conversa no número cadastrado e o nome do link avisa que sai do site. Sem número, o botão não aponta para um telefone inventado.
7. **Given** orientações de doação ainda incompletas no painel, **When** a visitante chega em "Como doar seus livros", **Then** lê que a equipe ainda vai publicar as orientações, e não os passos fictícios do cartaz.

---

### User Story 3 - Procurar um livro na estante (Priority: P1)

A visitante abre "A estante", busca, filtra e ordena sem perder o que o endereço já sabia fazer, e vê os livros em cartões de pôster. No celular os filtros cabem atrás de "Filtrar" e cada livro vira uma linha.

**Why this priority**: É a segunda tela com mockup e o único lugar em que a pessoa escolhe um livro para reservar.

**Independent Test**: Abrir `/catalogo?q=quixote`, `/catalogo?preco_min=10&preco_max=30&disponibilidade=todos` e a ficha de um livro disponível e de um reservado. A busca sem acento, a faixa de preço e a ausência do botão de reserva no livro reservado continuam valendo, agora com a aparência do cartaz.

**Acceptance Scenarios**:

1. **Given** a estante no computador, **When** a visitante chega, **Then** vê o sobretítulo "Livros disponíveis para compra", o título "A ESTANTE", a busca em pílula "Buscar por título, autor ou gênero", a contagem real de títulos do filtro atual, o painel "Filtrar", atalhos, "Ordenar: mais recentes", a grade de cartões e a paginação em círculos.
2. **Given** um endereço com busca, gênero, estado, preços, disponibilidade e página, **When** a página abre, **Then** o resultado é o mesmo de antes dessa reforma para esses parâmetros. "Disponíveis" continua sendo o padrão quando a disponibilidade não vem no endereço.
3. **Given** a estante abaixo de 768 px, **When** a visitante ainda não abriu os filtros, **Then** eles estão recolhidos sob "Filtrar", a busca ocupa a largura e os livros aparecem em linhas com capa pequena, título, autor, estado, preço e um botão redondo de reservar.
4. **Given** um livro disponível e WhatsApp cadastrado, **When** a visitante aciona Reservar no cartão ou "Reservar no WhatsApp" na ficha, **Then** a conversa leva título, autor e código, e o nome do link avisa que sai do site. Livro reservado ou vendido não oferece reserva.
5. **Given** mais títulos do que cabem numa página, **When** a visitante avança, **Then** a página seguinte conserva busca, filtros e ordenação, e o círculo da página atual se distingue dos outros.
6. **Given** um gênero "Clássicos" que não existe nos livros publicados, **When** a visitante olha os atalhos, **Then** não há um atalho que filtre esse gênero. "Todos", "Novidades" e "Até R$ 20" existem.

---

### User Story 4 - Percorrer o restante do site público (Priority: P2)

Quem abre a ficha do livro, a lista e a ficha do cão, como doar livros, doar via PIX, contato, transparência, privacidade ou uma página inexistente encontra a mesma língua visual: sobretítulo com pata, título em caixa-alta, cartões com borda marinho, botões em pílula e campos que não parecem o controle cru do navegador.

**Why this priority**: Essas páginas não têm mockup próprio, mas o avaliador visual as compara com as regras da referência. A função de cada uma já existe e não pode mudar.

**Independent Test**: Abrir cada endereço público, inclusive um caminho inexistente, em 390 px e em 1440 px. Há um único título principal, nenhum controle com cara de navegador, o PIX continua gerando o mesmo código e o contato sem dado continua dizendo "Ainda não informado" quatro vezes quando só o WhatsApp está preenchido.

**Acceptance Scenarios**:

1. **Given** a ficha de um livro sem foto, **When** a visitante a abre, **Then** vê a capa colorida com título e autor, gênero, estado, preço e, se puder reservar, "Reservar no WhatsApp", mais um resumo de como comprar.
2. **Given** a lista de cães, **When** a visitante a abre, **Then** a faixa escura ocupa a área principal, com os cães publicados em cartões. A ficha de um cão mostra a foto ou o espaço "foto do cão", a história, o que a renda custeou e os caminhos "Ajude com PIX" e "Doe livros".
3. **Given** as orientações de doação publicadas numa linha cada, **When** a visitante abre como doar livros, **Then** vê um cartão por linha de passo, as listas do que aceita e do que não aceita, o ponto de coleta e o horário cadastrados, e a chamada do WhatsApp.
4. **Given** a doação por PIX já configurada, **When** a visitante copia a chave ou o código, **Then** o código copiável é o mesmo de antes, o botão passa a "Copiado!" de forma anunciada, e um cartão escuro mostra o destino do dinheiro do mês mais recente.
5. **Given** contato com só o WhatsApp preenchido, **When** a visitante abre Contato, **Then** o conteúdo principal mostra "Ainda não informado" nos quatro campos vazios, e o WhatsApp avisa que sai do site.
6. **Given** a transparência com os meses de exemplo, **When** a visitante a abre, **Then** cada mês tem total e barras por categoria, junho de 2025 continua somando o que já somava, e um mês sem lançamentos não aparece.
7. **Given** um endereço que não existe, **When** a visitante cai na página de erro, **Then** vê o cão leitor, um título de página não encontrada e os caminhos "Ver a estante" e "Voltar ao início", com resposta de página inexistente.

---

### User Story 5 - Operar o painel com a mesma marca (Priority: P2)

Quem entra no painel vê topo marinho, navegação da equipe e formulários, tabelas e botões no padrão pílula — inclusive Desativar, Reativar e Senha temporária na Equipe. Nada volta à fonte e ao cinza cru do navegador.

**Why this priority**: A página Equipe é o exemplo explícito do que hoje falha, e o avaliador percorre o admin inteiro depois do login.

**Independent Test**: Entrar com a conta de teste, abrir Equipe e acionar os mesmos botões de criar, desativar e proteger o último acesso. Os botões são pílulas da marca, e a mensagem de último acesso ativo continua aparecendo.

**Acceptance Scenarios**:

1. **Given** a tela de entrada, **When** a pessoa da equipe a abre, **Then** vê um cartão central com a marca, o título "ENTRAR", e-mail, senha e o botão "Entrar" em largura total, sem campo com borda padrão do navegador.
2. **Given** uma sessão válida no computador, **When** a pessoa percorre o painel, **Then** o topo mostra logo, "PAINEL", o e-mail dela e "Sair", e a lateral lista Livros, Cães, Transparência, Equipe, Configurações e Histórico, com o item da página em marca-texto.
3. **Given** a mesma sessão no celular, **When** a pessoa abre a navegação, **Then** os mesmos destinos aparecem num disclosure, e o conteúdo continua utilizável.
4. **Given** a página Equipe, **When** a pessoa olha as ações, **Then** Criar é botão primário, Desativar é pílula de ação destrutiva, Reativar e Senha temporária são pílulas, e a senha temporária mostrada uma vez continua legível numa caixa de sucesso.
5. **Given** qualquer formulário do painel (livros, cães, transparência, configurações, senha, exclusão), **When** a pessoa lê rótulos, campos, listas e botões, **Then** todos seguem o padrão de campo e de pílula, e a mensagem de erro usa a cor de tinta laranja com ícone. O seletor de capa ou de foto mostra «Escolher arquivo» em pílula marinho, na largura do texto e sem caixa-alta, e não o botão nativo do navegador.
6. **Given** o histórico e as listas, **When** a pessoa lê a tabela, **Then** o cabeçalho é pequeno e em caixa-alta, as linhas se separam por fio, e o miolo fica num cartão claro.

---

### User Story 6 - Ler autor, cão e capa nas medidas que faltaram (Priority: P1)

Quem olha a home ou a estante no computador lê o autor nas capas laranja, vê o cão leitor no tamanho do cartaz e, no celular, lê o título inteiro dentro da capa pequena. Quem abre um livro sem foto vê o título da capa na mesma letra de cartaz dos cartões.

**Why this priority**: São as quatro divergências maiores que reprovaram o ciclo anterior. Contraste abaixo do nível AA também é falha grave na leitura automática.

**Independent Test**: Com os dados de exemplo, abrir `/` e `/catalogo` em 1440 px e em 390 px, e abrir `/catalogo/CQ-0015` (ou outro livro sem foto) nos três tamanhos. O autor laranja não dispara falha grave de contraste, o cão mede 430 por 548 px na home larga, a capa da linha no celular mede 72 por 104 px com só o título dentro, e o título da capa na ficha está em caixa-alta na letra de cartaz.

**Acceptance Scenarios**:

1. **Given** um livro sem foto numa capa laranja ou laranja-escura, em 768 px ou mais, **When** a pessoa lê o autor pintado na capa, **Then** o nome está em creme, negrito, a 19 px, e a leitura automática de contraste não marca falha grave nem crítica nesse texto. O título da capa continua creme e grande.
2. **Given** a home em 1440 px de largura, **When** a pessoa olha o painel do hero, **Then** a ilustração do cão ocupa 430 px de largura e 548 px de altura, dentro do painel escuro de pelo menos 600 px com respiro de 24 px.
3. **Given** a home ou a estante em 390 px, **When** a pessoa olha a linha de um livro sem foto, **Then** a capa mede 72 por 104 px, cantos com raio 6 px e respiro interno de 8 px, e só o título aparece dentro dela, em caixa-alta, a 12 px, alinhado à base. Cada glifo fica dentro da caixa, inclusive em «A Moreninha (exemplo)» e «A Cartomante (exemplo)». O autor não vaza para fora da capa; o nome do autor continua na linha, ao lado da capa.
4. **Given** a ficha de um livro sem foto, em 390, 768 e 1440 px, **When** a pessoa lê o título pintado na capa, **Then** ele está em caixa-alta, na letra de cartaz, a 30 px, com entrelinha 0,95. Na capa dourada as letras são marinho.

---

### User Story 7 - Alinhar o tablet e o cartão da estante (Priority: P2)

No tablet, a marca do cabeçalho começa na mesma coluna do texto da página. Na estante larga, o cartão de livro tem a mesma largura do cartão da home.

**Why this priority**: São divergências menores. Não quebram a leitura, mas a comparação com o cartaz ainda as aponta.

**Independent Test**: Em 768 px, o recuo esquerdo da barra da marca é o mesmo do miolo (40 px). Em 1440 px, cada cartão da estante mede 282 px de largura e a página não rola na horizontal.

**Acceptance Scenarios**:

1. **Given** qualquer página pública em 768 px, **When** a pessoa compara a marca com o texto abaixo, **Then** os dois começam no mesmo recuo de 40 px. Abaixo de 768 px o recuo continua 20 px. De 1024 px em diante continua 96 px. O cabeçalho fechado continua com no máximo 140 px de altura.
2. **Given** a estante em 1440 px, **When** a pessoa mede um cartão de livro, **Then** a largura é 282 px, o filtro continua com 260 px e o vão entre cartões continua 31 px. Os quatro cartões da home também continuam com 282 px.

---

### User Story 8 - Descrever a entrada do painel (Priority: P3)

Quem compartilha ou inspeciona a página de entrada do painel encontra uma descrição e um título de compartilhamento, e a página continua de fora dos índices de busca.

**Why this priority**: A constituição pede descrição e compartilhamento em cada página. O ciclo anterior só apontou a entrada. O formulário em si já está fiel.

**Independent Test**: Abrir `/admin/login` e ler o título, a descrição e os dados de compartilhamento no cabeçalho do documento. O pedido de não indexar continua. Entrar com a conta de teste ainda leva ao painel.

**Acceptance Scenarios**:

1. **Given** a página de entrada, **When** a pessoa lê os dados do documento, **Then** há uma descrição "Acesso da equipe ao painel do Cão Quixote.", o título de compartilhamento é "Entrar — Painel Cão Quixote" e a descrição de compartilhamento repete a descrição. A página pede para não ser indexada.
2. **Given** e-mail e senha válidos da equipe, **When** a pessoa entra, **Then** chega ao painel como antes. Campos vazios e senha errada continuam com as mesmas frases.

---

### User Story 9 - Ler «Escolher arquivo» numa pílula da largura do texto (Priority: P1)

Quem vai publicar a capa de um livro ou a foto de um cão vê uma pílula marinho com o texto «Escolher arquivo», só da largura desse texto. Na página de livro novo a pílula não vira uma barra do formulário. Os rótulos dos campos continuam em caixa-alta.

**Why this priority**: O ciclo anterior tirou o botão nativo do navegador, mas a página de livro novo ainda estica a pílula nas três larguras, e nas quatro páginas o texto pintado sai em caixa-alta. As duas coisas reprovam a fidelidade.

**Independent Test**: Entrar no painel e abrir livro novo, a edição de um livro, cão novo e a edição de um cão, em 390, 768 e 1440 px. O texto visível da pílula é «Escolher arquivo». No livro novo a pílula é mais estreita que o campo de título. Dá para escolher um arquivo, e o foco pelo teclado desenha o contorno marinho na pílula. «Capa», «Nova capa», «Foto» e «Nova foto» continuam em caixa-alta.

**Acceptance Scenarios**:

1. **Given** a página de livro novo em 1440, 768 ou 390 px, **When** a pessoa olha o controle da capa, **Then** lê «Escolher arquivo» (E maiúsculo, o resto minúsculo), numa pílula marinho só da largura desse texto, mais estreita que o campo de título, sem uma faixa em branco que a separe do rótulo como se fosse outro campo largo.
2. **Given** a edição de um livro, o cão novo ou a edição de um cão, nas mesmas três larguras, **When** a pessoa olha o controle do arquivo, **Then** lê o mesmo «Escolher arquivo» numa pílula da largura do texto. Essas três páginas não passam a esticar a pílula.
3. **Given** qualquer uma das quatro páginas, **When** a pessoa escolhe um arquivo ou chega ao controle pelo teclado, **Then** o arquivo entra e o foco desenha um contorno marinho de 3 px na pílula. Não aparecem «Choose File», «No file chosen» nem «Nenhum arquivo escolhido».
4. **Given** o rótulo acima da pílula, **When** a pessoa o lê, **Then** «Capa», «Nova capa», «Foto» ou «Nova foto» continua em caixa-alta. Só a pílula perde a caixa-alta.

---

### Edge Cases

- Nenhum livro, nenhum cão ou nenhum mês de transparência: a seção existe, com uma frase no visual do pôster, sem número fictício e sem caixa vazia bege.
- Livro sem foto: capa colorida estável para aquele código (o mesmo código produz sempre a mesma cor), título e autor legíveis. As cores permitidas da capa são as oito da referência, mais o texto creme ou marinho conforme a clarificação de contraste da própria referência.
- Cão sem foto: retângulo papel, pata e o texto "foto do cão". Com foto, a imagem cobre o retângulo.
- Título muito longo na capa: o texto quebra dentro da capa e não empurra a página para o lado. Na linha do celular, o que não couber na capa de 72 por 104 px fica cortado pela própria capa, com o título alinhado à base; o autor da capa não aparece nesse miolo.
- Capa laranja na ficha do livro, não só no cartão: o autor também fica a 19 px em negrito e creme. O título da ficha sem foto usa a letra de cartaz mesmo quando a capa não é dourada.
- Livro com foto: a capa gerada não aparece e estas regras de texto não se aplicam por cima da foto.
- Entre 1200 e 1439 px de largura, o cartão da estante não passa de 282 px e a página não rola na horizontal. A medida cheia de 282 px é a da tela de 1440 px, quando a coluna é mais larga que o cartão.
- A ilustração do cão em 768 px continua ocupando 430 por 548 px. Em 390 px ela permanece dentro do painel de 380 px.
- Faixa de preço no endereço que não coincide com "Até R$ 15", "R$ 15–30" ou "Acima de R$ 30": o filtro continua valendo e nenhuma das três opções parece escolhida.
- Ordenação ausente no endereço: a lista segue do livro mais recente para o mais antigo, como hoje.
- Uma única linha em "passos", "aceitos" ou "recusados": um único cartão ou um único item, não três passos inventados.
- Menu aberto e a janela alargada até 1024 px ou mais: os links voltam à barra horizontal e o botão de menu some, sem prender o teclado.
- Instagram ou WhatsApp ausente: o ícone correspondente não aponta para um perfil ou número de exemplo do cartaz.
- Último acesso ativo da equipe: Desativar continua recusado com a mesma frase de hoje.
- Livro não publicado ou código inexistente: a ficha responde como página inexistente.
- Cão não publicado: a ficha pública responde como página inexistente.
- Cópia do PIX sem permissão do navegador: a pessoa ainda consegue selecionar o código no campo, como hoje.
- Na página de livro novo em 390 px, a pílula com a mesma largura do campo de título ainda é falha: nessa largura o campo já ocupa o formulário inteiro, e a pílula certa continua mais estreita.
- Nas outras três páginas de envio a pílula já está na largura do texto. Este ciclo não pode esticá-las nem devolver o botão nativo.
- O texto gravado na página já é «Escolher arquivo». A falha é o que se lê pintado (caixa-alta) e a largura, não uma troca da frase.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Toda página pública exibe faixa do topo, navegação e rodapé descritos na User Story 1, nas medidas e nas cores da referência `design/design-spec.md` (seções 1, 2 e 4). Páginas sem desenho próprio usam os mesmos componentes, não um visual genérico.
- **FR-002**: Os destinos públicos permanecem os de hoje: A estante `/catalogo`, Como doar `/doar-livros`, Cães ajudados `/caes`, Transparência `/transparencia`, Contato `/contato`, Quero doar livros e Como doar `/doar-livros`, Ver a estante `/catalogo`, ficha `/catalogo/<código>`, cão `/caes/<slug>`, PIX `/doar`, privacidade `/privacidade`. Nenhum endereço antigo muda. Emenda 2026-11-21 (006): entra Adoção em `/adocao`, entre Cães ajudados e Transparência. O detalhe está em `specs/006-adocao/spec.md`.
- **FR-003**: "Doe via PIX" aponta para `/doar` e está visível na faixa do topo em 1024 px ou mais, no menu aberto abaixo disso, no rodapé e na área de transparência da home.
- **FR-004**: Abaixo de 1024 px o menu é um botão dentro do cabeçalho, com `aria-controls` na navegação e `aria-expanded` verdadeiro ou falso. O rótulo acessível alterna entre "Abrir menu" e "Fechar menu". Esc fecha. Clique num link fecha. Com o menu fechado, os links da navegação não ficam visíveis.
- **FR-005**: Em 1024 px ou mais a navegação horizontal fica visível e o botão de menu não. Abaixo de 1024 px, com o menu fechado, o cabeçalho (faixa mais barra) tem no máximo 140 px de altura e uma única linha de marca mais botão. Em 390, 768 e 1440 px nenhuma página da lista de rotas da referência rola na horizontal.
- **FR-006**: O item da navegação da página atual usa marca-texto. Início não é um item. `/doar` não marca "Como doar". A ficha de um livro marca "A estante"; a ficha de um cão marca "Cães ajudados". Emenda 2026-11-21 (006): `/adocao` marca "Adoção". A ficha `/caes/<slug>` continua marcando "Cães ajudados" mesmo quando o cão está disponível para adoção.
- **FR-007**: A home segue a ordem e os textos fixos da referência (hero, impacto, estante, como doar, cães, transparência, megafone, rodapé), com o título principal único citado na User Story 2. Emenda 2026-11-21 (006): depois de cães e antes de transparência entra a seção "Disponíveis para adoção" quando houver publicado com a marca; sem nenhum, a seção não aparece. O cão leitor é a imagem já publicada, com largura e altura declaradas, carregada com prioridade só nesse hero. Em 1440 px de largura essa ilustração é desenhada a 430 por 548 px, dentro do painel de pelo menos 600 px com respiro de 24 px. Em 390 px ela cabe no painel de 380 px. As demais imagens da página esperam. O arquivo da ilustração não é substituído.
- **FR-008**: Os quatro indicadores da home são só os cálculos da clarificação, formatados em português (preço em reais). A legenda "dado de exemplo" e os números desenhados no cartaz não são conteúdo. Emenda 2026-11-21: o quarto indicador é "animais para adoção" (cães publicados com a marca ligada), não a contagem de lançamentos de castração. Os números 412, R$ 3.480, 37 e 18 do cartaz continuam só ilustração. Emenda 2026-11-21 (006): o terceiro rótulo visível é "animais ajudados", não "animais atendidos". O cálculo do terceiro continua a quantidade de publicados. O quarto não muda de cálculo.
- **FR-009**: "Na estante agora" lista até quatro livros publicados e disponíveis, do código mais alto para o mais baixo. "Cães que estamos ajudando" lista até três cães publicados, na ordem já usada na lista de cães. No celular os livros viram linhas; os cães podem deslizar um a um, com um ponto por cão, sem biblioteca de carrossel.
- **FR-010**: Passos, aceitos, recusados e entrega vêm dos quatro textos do painel. Cada linha não vazia de passos vira um cartão numerado 01, 02, 03… Aceitos e recusados viram itens das duas caixas. Entrega (ponto de coleta e horário, quando existirem) aparece no bloco de contato. Conjunto incompleto mantém o aviso "As orientações para doação de livros ainda serão publicadas pela equipe."
- **FR-011**: O cartão e a ficha do cão mostram o texto "o que a renda custeou" sob "O sebo custeou" e não exibem um valor em reais que não está no cadastro. A lista de cães continua levando à ficha.
- **FR-012**: O bloco "Para onde vai cada real" e o cartão escuro do PIX usam o mês de transparência mais recente. O total é a soma daquele mês. Cada categoria presente na referência de categorias (alimentação, a que era castração, medicamentos, cuidados básicos, outros) vira uma barra com a porcentagem inteira da sua soma sobre o total do mês. Categorias sem valor naquele mês não aparecem. Sem nenhum mês, o bloco avisa que ainda não há lançamentos, com a frase já usada na transparência quando couber. Emenda 2026-11-21 (005): o nome visível da segunda categoria é "Gastos médicos", não "Castração". O código gravado continua `castracao`. A ordem e o cálculo da porcentagem não mudam.
- **FR-013**: "Chamar no WhatsApp" e "Reservar" usam o número cadastrado. Todo link que sai do site inclui, no nome acessível, o aviso de que sai do site. O aviso pode ser só para leitor de tela quando o cartaz não tem espaço, mas o texto do elemento precisa contê-lo.
- **FR-014**: Contato, rodapé, faixa e PIX não preenchem vazio com os exemplos do cartaz (`@caoquixote.sebo`, telefone 00000, "Rua Exemplo", "outubro", "128 títulos"). A página Contato, no miolo, continua mostrando "Ainda não informado" por campo vazio.
- **FR-015**: A estante no computador segue o mockup: título "A ESTANTE", busca em pílula, painel de filtros, atalhos, ordenação, grade de três colunas, paginação em círculos de 44 px e a faixa "Como comprar". A frase de contagem usa o total do filtro, não um número fixo.
- **FR-016**: Os parâmetros `q`, `genero`, `conservacao`, `preco_min`, `preco_max`, `disponibilidade` e `pagina` significam o que significam hoje, inclusive o padrão "disponíveis" e 24 livros por página. O painel mostra gênero (Todos mais os gêneros publicados), estado (Qualquer, Ótimo, Bom, Regular, Gasto), preço nas três faixas do cartaz e disponibilidade (Disponíveis, Reservados, Vendidos, Todos). A disponibilidade entra no mesmo visual de filtro mesmo sem estar desenhada no mockup, porque já é parte da estante.
- **FR-017**: As três faixas de preço ajustam `preco_min` e `preco_max` (até 15; de 15 a 30; acima de 30) e preservam o restante do endereço. Um intervalo que não seja uma dessas faixas continua filtrando.
- **FR-018**: Os atalhos "Todos" (limpa a estante), "Novidades" (mais recentes, só disponíveis) e "Até R$ 20" (`preco_max=20`) existem. "Clássicos" só existe se houver livro publicado com esse gênero. O atalho ativo é o que corresponde ao endereço atual.
- **FR-019**: A ordenação ganha o parâmetro opcional `ordem`, com padrão `recentes` (código decrescente, igual a hoje). Também existem menor preço, maior preço e título de A a Z. O controle não pode parecer uma lista nativa sem estilo.
- **FR-020**: O cartão de livro mostra capa ou foto, etiqueta de estado (Ótimo, Bom, Regular ou Gasto, com o visual da referência; Regular e Gasto usam o par creme e boina), título, autor, fio, preço e Reservar quando a reserva for possível. A paginação conserva todos os parâmetros, inclusive `ordem`.
- **FR-021**: Abaixo de 768 px os filtros nascem recolhidos num disclosure "Filtrar" que funciona sem script. Em 1024 px ou mais o painel fica aberto. A estante entre 768 e 1023 px usa duas colunas de cartões e o menu móvel.
- **FR-022**: Reservar não altera status, estoque nem preço. A mensagem da conversa continua levando título, autor e código. Livro que não está disponível não mostra reserva.
- **FR-023**: Capa sem foto usa uma das oito cores da referência, escolhida só pelo código do livro, de forma estável. Sobre a capa dourada o texto é marinho. Sobre as outras, o título é creme. O autor é pêssego nas capas escuras. Nas capas laranja (`#D35013`) e laranja-escura (`#B8460F`) o autor continua creme, no tamanho e no peso da FR-036. As oito cores de fundo não mudam. Foto real, quando existe, cobre a capa com a imagem inteira recortada, e o texto alternativo continua "Capa do livro {título}".
- **FR-024**: Foto de cão ausente usa o placeholder papel com pata e "foto do cão". Foto presente usa o texto alternativo "Foto de {nome}".
- **FR-025**: A ficha do livro, a lista e a ficha do cão, como doar, PIX, contato, transparência, privacidade e a página inexistente seguem a seção 3 da referência (páginas sem mockup). Privacidade conserva o texto atual. A página inexistente conserva o status de não encontrado.
- **FR-026**: O PIX conserva o código, o QR em endereço próprio (não embutido na página como dado enorme), a cópia anunciada e a regra de não incluir valor no payload. O botão visível é "Copiar código PIX" e, depois de copiar, "Copiado!".
- **FR-027**: O painel inteiro (entrada, início, livros e ficha e exclusão, cães e ficha e exclusão, transparência, equipe, configurações, histórico e troca de senha) usa a marca da User Story 5. O logo do topo leva ao início do painel. "Sair" continua encerrando a sessão. Há um único título principal por página; "PAINEL" não é esse título.
- **FR-028**: Todo botão do painel e do site público é pílula (primário laranja, marinho ou fantasma). Ação destrutiva é fantasma com borda e texto na cor de tinta laranja. Não resta botão, campo, lista ou caixa de marcação com a aparência padrão do navegador. O seletor de arquivo da capa do livro e da foto do cão (novo e edição) mostra a pílula «Escolher arquivo», Nunito extra-negrito a 16 px, fundo marinho e texto branco, na largura do texto e sem caixa-alta, como na FR-044 e na FR-045, e não o botão nativo do navegador.
- **FR-029**: Sucesso no painel é caixa escura com texto pêssego. Erro é texto e borda na cor de tinta laranja, com ícone. As frases de erro já existentes (senha inválida, último acesso ativo, CSRF recusado) não mudam de sentido.
- **FR-030**: As únicas cores de texto, fundo e borda visíveis são as da referência, mais as oito cores de capa. As únicas famílias de letra são Lilita One, Alegreya e Nunito, com o peso extra-negrito da Nunito e o itálico da Alegreya disponíveis. Vale o desvio aceito da referência: rótulo branco sobre laranja em 19 px, ou laranja escuro com rótulo em 16 px; texto laranja pequeno na cor de tinta; marca-texto com laranja escuro.
- **FR-031**: O site continua em português do Brasil, com um título principal por página, caminho para pular ao conteúdo, foco visível, rótulos nos campos e contraste no nível AA, respeitando os desvios aceitos da referência. Alvos de toque no celular têm pelo menos 44 px.
- **FR-032**: As páginas iniciais, a estante e o contato continuam dentro da meta de qualidade já exigida (desempenho, acessibilidade, boas práticas e SEO). Imagens têm tamanho declarado. Não se acrescenta script além do menu e da cópia do PIX, e o menu ainda deixa os destinos alcançáveis se o script não rodar (lista visível nesse caso).
- **FR-033**: Busca, filtros, reserva, PIX, cães, transparência, login, equipe, último administrador e página inexistente continuam cobertos por testes automatizados. Teste que citava o rótulo antigo ("Catálogo", "Reservar pelo WhatsApp", lista nativa de gênero, títulos "Passos/Aceitos/Recusados/Entrega") passa a citar o rótulo novo e segue verificando o mesmo comportamento, incluindo a soma de junho de 2025 e os quatro "Ainda não informado" no miolo do contato.
- **FR-034**: Um teste automático de fidelidade, nas larguras 390, 768 e 1440, percorre as rotas principais e confirma: sem rolagem horizontal; cor de texto, fundo e borda só da paleta; família só das três fontes; menu móvel abre, fecha e responde ao Esc com `aria-expanded`; navegação do computador visível em 1024 px ou mais.
- **FR-035**: Nada desta feature altera o modelo de autenticação, o esquema das tabelas, segredos, deploy ou a pipeline de publicação. Dados continuam de exemplo. Reserva continua sem pagamento. Não se cria coluna para os indicadores da home.
- **FR-036**: Nas capas laranja (`#D35013`) e laranja-escura (`#B8460F`), o autor pintado na capa é creme, negrito, a 19 px, no cartão (de 768 px em diante) e na ficha do livro. O título dessas capas permanece creme e no tamanho grande já usado (30 px). Nas demais capas o autor permanece a 15 px, peso regular. Nenhuma cor nova entra na paleta.
- **FR-037**: Abaixo de 768 px, a capa da linha de livro na home e na estante mede 72 por 104 px, com raio de 6 px e respiro interno de 8 px. Dentro dela só o título, em caixa-alta, a 12 px, na letra de cartaz, alinhado à base. Palavra mais larga que a área útil (56 px) quebra no meio, e cada glifo do título fica dentro dos 72 por 104 px. O autor não é desenhado nesse miolo e não ultrapassa a caixa. Ao lado da capa continuam o título do livro, o autor, o estado, o preço e o botão de reservar. O contraste desse título a 12 px, peso 400, em creme sobre `#5E7A5A` (3,97:1), `#D35013` (3,56:1) e `#B8460F` (4,47:1) é o desvio aceito 6. A leitura automática pode marcar falha grave só nesse texto e só abaixo de 768 px. A caixa, os 12 px e o creme não mudam para fugir dessa falha. As outras capas não entram no desvio.
- **FR-038**: Na ficha de um livro sem foto, o título pintado na capa usa a letra de cartaz, caixa-alta, 30 px e entrelinha 0,95, em 390, 768 e 1440 px. Na capa dourada esse texto é marinho. O autor da ficha, fora das duas capas laranja, continua a 15 px.
- **FR-039**: De 768 a 1023 px, a barra da marca e do menu tem o mesmo recuo lateral do miolo (40 px). Abaixo de 768 px esse recuo continua 20 px. De 1024 px em diante continua 96 px. Na estante, de 1200 px em diante, cada cartão de livro tem no máximo 282 px de largura e, em 1440 px, mede 282 px. O filtro permanece com 260 px e o vão entre cartões permanece 31 px. Os cartões da home não mudam de largura. Nenhuma dessas páginas rola na horizontal.
- **FR-040**: A página de entrada do painel tem a descrição "Acesso da equipe ao painel do Cão Quixote." e dados de compartilhamento com o título "Entrar — Painel Cão Quixote" e a mesma descrição. Ela continua pedindo para não ser indexada. O formulário, as frases de erro e o destino depois de entrar não mudam. As outras páginas do painel não entram neste ciclo.
- **FR-041**: De 768 a 1199 px, o grito do megafone (o marca-texto "nos chama e traz pra gente!") é Lilita One, peso 400, 24 px, cor `--laranja-escuro` sobre `--pessego`. Abaixo de 768 px continua 22 px, que é o desvio aceito 2. De 1200 px em diante continua 40 px. A cor não muda.
- **FR-042**: O cabeçalho da estante (kicker, título "A ESTANTE", busca e contagem) usa o mesmo recuo lateral do miolo: 20 px abaixo de 768 px, 40 px de 768 a 1199 px e 96 px de 1200 px em diante. O respiro vertical desse cabeçalho é 48 px no topo e 32 px na base. O corpo da estante (filtro e grade) conserva o recuo que já tem. A busca não encosta na borda da viewport.
- **FR-043**: O número dentro do círculo de paginação da estante é Nunito extra-negrito a 16 px. O círculo continua com 44 px de lado.
- **FR-044**: Nas quatro páginas de envio de arquivo (livro novo, edição de livro, cão novo e edição de cão), em 390, 768 e 1440 px, o texto visível da pílula é «Escolher arquivo», com só o E maiúsculo. Não se lê «ESCOLHER ARQUIVO». Os rótulos de campo dessas páginas, inclusive «Capa», «Nova capa», «Foto» e «Nova foto», continuam em caixa-alta.
- **FR-045**: Na página de livro novo, em 390, 768 e 1440 px, a pílula de arquivo tem só a largura do texto e essa largura é menor que a do campo de título. Ela não forma uma barra da largura do formulário nem fica com uma faixa em branco acima, diferente das outras três páginas. Nessas três a pílula permanece na largura do texto. O arquivo ainda pode ser escolhido. O foco pelo teclado desenha na pílula um contorno marinho de 3 px. Não aparecem «Choose File», «No file chosen» nem «Nenhum arquivo escolhido».

### Key Entities *(include if feature involves data)*

- **Indicador de impacto**: número mostrado na home, não gravado. Livros vendidos, arrecadados, animais atendidos e animais para adoção. Emenda 2026-11-21: "castrações pagas" saiu. A categoria de gasto permanece; o nome público passa a "Gastos médicos" (emenda 005).
- **Capa gerada**: apresentação visual de um livro sem foto. Cor estável a partir do código; título e autor por cima. Some quando há foto.
- **Placeholder do cão**: apresentação visual quando não há foto. Some quando há foto.
- **Mês de transparência**: agrupamento já existente de lançamentos por ano e mês. A home e o PIX mostram só o mais recente; a página de transparência mostra todos.
- **Orientação de doação**: os quatro textos já editáveis no painel (passos, aceitos, recusados, entrega). A exibição nova só muda a forma, não o armazenamento.
- **Atalho da estante** e **ordenação**: preferências de leitura do catálogo. A ordenação pode ir no endereço; não é uma coluna nova.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Uma pessoa que compara a home em tela larga com o cartaz desktop e em tela de 390 px com o cartaz mobile encontra as mesmas seções, na mesma ordem, com o mesmo papel tipográfico (título gigante, sobretítulo, marca-texto, pílulas).
- **SC-002**: Uma pessoa que compara a estante em tela larga com o cartaz do catálogo encontra título enorme, busca em pílula, filtros em painel, grade de cartões e paginação em círculos, e ainda consegue achar "Quixote" sem acento e um livro pela faixa de preço que já funcionava.
- **SC-003**: Em 390, 768 e 1440 px, cada página pública e cada página do painel listada na referência abre sem rolagem horizontal.
- **SC-004**: Uma pessoa só com teclado abre e fecha o menu no celular, alcança "Quero doar livros", fecha com Esc e percorre o disclosure de filtros da estante.
- **SC-005**: Com os dados de exemplo da home (não os da suíte automática), os quatro indicadores não são 412, R$ 3.480, 37 e 18, e coincidem com uma contagem manual dos livros vendidos, da soma desses preços, dos cães publicados e dos cães publicados marcados para adoção. Emenda 2026-11-21: o quarto número do exemplo longo é 1 (Mel), não a quantidade de lançamentos de castração.
- **SC-006**: Os fluxos que já estavam prontos (buscar, filtrar preço, reservar o disponível, não reservar o reservado, copiar o PIX, login, criar e desativar pessoa da equipe, impedir desativar o último acesso, abrir o cão publicado) completam sem mudança de regra.
- **SC-007**: Nas páginas principais, texto, fundo e borda visíveis usam somente a paleta aprovada, e o texto usa somente Lilita One, Alegreya ou Nunito. Nenhum botão da Equipe aparece em fonte genérica sem pílula.
- **SC-008**: A leitura automática de acessibilidade das rotas já avaliadas não aponta falha grave ou crítica, salvo o desvio aceito 2 (grito do megafone abaixo de 768 px) e o desvio aceito 6 (título de 12 px nas capas `#5E7A5A`, `#D35013` e `#B8460F`, só abaixo de 768 px). A medição de qualidade das três páginas já medidas permanece em pelo menos 90 em cada categoria.
- **SC-009**: A visitante entende a causa no primeiro olhar da home: alimentação, castração, medicação e cuidados básicos aparecem no marca-texto, e o caminho até a estante, a doação de livros, o PIX, os cães, a transparência e o contato está visível no computador sem abrir menu.
- **SC-010**: Na home e na estante, em 768 e 1440 px, a leitura automática de contraste não marca falha grave nem crítica no autor das capas laranja e laranja-escura. Em 768 px o grito do megafone também não marca essa falha. O grito no celular (abaixo de 768 px) continua o desvio aceito 2 e não reprova.
- **SC-011**: Em 1440 px, a ilustração do cão na home mede 430 por 548 px. Em 390 px ela permanece dentro do painel.
- **SC-012**: Em 390 px, a capa da linha de livro mede 72 por 104 px, mostra só o título em caixa-alta a 12 px, com cada glifo dentro da caixa (inclusive «A Moreninha (exemplo)» e «A Cartomante (exemplo)»), e não deixa o autor sair da caixa.
- **SC-013**: Na ficha sem foto, o título da capa está em caixa-alta na letra de cartaz, a 30 px, nas três larguras. Na capa dourada o texto é marinho.
- **SC-014**: Em 768 px a marca e o miolo compartilham o recuo de 40 px. Em 1440 px cada cartão da estante mede 282 px. A entrada do painel tem descrição e título de compartilhamento e continua fora do índice.
- **SC-015**: Nas três larguras, o cabeçalho da estante tem o mesmo recuo lateral do corpo (20, 40 e 96 px) e respiro vertical de 48 px no topo e 32 px na base. O número do círculo atual da paginação está a 16 px. O título de 12 px do desvio 6 pode falhar contraste e isso não reprova.
- **SC-016**: Nas quatro páginas de envio de arquivo, em 390, 768 e 1440 px, a pessoa lê «Escolher arquivo» e não a forma em caixa-alta. Na página de livro novo, em cada uma dessas larguras, a pílula é mais estreita que o campo de título. O texto nativo do navegador para escolher arquivo não aparece. Os rótulos de campo continuam em caixa-alta. O grito, o recuo da estante, a paginação, o título inteiro na capa da linha e a troca do botão nativo pela pílula permanecem como já aceitos.

## Assumptions

- A referência visual é a pasta `design/` desta branch (spec escrita, imagens, script do Figma e lista de rotas). Onde o script e a spec escrita divergem em cor de texto pequeno, valem os desvios aceitos da spec escrita (tinta laranja e marca-texto em laranja escuro).
- A base de código e de dados é a da entrega anterior, já funcional. Esta feature não republica conteúdo real nem troca a pilha.
- A branch parte do estado atual dessa entrega, não de uma linha principal que ainda não a contém.
- O chip "exemplo" desenhado nos cartões do Figma é anotação do mockup, não um campo. Não será renderizado.
- O mês "outubro" e o total "R$ 3.480" do cartaz são anotação. O mês e o total mostrados são os do lançamento mais recente.
- A home mostra quatro livros em qualquer largura; o frame mobile do Figma corta em três por altura de prancheta. Quatro linhas no celular são o comportamento esperado.
- A lista de cães no celular é uma faixa com rolagem lateral nativa, um cartão visível por vez e um ponto por cão. Os pontos podem ser âncoras. Não há biblioteca de carrossel.
- Há um parâmetro novo e opcional, `ordem`. Ausente, o resultado é idêntico ao de hoje.
- O grupo "Disponibilidade" entra no painel de filtros para não apagar uma capacidade atual que o mockup não desenhou.
- O rodapé inclui o link Privacidade na linha de copyright, além do que o cartaz desenha, porque a página de privacidade precisa continuar descoberta.
- Ícones são os desenhos já descritos no script da referência (pata, livro, coração, lupa, conversa, funil, megafone e os de contato e de categoria), embutidos na página, sem pacote novo de ícones.
- O disclosure de filtros usa o elemento nativo de detalhes, para funcionar sem script. O menu precisa de um script mínimo porque a referência exige um botão com estado expandido; sem script, a navegação permanece visível.
- "Sair", criar pessoa, desativar, reativar e senha temporária conservam o método e os nomes de campo atuais, mudando só a apresentação.
- A conta, a senha e os livros da suíte automática não são alterados. O seed de exemplo pode ganhar quebras de linha nas orientações de doação para a home de desenvolvimento mostrar três passos; a suíte automática continua com os textos curtos de hoje e a interface mostra uma linha cada.
- Não se adiciona dependência nova. Os arquivos de fonte extra-negrito e itálico já estão no pacote de fontes instalado. O negrito da Alegreya (peso 700) já está carregado e é o peso do autor nas duas capas laranja.
- A CQ-004 não reabre o que o ciclo anterior mediu como fiel (menu, PIX, megafone, indicadores, proporção da ficha, botões, H1, placeholder do cão, links sem sublinhado). O grito do megafone a 22 px no celular continua o desvio aceito número 2.
- Onde o script do Figma desenha o autor a 15 px em creme sobre laranja, vale o desvio escrito na referência (autor a 19 px em negrito). Não se redesenha o PNG.
- Entre 1200 e 1439 px o cartão da estante pode ficar mais estreito que 282 px se a coluna for mais estreita. Não pode passar de 282 px nem causar rolagem horizontal.
- A descrição da entrada do painel é a frase fixa da FR-040, não um texto vindo do banco.
- No ciclo 2 da CQ-004, o grito do megafone entre 768 e 1199 px passa a 24 px. Abaixo de 768 px os 22 px continuam o desvio aceito 2. Não se troca a cor `#B8460F` sobre `#F8CE99`.
- O título de 12 px da linha mobile não muda de tamanho nem de cor. A falha de contraste nas capas `#5E7A5A`, `#D35013` e `#B8460F` é o desvio aceito 6. Não se cria hex novo e não se aumenta a letra para caber no limiar de texto grande.
- O cabeçalho da estante alinha o recuo lateral ao miolo. O corpo da estante, a faixa do topo e a barra da marca não são redesenhados por causa disso.
- O botão "Reservar" que, com a letra da página em 200%, ultrapassa a viewport por causa de `overflow-x` no `html` e no `body` fica de fora deste ciclo. Não se tira esse `overflow` para não reabrir a rolagem horizontal já medida como ausente em 390, 768 e 1440 px.
- A CQ-006 não redesenha o pôster. Só corrige a pílula de arquivo: texto visível «Escolher arquivo» nas quatro páginas de envio, e largura do texto na página de livro novo. Grito do megafone, recuo da estante, paginação a 16 px, desvio aceito 6, título inteiro na capa de 72 por 104 px e a ausência do botão nativo continuam como o ciclo anterior deixou.
- Os rótulos de campo seguem a referência (caixa-alta). Os botões da referência não levam caixa-alta. A pílula de arquivo é botão, não rótulo de campo.
- O identificador do livro no seed de exemplo muda a cada carga. A edição conferida à mão é o primeiro «Editar» da lista de livros. O cão de exemplo estável é `ex-c1`. A suíte automática usa os identificadores fixos `e2e-l1` e `c1`.
- Autenticação, entrada, middleware, fluxos de publicação e a configuração da Cloudflare ficam de fora. Isso não é desta correção.
