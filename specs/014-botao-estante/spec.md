# Feature Specification: Botão «Ir para a estante»

**Feature Branch**: `014-botao-estante`

**Created**: 2026-12-08

**Status**: Draft

**Input**: User description: "CQ-019 — no menu, «A estante» sai da lista de links e vira o botão «Ir para a estante» (`/catalogo`), com a mesma grossura e a mesma cor laranja de «Quero doar livros», ícone de livro à direita do texto, como o coração fica à direita em doar. Base: cabeçalho da Opção I com as cores da CQ-018 (nome «Cão Quixote» em marinho, sem tarja)."

## Clarifications

### Session 2026-12-08

- Q: No celular, o botão novo fica com a altura de 36 px da faixa ou com a grossura da pílula «Quero doar livros» que já fecha o menu? → A: No computador (1024 px ou mais), no topo e na barra rolada, a caixa é a mesma de «Quero doar livros» da faixa: 36 px de altura, texto branco de 19 px e peso 800, mesmo miolo, mesmo raio de pílula e mesma borda. Abaixo de 1024 px a faixa não mostra esse botão; aí «Ir para a estante» ocupa a largura do menu e usa a mesma grossura da pílula laranja «Quero doar livros» que continua no fim da lista. A cor de repouso é o mesmo laranja `#D35013` nos dois lugares.
- Q: «Sempre na mesma cor» impede o escurecimento que «Quero doar livros» já faz com o ponteiro em cima? → A: Não. Com o ponteiro, no foco e no ativo, «Ir para a estante» acompanha «Quero doar livros», inclusive o laranja mais escuro `#B8460F` que esse botão já usa no ponteiro. «Sempre na mesma cor» significa que a página da estante não troca o laranja de repouso (o mockup escurecia para `#A13C0D`; isso fica de fora).
- Q: O fundo pêssego que hoje marca o link da página atual some? → A: Sim. Links comuns e o botão da estante passam a usar um único indicador: `aria-current="page"` e um sublinhado de 2 px na cor azul-marinho `#0F2A48`. Somem o fundo pêssego e o sublinhado laranja de «A estante».
- Q: O botão da coluna da direita e o primeiro item do menu do celular são o mesmo controle? → A: Sim. Existe um único link «Ir para a estante». No computador ele aparece à direita dos quatro links, na mesma linha. No celular ele é o primeiro item do menu aberto. Uma pessoa que percorre o teclado encontra esse destino uma vez só.
- Q: O ícone de livro do botão novo segue os 16 px do coração da faixa ou os 18 px do coração no menu do celular? → A: 16 px, branco, à direita do texto, com o mesmo vão que separa o coração do texto em «Quero doar livros» da faixa. O coração de 18 px da pílula do celular não muda.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Botão laranja no lugar do link «A estante» (Priority: P1)

Quem usa o site no computador deixa de ver «A estante» no meio dos links. No lugar, à direita de Cães ajudados, Adoção, Transparência e Contato, há um botão «Ir para a estante» que leva ao catálogo. Ele tem a mesma cara de «Quero doar livros»: laranja, texto branco, pílula da mesma altura, e um livro aberto depois do texto, no lugar em que o coração fica depois de «Quero doar livros».

**Why this priority**: É o pedido do Felipe. Sem esse botão o resto (página atual, barra rolada, celular) não tem o que mostrar.

**Independent Test**: Na home, a 1440 px e a 1024 px, sem rolar, conferir a ordem dos links, a posição do botão, o destino `/catalogo`, o livro à direita do texto e a igualdade visual com «Quero doar livros» da faixa. A altura da barra continua 146 px a 1440 e 130 px a 1024.

**Acceptance Scenarios**:

1. **Given** a home no topo a 1440 px, **When** a pessoa lê o menu, **Then** não existe link «A estante»; existem, nessa ordem e centralizados na janela, Cães ajudados, Adoção, Transparência e Contato; à direita deles, na mesma linha, está «Ir para a estante».
2. **Given** o mesmo topo a 1024 px, **When** a pessoa lê o menu, **Then** a disposição é a mesma e a barra inteira mede 130 px (tolerância de 2 px). A 1440 px a barra mede 146 px (tolerância de 2 px).
3. **Given** o botão «Ir para a estante», **When** a pessoa o aciona, **Then** abre o catálogo (`/catalogo`). O desenho do livro vem depois das palavras, em branco, a 16 px, com o mesmo afastamento do texto que o coração de «Quero doar livros» na faixa.
4. **Given** o topo a 1440 px, **When** se comparam «Ir para a estante» e «Quero doar livros» da faixa, **Then** coincidem a cor de fundo `#D35013`, a cor do texto branco, a altura de 36 px, o miolo interno, o raio de pílula, a borda, o peso 800 e o tamanho de 19 px. O mesmo vale a 1024 px.
5. **Given** a página da estante e outra página (adoção), **When** se olha o botão em repouso, **Then** o laranja é o mesmo. Ele não fica `#A13C0D`.

---

### User Story 2 - Página atual com risco marinho (Priority: P2)

Na estante, o botão continua laranja e ganha um risco fino marinho logo abaixo da pílula, para dizer «você está aqui». Nos outros destinos do menu (Cães ajudados, Adoção, Transparência, Contato) o mesmo risco substitui o fundo pêssego que marcava a página atual.

**Why this priority**: Sem isso a pessoa não distingue a página aberta, e o menu ficaria com dois jeitos diferentes de marcar o atual.

**Independent Test**: Abrir `/catalogo` e uma ficha de livro `/catalogo/CQ-0001`: o botão tem o estado de página atual e um risco de 2 px em `#0F2A48` sob a pílula, e a altura da barra não muda. Abrir `/adocao`: «Adoção» tem o mesmo risco e o botão da estante não está marcado. Em nenhum caso sobra fundo pêssego ou risco laranja de página atual.

**Acceptance Scenarios**:

1. **Given** `/catalogo` ou uma ficha `/catalogo/{código}` a 1440 px, **When** a pessoa olha «Ir para a estante», **Then** o controle está marcado como página atual, o fundo continua `#D35013` e há um risco de 2 px em `#0F2A48` cerca de 2 px abaixo da pílula. A barra continua com 146 px (tolerância de 2 px).
2. **Given** `/adocao`, **When** a pessoa olha «Adoção», **Then** esse link está marcado como página atual e mostra o mesmo risco de 2 px em `#0F2A48`, sem fundo pêssego. O botão da estante não está marcado como página atual.
3. **Given** qualquer página pública, **When** a pessoa procura o destaque antigo de «A estante», **Then** não há sublinhado laranja nem texto laranja-tinta só nesse item, porque o item não existe mais como link comum.
4. **Given** o botão ou um link comum com foco pelo teclado, **When** o contorno de foco aparece, **Then** ele continua o contorno marinho já usado no site, distinto do risco de página atual.

---

### User Story 3 - Barra fina ao rolar (Priority: P2)

Depois de rolar no computador, a faixa azul some e a barra fica baixa. «Ir para a estante» aparece imediatamente à esquerda de «Doar», com a mesma altura e a mesma cor de repouso. O menu «Doar» abre e fecha como já faz hoje.

**Why this priority**: É o único lugar em que o botão convive com «Doar». Se ele sumir ou empurrar a barra, o cabeçalho que já foi aceito na Opção I quebra.

**Independent Test**: A 1440 px, rolar até a barra de 56 px grudada no topo (topo da barra entre 0 e 1 px). O botão está à esquerda de «Doar», os dois com 36 px de altura e o mesmo laranja de repouso. Repetir a 1024 px na barra de 52 px, onde a marca mostra só a imagem. Abrir «Doar» e fechar com Esc.

**Acceptance Scenarios**:

1. **Given** largura de 1440 px e a página rolada, **When** a barra fina aparece, **Then** ela mede 56 px (tolerância de 3 px já usada no cabeçalho atual, na prática 56), o topo dela fica entre 0 e 1 px, e «Ir para a estante» está à esquerda de «Doar», com altura de 36 px (tolerância de 1 px) e fundo `#D35013`.
2. **Given** largura de 1024 px e a página rolada, **When** a barra fina aparece, **Then** ela mede 52 px, a marca mostra só a imagem, e o botão continua à esquerda de «Doar» com a mesma altura e a mesma cor.
3. **Given** a página da estante já rolada, **When** a pessoa olha o botão, **Then** o risco marinho de 2 px continua visível e a cor de repouso não muda.
4. **Given** a barra fina, **When** a pessoa abre «Doar», **Then** o painel continua com «Doar via PIX» e «Doar livros» (este sem coração), fecha com Esc devolvendo o foco ao botão, e o conteúdo da página não salta (o mesmo espaçador de hoje).

---

### User Story 4 - Menu do celular (Priority: P2)

No celular, o menu aberto começa pelo botão laranja «Ir para a estante», em largura total, com o livro à direita. Depois vêm os quatro links, «Doe via PIX» e, por último, «Quero doar livros».

**Why this priority**: É a leitura da Opção D no celular e o Felipe pediu o mesmo botão também ali.

**Independent Test**: A 390 px, abrir o menu e ler a ordem. Na estante, o botão continua laranja e mostra o risco marinho. Esc fecha o menu e devolve o foco ao botão do hambúrguer. A página não rola para o lado.

**Acceptance Scenarios**:

1. **Given** largura de 390 px e o menu fechado, **When** a pessoa abre o menu, **Then** a ordem é: «Ir para a estante», Cães ajudados, Adoção, Transparência, Contato, «Doe via PIX», «Quero doar livros».
2. **Given** o menu aberto na estante, **When** a pessoa olha o primeiro botão, **Then** ele continua `#D35013` com texto branco, livro à direita, e o risco marinho de 2 px. O link da página atual entre os quatro textos usa o mesmo risco.
3. **Given** o menu aberto, **When** a pessoa pressiona Esc, **Then** o menu fecha, o controle do hambúrguer indica que está fechado e recebe o foco. Abaixo de 1024 px a barra não fica grudada ao rolar.
4. **Given** 390 px, **When** a pessoa olha a página com o menu aberto ou fechado, **Then** não há rolagem horizontal.

---

### User Story 5 - Cabe em uma linha no computador (Priority: P3)

Entre 1024 px e 1440 px, no topo e na barra rolada, nenhum texto do menu nem o botão quebram a linha, e a página não ganha rolagem horizontal.

**Why this priority**: O botão é mais largo que o antigo «A estante». Se não couber, o cabeçalho da Opção I deixa de ser uma barra só.

**Independent Test**: Nas larguras 1024, 1100, 1280 e 1440, no topo e depois de rolar, cada link comum tem uma linha só, o botão tem uma linha só, e a página não rola para o lado.

**Acceptance Scenarios**:

1. **Given** 1024, 1100, 1280 ou 1440 px no topo, **When** a pessoa lê o cabeçalho, **Then** os quatro links e «Ir para a estante» estão cada um em uma única linha, e não há rolagem horizontal.
2. **Given** as mesmas larguras com a barra fina, **When** a pessoa lê o cabeçalho, **Then** a mesma regra vale, com o botão ao lado de «Doar».
3. **Given** falta de espaço entre 1024 e 1439 px, **When** o cabeçalho precisa de folga, **Then** só diminuem o respiro entre os links e as margens laterais da barra, sem mudar alturas, sem mudar o tamanho das letras dos botões laranja e sem encostar o texto na borda da janela (pelo menos 16 px de margem).

---

### Edge Cases

- Sem JavaScript, no computador, a faixa com «Doe via PIX» e «Quero doar livros» continua visível, o botão «Doar» compacto não aparece, e «Ir para a estante» continua visível na linha do menu.
- Abaixo de 1024 px a faixa mostra só a frase curta, sem os dois botões. O coração de «Quero doar livros» no fim do menu do celular permanece, no tamanho de hoje (18 px).
- «Quero doar livros» da faixa, «Doe via PIX», o nome «Cão Quixote» em marinho sem tarja e o painel «Doar» não mudam de cor nem de conteúdo. Se o botão novo exigisse mudar isso, a entrega para e registra o conflito.
- O risco de página atual não pode aumentar a altura da barra nem empurrar o miolo. No menu aberto do celular, o risco pode ocupar um pequeno espaço sob a pílula, sem cobrir o item seguinte.
- Com o ponteiro sobre o botão na estante, o fundo pode ir para `#B8460F`, igual ao outro botão laranja. Ao sair o ponteiro, volta a `#D35013`.
- `prefers-reduced-motion` continua desligando a transição da barra. O limiar de rolar (compacta a partir de 80 px, expande ao voltar a 24 px ou menos) não muda.
- Texto em português do Brasil, com acentuação: «Ir para a estante», «Cães ajudados», «Adoção», «Transparência», «Contato», «Doe via PIX», «Quero doar livros».

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O menu público NÃO DEVE mais listar «A estante» entre os links de texto. Os links de texto DEVEM ser, nesta ordem: Cães ajudados (`/caes`), Adoção (`/adocao`), Transparência (`/transparencia`), Contato (`/contato`).
- **FR-002**: DEVE existir um único link «Ir para a estante» com destino `/catalogo`. O ícone de livro aberto já usado no site DEVE aparecer depois do texto, em branco, a 16 px, com o mesmo vão do coração de «Quero doar livros» na faixa.
- **FR-003**: A partir de 1024 px, no topo, esse link DEVE ficar à direita dos quatro links, na mesma linha, e os quatro links DEVEM continuar centralizados na janela. A altura total da barra DEVE ser 146 px a 1440 (tolerância 2 px) e 130 px a 1024 (tolerância 2 px).
- **FR-004**: No computador, em repouso, «Ir para a estante» DEVE ter a mesma cor de fundo `#D35013`, a mesma cor de texto branco, a mesma altura de 36 px, o mesmo miolo, o mesmo raio, a mesma borda, o mesmo peso 800 e o mesmo tamanho de 19 px que «Quero doar livros» da faixa. Hover, foco e ativo DEVEM acompanhar esse botão, inclusive o fundo `#B8460F` no ponteiro. Texto branco também depois de a pessoa já ter aberto o catálogo.
- **FR-005**: A cor de repouso DEVE ser `#D35013` na estante e nas outras páginas. O botão NÃO DEVE usar `#A13C0D` como marca de página atual.
- **FR-006**: Em `/catalogo` e em `/catalogo/{código}`, o botão DEVE estar marcado como página atual e mostrar um sublinhado de 2 px em `#0F2A48` cerca de 2 px abaixo da pílula, sem mudar a cor de repouso e sem aumentar a altura da barra.
- **FR-007**: O link comum da página atual (Cães ajudados, Adoção, Transparência ou Contato, inclusive subpáginas desses destinos) DEVE usar o mesmo sublinhado de 2 px em `#0F2A48` e a marca de página atual. O fundo pêssego de página atual e o sublinhado laranja do antigo «A estante» NÃO DEVEM permanecer.
- **FR-008**: Com a barra rolada a 1440 px (56 px) e a 1024 px (52 px), o topo da barra DEVE ficar entre 0 e 1 px. «Ir para a estante» DEVE aparecer imediatamente à esquerda de «Doar», com altura de 36 px (tolerância 1 px) e o mesmo laranja de repouso. O tamanho da letra DEVE ser o mesmo dos dois (19 px, peso 800), porque «Doar» já usa esse tamanho. A 1024 px rolado, a marca continua só a imagem.
- **FR-009**: O comportamento de «Doar» (abrir, fechar com Esc devolvendo o foco, fechar ao clicar fora, fechar ao sair com Tab, destinos de PIX e de livros, «Doar livros» sem coração, coração e seta no botão «Doar»), o espaçador contra salto de conteúdo, a histerese, a sombra, `prefers-reduced-motion` e o estado sem JavaScript DEVEM permanecer.
- **FR-010**: Em 1024, 1100, 1280 e 1440 px, no topo e na barra rolada, nenhum link comum nem o botão DEVEM quebrar a linha, e a página NÃO DEVE ter rolagem horizontal. Entre 1024 e 1439 px, se faltar espaço, SÓ o respiro entre os links e as margens laterais da barra podem diminuir, com margem de pelo menos 16 px. Alturas e letras dos botões laranja não diminuem. A 1440 px as margens laterais de 64 px permanecem.
- **FR-011**: Abaixo de 1024 px, medido a 390 px, o menu aberto DEVE listar nesta ordem: «Ir para a estante» (pílula laranja em largura total, livro à direita, mesma grossura da pílula «Quero doar livros» do menu), Cães ajudados, Adoção, Transparência, Contato, «Doe via PIX», «Quero doar livros» por último. Esc, o estado aberto/fechado anunciado ao leitor de tela e a barra que rola com a página DEVEM continuar como hoje. Sem rolagem horizontal.
- **FR-012**: O contraste de branco sobre `#D35013` DEVE ser medido e registrado (razão calculada 4,26:1, luminância do laranja 0,196; texto de 19 px com peso 800, acima do limiar de texto grande de 18,66 px, cujo mínimo é 3:1). A cor NÃO DEVE ser trocada. Se a medição no navegador mostrar tamanho ou peso abaixo do texto grande, a entrega registra o desvio para o Felipe e não altera a cor por conta própria.
- **FR-013**: As cores já entregues na correção do cabeçalho DEVEM permanecer: «Cão Quixote» em `#0F2A48` sem tarja pêssego, no topo, na barra fina quando o nome está visível, no ponteiro, no foco e depois de a página inicial já ter sido aberta; «Sebo solidário» em laranja-tinta; «Quero doar livros» com texto branco em todos esses estados; «Doe via PIX» com texto e borda pêssego; coração na faixa, no botão «Doar» e no menu do celular; «Doar livros» do painel sem coração.
- **FR-014**: O texto de design DEVE ganhar uma emenda com o botão «Ir para a estante», a saída de «A estante» como link destacado, o indicador marinho de 2 px e o contraste medido. As imagens da Opção A e o mapa de auditoria visual não são redesenhados. O mockup da Opção D não vale onde discordar deste texto: ícone à esquerda, laranja `#A13C0D` na estante e nome com tarja pêssego ficam de fora.

### Key Entities

- **Link do menu**: rótulo visível, destino, se é página atual, e se é texto comum ou o botão da estante. Há quatro links de texto e um botão.
- **Indicador de página atual**: marca anunciada a tecnologias assistivas mais um risco de 2 px em `#0F2A48` sob o item, sem trocar a cor de repouso do botão.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em uma passagem pelas larguras 1440, 1024 e 390 px, uma pessoa encontra «Ir para a estante» no lugar descrito (direita dos links, ao lado de «Doar» quando rolado, primeiro no menu do celular) e não encontra «A estante» como link do menu.
- **SC-002**: No computador, os oito aspectos visuais comparados com «Quero doar livros» da faixa (fundo, texto, altura, miolo, raio, borda, peso, tamanho da letra) coincidem, e o fundo de repouso medido na estante é o mesmo medido na adoção.
- **SC-003**: Na estante e numa página de link comum, o item atual mostra um risco de 2 px em `#0F2A48`, e a altura da barra no topo permanece 146 px (±2) a 1440 e 130 px (±2) a 1024.
- **SC-004**: Nas quatro larguras 1024, 1100, 1280 e 1440, no topo e rolado, zero itens do menu quebram a linha e a rolagem horizontal medida é zero. A 390 px a rolagem horizontal também é zero.
- **SC-005**: Branco sobre `#D35013` permanece 4,26:1 com texto de pelo menos 18,66 px em peso 700 ou mais. Nenhuma cor nova entra na paleta.
- **SC-006**: Os fluxos já aceitos do cabeçalho (barra que gruda sem saltar o conteúdo, menu «Doar», menu do celular com Esc, nome marinho, textos da faixa) continuam válidos numa regressão única.

## Assumptions

- A base é o cabeçalho já construído na branch `013-cabecalho-cores-cq018` (commit `d7d28ab`), que inclui a Opção I e as cores da correção anterior. Esta feature só acrescenta commits na branch `014-botao-estante`.
- «Página da estante» inclui o índice `/catalogo` e as fichas `/catalogo/{código}`. Outras rotas não marcam o botão como atual.
- O livro é o ícone de livro aberto que o cabeçalho já usa, só que branco e à direita, a 16 px.
- No rolado, a letra não encolhe: «Doar» já está em 19 px e peso 800, então os dois coincidem com a faixa.
- Entre 1024 e 1439 px a margem lateral da barra pode cair de 32 px até 16 px, e o vão entre os quatro links pode cair até 12 px, só se a linha não couber. A 1440 px a margem de 64 px fica.
- O contorno de foco continua o risco marinho de 3 px já usado no site, separado do sublinhado de página atual.
- Fora do escopo: redesenhar o logo, a faixa, o painel «Doar», o carrossel, Pix, admin, bordas de «Como doar», textos do miolo, workflows, segredos e qualquer arquivo da correção anterior ou do Arqueo. O nome «Cão Quixote» não é repintado; só é preservado.
- O mockup `opcao-D.png` orienta a posição (direita no topo, ao lado de «Doar» no rolado, primeiro no celular) e perde nas quatro diferenças já ditas: cor única, ícone à direita, logo da correção de cores, e página atual em marinho também no botão.
- Contraste: a combinação branco / `#D35013` fica, porque o botão de doar já a usa como texto grande. O relatório e a emenda do design guardam a medição feita no navegador (razão, tamanho e peso computados).
