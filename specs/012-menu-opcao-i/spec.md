# Feature Specification: Cabeçalho Opção I

**Feature Branch**: `012-menu-opcao-i`

**Created**: 2026-12-08

**Status**: Draft

**Input**: User description: "CQ-017 — Trocar o cabeçalho público pelo mockup Opção I (faixa que encolhe ao rolar). Base: branch 011-ajustes-ui-admin no commit fe2bb09. Sem push, sem PR, sem merge."

## Clarifications

### Session 2026-12-08

Respostas decididas pelo analista neste ciclo (não havia pessoa disponível para escolher). Cada uma já está nos requisitos. O que o Felipe deve rever está marcado.

- Q: O recuo lateral do mockup (64 px em 1440, 32 px em 1024) vale também para o miolo das páginas? → A: Não. Só o cabeçalho usa esses recuos. O miolo das páginas continua com o recuo já publicado (96 px a partir de 1200 px, 40 px entre 768 e 1199, 20 px abaixo disso). O logo e os botões do cabeçalho não ficam alinhados à coluna do conteúdo. Desvio para o Felipe rever (FR-008).
- Q: Entre 1024 e 1439 px, qual jogo de medidas vale? → A: O de 1024 px. O de 1440 px vale só a partir de 1440 px (FR-005, FR-006, FR-009, FR-010).
- Q: O laranja `#D35013` do mockup pode ser a cor das letras de «A estante» e de «Sebo solidário»? → A: Não. Sobre o creme `#F9E9C8` ele mede 3,56:1, abaixo de 4,5:1 no texto de 10–18 px. As letras de «A estante» e o subtítulo «Sebo solidário» usam `#A13C0D` (5,53:1), o token já usado nos textos laranja pequenos. O sublinhado de 3 px e o ícone de livro continuam `#D35013` (objeto gráfico, acima de 3:1). Desvio para o Felipe rever (FR-003, FR-005, FR-019).
- Q: O rótulo branco a 14 px sobre o botão laranja passa? → A: Não (4,26:1). Os botões laranja do cabeçalho no desktop («Quero doar livros» e «Doar») mantêm o preenchimento `#D35013` e sobem o rótulo para 19 px em negrito, que é texto grande e já é o desvio aceito do design. A altura continua 36 px. O botão de contorno «Doe via PIX» permanece a 14 px porque pêssego sobre marinho mede 9,88:1 (FR-007, FR-019).
- Q: Sem JavaScript, o menu encolhido e o dropdown existem? → A: Não. Sem JavaScript o cabeçalho fica no estado de topo, pode grudar, e os dois jeitos de doar são links visíveis. O encolhimento e o botão «Doar» só aparecem com JavaScript (FR-015).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Achar as páginas pelo menu novo (Priority: P1)

Quem visita o site vê, no menu, cinco destinos nesta ordem: A estante, Cães ajudados, Adoção, Transparência e Contato. «Como doar» saiu do menu. «A estante» aparece sempre em laranja, com ícone de livro e sublinhado, mesmo quando a pessoa está em outra página. A página em que a pessoa está continua anunciada para leitor de tela e, se não for A estante, ganha um realce discreto que não compete com esse laranja.

**Why this priority**: Sem a lista certa o restante do cabeçalho não entrega o pedido. A página de doar livros continua no ar; ela só deixa de ter um item próprio no menu.

**Independent Test**: Em 1440, 1024 e 390 px, ler os links do cabeçalho e conferir ordem, ausência de «Como doar» e o destaque de «A estante». Abrir `/doar-livros` e receber a página (não um erro).

**Acceptance Scenarios**:

1. **Given** qualquer página pública em 1440, 1024 ou 390 px, **When** a pessoa lê o menu (no celular, depois de abrir o hambúrguer), **Then** os links visíveis de destino são, nesta ordem, A estante (`/catalogo`), Cães ajudados (`/caes`), Adoção (`/adocao`), Transparência (`/transparencia`) e Contato (`/contato`), e nenhum deles se chama «Como doar».
2. **Given** a home, **When** a pessoa olha «A estante», **Then** o texto é laranja escuro (`#A13C0D`), peso 800, com ícone de livro à esquerda e sublinhado laranja (`#D35013`) de 3 px, e os outros quatro links são marinho e peso 700.
3. **Given** a página `/caes`, **When** a pessoa olha o menu, **Then** «Cães ajudados» está marcado como página atual para leitor de tela e tem um realce discreto (fundo pêssego, texto marinho, peso 800), e «A estante» continua com o destaque laranja, sem fundo pêssego.
4. **Given** a página `/catalogo`, **When** a pessoa olha o menu, **Then** «A estante» é a página atual e continua só com o destaque laranja, sem fundo pêssego por cima.
5. **Given** o endereço `/doar-livros`, **When** a pessoa abre, **Then** a página responde com sucesso e o caminho até ela no cabeçalho é «Quero doar livros» (e, no estado encolhido, o item «Doar livros» do dropdown).

---

### User Story 2 - Ver o cabeçalho de topo como no mockup (Priority: P1)

No computador, sem rolar, o cabeçalho tem duas faixas: uma marinho em cima, com a frase do sebo, o Instagram (só o ícone), «Doe via PIX» e «Quero doar livros»; e uma creme embaixo, com a marca à esquerda, os cinco links no centro e a direita vazia, fechada por um fio marinho. A altura total é a do mockup.

**Why this priority**: É o estado que a pessoa vê ao chegar. O mockup é o alvo visual desta tarefa.

**Independent Test**: Com a página no topo, medir a altura do cabeçalho em 1440 e em 1024 px e conferir os dois botões e o ícone do Instagram na faixa marinho.

**Acceptance Scenarios**:

1. **Given** a home no topo em 1440 px de largura, **When** a pessoa mede o cabeçalho, **Then** a altura total é 146 px (tolerância 2 px): faixa 52, menu creme 92, fio 2. O recuo lateral da faixa e do menu é 64 px. A imagem da marca tem 56 px.
2. **Given** a home no topo entre 1024 e 1439 px, **When** a pessoa mede o cabeçalho, **Then** a altura total é 130 px (tolerância 2 px): faixa 52, menu creme 76, fio 2. O recuo lateral é 32 px. A imagem da marca tem 48 px.
3. **Given** Instagram cadastrado e largura de 1024 px ou mais, no topo, **When** a pessoa olha a faixa marinho, **Then** à esquerda está a frase «Todo livro vendido vira cuidado para um animal comunitário.» e à direita, nesta ordem, o ícone do Instagram (sem o texto do arroba), o botão «Doe via PIX» (contorno pêssego, fundo transparente, texto pêssego, 36 px de altura, destino `/doar`) e o botão «Quero doar livros» (fundo laranja, texto branco, 36 px, destino `/doar-livros`).
4. **Given** a mesma faixa, **When** um leitor de tela chega no Instagram, **Then** o nome acessível diz que é o Instagram, inclui o arroba quando ele existir na configuração, e avisa que abre em nova aba. O link abre em nova aba sem entregar a página de origem.
5. **Given** largura de 1024 px ou mais, no topo, **When** a pessoa olha o menu creme, **Then** a marca fica à esquerda (imagem, «Cão Quixote» e «Sebo solidário»), os cinco links ficam no centro da linha, a coluna da direita está vazia, e um fio marinho de 2 px fecha o cabeçalho de ponta a ponta.
6. **Given** Instagram não cadastrado, **When** a pessoa olha a faixa, **Then** o ícone não aparece e os dois botões continuam na ordem.

---

### User Story 3 - Rolar e doar por um botão só (Priority: P1)

Depois de rolar no computador, a faixa marinho some e o cabeçalho vira uma barra fina grudada no topo, com a marca menor, os mesmos cinco links e um único botão «Doar». Esse botão abre um painel com «Doar via PIX» e «Doar livros». A página não pula quando a barra encolhe. Quem pediu menos movimento vê a troca na hora, sem animação. Sem JavaScript, a pessoa continua no cabeçalho de topo, com os dois destinos de doação à vista.

**Why this priority**: É o comportamento que dá nome à opção. Sem ele o mockup de topo seria só um rearranjo.

**Independent Test**: Rolar além de 80 px em 1440 e em 1024, medir a barra fina e o grude no topo, abrir e fechar o dropdown pelo teclado, e repetir com menos movimento e com JavaScript desligado.

**Acceptance Scenarios**:

1. **Given** largura de 1440 px e a página rolada além de 80 px, **When** a pessoa mede a barra visível, **Then** ela tem cerca de 56 px (tolerância 3 px), está grudada com o topo entre 0 e 1 px, a faixa marinho não está visível, a marca mostra a imagem a 40 px e «Cão Quixote» a 20 px sem «Sebo solidário», os cinco links continuam, e há um único botão «Doar» à direita.
2. **Given** largura de 1024 a 1439 px nas mesmas condições, **When** a pessoa mede a barra, **Then** ela tem cerca de 52 px (tolerância 3 px), também grudada entre 0 e 1 px, e a marca mostra só a imagem a 36 px, com o nome «Cão Quixote» ainda disponível para leitor de tela.
3. **Given** a barra encolhida, **When** a pessoa aciona «Doar», **Then** o botão anuncia expandido, abre um painel creme de cerca de 310 px alinhado à direita do botão, com borda marinho de 2 px, cantos de 16 px e os dois itens: «Doar via PIX» com a linha «Qualquer valor ajuda» (destino `/doar`) e «Doar livros» com a linha «Livros parados viram cuidado» (destino `/doar-livros`).
4. **Given** o painel aberto, **When** a pessoa pressiona Esc, **Then** o painel fecha e o foco volta ao botão «Doar». Clique fora fecha. Tab que sai do painel fecha. Enter e Espaço no botão abrem e fecham. Clicar num item navega e fecha.
5. **Given** o topo da página, **When** a rolagem cruza o ponto de encolher (cerca de 80 px) e, depois, volta para menos de 24 px, **Then** a posição do primeiro conteúdo abaixo do cabeçalho no documento não muda mais que 1 px, e o retângulo desse conteúdo na tela não salta além do quanto a página rolou.
6. **Given** a rolagem parada entre 24 e 80 px, **When** a pessoa só chega ali descendo, **Then** a barra continua encolhida; **When** ela só chega ali subindo a partir do topo, **Then** o cabeçalho continua expandido. A barra não fica piscando na fronteira, e encolher não dispara outra rolagem.
7. **Given** a preferência de menos movimento, **When** o cabeçalho troca de estado, **Then** a troca é instantânea (duração de transição 0 nos elementos do cabeçalho).
8. **Given** JavaScript desligado e largura de 1024 px ou mais, **When** a pessoa usa o cabeçalho, **Then** ele permanece no estado de topo, «Doe via PIX» e «Quero doar livros» são links visíveis, e nenhum destino depende do botão «Doar».

---

### User Story 4 - Usar o menu no celular (Priority: P2)

No celular o cabeçalho não gruda e o hambúrguer continua abrindo e fechando o painel. O painel traz a lista nova, sem «Como doar», com «A estante» em destaque, e as duas ações de doar. Nada estoura a largura de 390 px.

**Why this priority**: O mockup não desenha o celular; o pedido é não quebrar o que já funciona, só trocar o conteúdo.

**Independent Test**: Em 390 px, abrir e fechar o hambúrguer com clique e com Esc, ler os links e confirmar que a página não ganha rolagem horizontal.

**Acceptance Scenarios**:

1. **Given** largura abaixo de 1024 px, **When** a página carrega, **Then** o cabeçalho tem uma linha só mais a faixa curta, altura de no máximo 140 px com o menu fechado, o botão hambúrguer está visível com o estado fechado anunciado, e os links do menu não estão visíveis.
2. **Given** o menu fechado em 390 px, **When** a pessoa aciona o hambúrguer, **Then** o painel abre, o botão anuncia aberto, e aparecem os cinco links na ordem da história 1, «Doe via PIX» e «Quero doar livros». Esc fecha e devolve o foco ao botão. Clicar de novo no botão também fecha.
3. **Given** 390 px, **When** a pessoa rola a página, **Then** o cabeçalho sobe junto com o conteúdo (não fica grudado no topo) e a página não ganha barra horizontal.
4. **Given** largura abaixo de 1024 px, **When** a pessoa olha a faixa marinho, **Then** ela mostra o texto curto «Todo livro vendido vira cuidado animal.», centralizado, sem os botões de doar e sem o Instagram (eles ficam no painel do menu, no caso dos botões). O Instagram continua no rodapé quando estiver cadastrado.

---

### Edge Cases

- Rolagem restaurada já além de 80 px ao abrir a página: a barra nasce encolhida, sem empurrar o conteúdo.
- Voltar do encolhido para o expandido fecha o dropdown, se estiver aberto, para o painel não ficar flutuando.
- Trocar a largura de desktop para celular no meio da rolagem: o modo celular prevalece (hambúrguer, cabeçalho não fixo, dropdown fechado).
- «A estante» é a página atual e também o item sempre destacado: um só tratamento visual (o laranja), com `aria-current="page"`.
- O painel «Doar» perto da borda direita não cria rolagem horizontal.
- O botão fantasma «Como doar» do hero da home, o título «Como doar seus livros» e a página `/doar-livros` não são o item de menu removido e continuam.
- O painel interno (`/admin`) usa outro cabeçalho. Esta tarefa não muda Sair, salvar, listas nem formulários.
- Foco no skip e âncoras, com a barra encolhida, não ficam escondidos atrás dela.
- Contraste: pêssego sobre creme não serve para texto (1,23:1). Por isso o contorno pêssego de «Doe via PIX» só existe na faixa marinho, nunca no painel creme do celular.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O menu público, no desktop e no celular, não contém o item «Como doar». A página `/doar-livros` continua respondendo com sucesso.
- **FR-002**: Os destinos do menu, nesta ordem, são A estante (`/catalogo`), Cães ajudados (`/caes`), Adoção (`/adocao`), Transparência (`/transparencia`) e Contato (`/contato`).
- **FR-003**: «A estante» está sempre em destaque: ícone de livro à esquerda do texto, letras em `#A13C0D`, peso 800, sublinhado de 3 px em `#D35013`. Os outros quatro links são marinho (`#0F2A48`), peso 700, sem esse sublinhado.
- **FR-004**: O link da página atual leva `aria-current="page"`. Se a página atual não for A estante, esse link ganha o realce discreto já usado hoje (fundo pêssego, texto marinho, peso 800). «A estante» não recebe fundo pêssego, nem quando é a página atual.
- **FR-005**: No topo, a partir de 1440 px, o cabeçalho mede 146 px (tolerância 2): faixa marinho 52, menu creme 92, fio marinho 2. Recuo lateral 64 px. Imagem da marca 56 px, nome 26 px, «Sebo solidário» 11 px em `#A13C0D` (o mockup pinta esse subtítulo em `#D35013`; 11 px não passa AA).
- **FR-006**: No topo, de 1024 a 1439 px, o cabeçalho mede 130 px (tolerância 2): faixa 52, menu 76, fio 2. Recuo lateral 32 px. Imagem da marca 48 px, nome 22 px, «Sebo solidário» 10 px em `#A13C0D`.
- **FR-007**: Na faixa marinho, de 1024 px em diante e no topo, a frase longa fica à esquerda. À direita, nesta ordem: Instagram só como ícone (se houver endereço cadastrado), «Doe via PIX» e «Quero doar livros». O Instagram tem nome acessível no formato «Instagram @nome (abre em nova aba)» quando der para ler o arroba, abre em nova aba e não entrega a página de origem. «Doe via PIX» tem 36 px de altura, contorno pêssego de 2 px, fundo transparente, texto pêssego, destino `/doar`. «Quero doar livros» tem 36 px de altura, fundo `#D35013`, texto branco a 19 px em negrito, ícone de coração, destino `/doar-livros`.
- **FR-008**: No topo, o menu creme é uma grade de três colunas iguais nas laterais (`1fr auto 1fr`): marca à esquerda, links no centro, direita vazia. O recuo do cabeçalho não altera o recuo do miolo das páginas. Os espaços entre os links são 34 px em 1440 no topo, 22 px em 1024 no topo, 28 px na barra de 1440 e 16 px na barra de 1024; se a linha não couber, só esse espaço pode cair até 12 px.
- **FR-009**: A partir de 1440 px, depois de rolar cerca de 80 px, a faixa some e a barra visível mede cerca de 56 px (tolerância 3), grudada com o topo da janela entre 0 e 1 px, com sombra suave. A marca fica com imagem de 40 px e nome de 20 px, sem o subtítulo. Os cinco links usam fontes menores (16 px em A estante, 15 px nos outros). À direita há um único botão laranja «Doar», de 36 px, com coração e chevron.
- **FR-010**: De 1024 a 1439 px, a barra encolhida mede cerca de 52 px (tolerância 3), também entre 0 e 1 px do topo. A marca é só a imagem de 36 px, e o nome «Cão Quixote» continua disponível para leitor de tela. Os links usam 15 px em A estante e 14 px nos outros.
- **FR-011**: O botão «Doar» é um botão (não um link), com estado expandido anunciado, controle do painel e indicação de popup. O painel tem cerca de 310 px, fundo creme, borda marinho de 2 px, raio 16 px, sombra `0 10px 24px rgba(15,42,72,.28)`, alinhado à direita do botão. Os itens são «Doar via PIX» / «Qualquer valor ajuda» → `/doar` e «Doar livros» / «Livros parados viram cuidado» → `/doar-livros`. Abre e fecha por clique, Enter e Espaço. Esc fecha e devolve o foco ao botão. Clique fora fecha. Tab que deixa o painel fecha. O foco é visível. Clicar num item navega e fecha. Setas entre os itens são opcionais.
- **FR-012**: A barra encolhe quando a rolagem passa de cerca de 80 px e só volta ao topo quando a rolagem fica abaixo de cerca de 24 px. Entre os dois valores, o estado não muda. Encolher não altera a altura ocupada no fluxo da página e não dispara outra rolagem.
- **FR-013**: A posição no documento do primeiro conteúdo abaixo do cabeçalho (o título principal ou o primeiro bloco) não varia mais que 1 px entre o estado de topo e o encolhido. O retângulo desse conteúdo na tela não salta além do deslocamento da rolagem.
- **FR-014**: Com preferência de menos movimento, a duração de transição dos elementos do cabeçalho é 0. Sem essa preferência, a troca de altura, a faixa e o tamanho da marca animam em cerca de 200 ms.
- **FR-015**: Sem JavaScript, o cabeçalho permanece no estado de topo (grudado ou não, à escolha da implementação) e «Doe via PIX» e «Quero doar livros» continuam alcançáveis sem o dropdown. O botão «Doar» não é o único caminho.
- **FR-016**: Abaixo de 1024 px o comportamento do hambúrguer permanece: botão com estado anunciado, painel que abre e fecha por clique e por Esc, cabeçalho que rola com a página, altura fechada de no máximo 140 px. O painel lista os cinco links, sem «Como doar», com o destaque de «A estante», mais «Doe via PIX» e «Quero doar livros». A faixa mostra só o texto curto, sem Instagram e sem os botões de doar. Não há rolagem horizontal em 390 px.
- **FR-017**: `html` e `body` não ganham `overflow-x`. O recorte horizontal que já existe no miolo e no rodapé permanece. Não há barra de rolagem horizontal em 390, 768, 1024 nem 1440 px.
- **FR-018**: O respiro de rolagem do documento, de 1024 px em diante, acompanha a barra encolhida: 52 px entre 1024 e 1439, 56 px a partir de 1440. Âncora e foco não ficam escondidos atrás da barra. Abaixo de 1024 px não se reserva a altura da barra de desktop.
- **FR-019**: Texto novo respeita contraste AA. Letras de «A estante» e «Sebo solidário» em `#A13C0D` sobre creme (5,53:1). Branco a 19 px negrito sobre `#D35013` nos botões laranja de 36 px (4,26:1, texto grande). Pêssego sobre marinho no ícone, no contorno e no texto de «Doe via PIX» (9,88:1). Frase da faixa em creme sobre marinho (12,12:1). Título do dropdown em marinho e linha de apoio em `#284C7A` sobre creme, sem opacidade (7,28:1). Pêssego sobre creme (1,23:1) não é cor de texto.
- **FR-020**: Não regridem o carrossel (setas, loop, contorno das setas), as bordas de `/doar-livros`, a página `/doar` (QR e copia e cola), o cabeçalho do admin, Sair e salvar. O hero da home conserva o botão «Como doar» e a seção «Como doar seus livros». O Pix do rodapé e o da seção «Para onde vai cada real» permanecem.
- **FR-021**: Os textos visíveis desta tarefa estão em português do Brasil, com acentuação.
- **FR-022**: A referência escrita do design ganha uma emenda que descreve este cabeçalho e prevalece sobre a descrição antiga do menu. Os quadros da Opção A não são redesenhados. O README não cita o menu e não muda.

### Key Entities

- **Cabeçalho público**: faixa marinho, menu creme e fio. Tem dois estados visuais no desktop (topo e encolhido) e o estado de celular. Não é o cabeçalho do admin.
- **Item de menu**: rótulo, destino e, se for a página atual, a marca de página atual. «A estante» tem destaque permanente além dessa marca.
- **Ação de doar**: no topo, dois links separados (PIX e livros); encolhido, um botão que revela os dois; no celular, os dois dentro do painel.
- **Painel Doar**: dois itens, cada um com título, linha curta de apoio e destino. Não inventa valores nem estatísticas.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 1440, 1024 e 390 px, uma pessoa encontra os cinco destinos na ordem pedida e não encontra «Como doar» no menu. `/doar-livros` abre com sucesso.
- **SC-002**: No topo, a altura do cabeçalho é 146 px em 1440 (tolerância 2) e 130 px em 1024 (tolerância 2), com a faixa, os dois botões e o Instagram só como ícone.
- **SC-003**: Rolado, a barra visível tem cerca de 56 px em 1440 e cerca de 52 px em 1024 (tolerância 3), grudada entre 0 e 1 px do topo, sem a faixa marinho e com um único botão «Doar».
- **SC-004**: O painel «Doar» abre e fecha por mouse e teclado; Esc devolve o foco ao botão; os dois itens levam a `/doar` e `/doar-livros`.
- **SC-005**: Ao cruzar o ponto de encolher, o primeiro conteúdo abaixo do cabeçalho não se desloca mais que 1 px no documento.
- **SC-006**: Com menos movimento, a troca de estado do cabeçalho não anima. Sem JavaScript, os dois destinos de doação continuam à vista no estado de topo.
- **SC-007**: Em 390, 768, 1024 e 1440 px a página não ganha rolagem horizontal. No celular o hambúrguer abre e fecha, e o cabeçalho não fica preso no topo.
- **SC-008**: Texto novo atinge contraste AA com as cores registradas em FR-019. O painel admin, o carrossel, o Pix e as bordas de doar livros seguem como antes desta tarefa.

## Assumptions

- A base de código é a branch `011-ajustes-ui-admin` no commit `fe2bb09`. A branch desta feature é `012-menu-opcao-i`, criada a partir desse commit, não a partir da `main`, porque o cabeçalho atual que esta tarefa substitui ainda não está na `main`.
- A tipografia continua Lilita One, Nunito e Alegreya. As imagens do mockup foram renderizadas com fonte de fallback: comparam-se proporções, cores, espaços e alturas, não o desenho de cada letra.
- O Instagram só entra na faixa de desktop quando existe endereço nas configurações do site. Abaixo de 1024 px a faixa não mostra Instagram, como hoje.
- No celular, «Doe via PIX» continua um link de texto no painel e «Quero doar livros» continua o botão laranja de largura total já usado hoje. O contorno pêssego não vai para o painel creme.
- O ícone de livro do menu é o livro aberto do mockup. O ícone de livro já usado no hero e nos passos não muda.
- Traço dos ícones do cabeçalho: 2 px, como o restante dos ícones do site. O mockup usa 2,2 px no livro e no coração e 2,6 px no chevron. Diferença pequena, registrada para o Felipe.
- Sombra da barra encolhida: `0 8px 16px rgba(15,42,72,.25)`, como extraído do mockup.
- O espaço entre a marca e «A estante» deixa de ser o vão fixo de cerca de 56 px. Os links passam a ser o centro da grade. O teste antigo desse vão precisa ser reescrito, não conservado.
- Fora do cabeçalho e do menu, o visual e o comportamento do site não mudam. Isso inclui hero, carrossel, catálogo, páginas internas, rodapé e admin.
- Não há push, pull request, merge nem deploy nesta tarefa.
