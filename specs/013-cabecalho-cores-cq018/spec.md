# Feature Specification: Cores do cabeçalho e coração do dropdown

**Feature Branch**: `013-cabecalho-cores-cq018`

**Created**: 2026-12-08

**Status**: Draft

**Input**: User description: "CQ-018 — a cor do nome «Cão Quixote» volta a azul marinho; na faixa azul, o texto de «Quero doar livros» fica branco e «Doe via PIX» continua pêssego; no dropdown «Doar», o coração fica só no botão «Doar» e sai de «Doar livros»."

## Clarifications

### Session 2026-12-08

- Q: O marinho do «logo» inclui «Sebo solidário»? → A: Não. Só o título «Cão Quixote» fica azul marinho `#0F2A48`. O subtítulo continua `#A13C0D`. A imagem do logo não muda. (Felipe, 08/12/2026 09:46)
- Q: Os dois botões da faixa azul ficam com texto branco? → A: Não. Só «Quero doar livros» fica com texto branco. «Doe via PIX» mantém texto e borda pêssego `#F8CE99`. O botão laranja «Doar» da barra compacta não muda de cor. (Felipe, 08/12/2026 09:46)
- Q: O coração sai de quais «Doar livros»? → A: Só do item «Doar livros» dentro do painel do botão «Doar». O coração de «Quero doar livros» na faixa e no menu do celular permanece. (Felipe, 08/12/2026 09:46)
- Q: A partir de qual versão do site? → A: Da Opção I já construída na branch `012-menu-opcao-i`, ainda não mergeada. PNGs e o mapa de auditoria visual não mudam; uma emenda curta no texto do design basta. (Felipe, 08/12/2026 09:46)
- Q: A cor vale depois que a pessoa já abriu o destino do link, com o ponteiro em cima e com foco do teclado? → A: Sim. «Cão Quixote» continua marinho, «Quero doar livros» continua branco e «Doe via PIX» continua pêssego nesses três estados. Decisão do analista: no navegador real o link da marca aponta para a página atual e os botões da faixa apontam para páginas que a pessoa abre; a cor pedida tem de aparecer nessas visitas, não só na primeira.
- Q: O laranja do título pode continuar sobre uma tarja pêssego? → A: Não. «Cão Quixote» volta a ser texto marinho direto na barra creme, sem fundo pêssego e sem o recuo do destaque. As frases marcadas do miolo (hero e megafone) continuam com fundo pêssego e texto laranja. Decisão do analista, medida na home: o título computa `rgb(184, 70, 15)`, o laranja `#B8460F` do destaque, não o marinho.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Nome da marca em marinho (Priority: P1)

Quem chega em qualquer página pública lê «Cão Quixote» em azul marinho na barra creme, com «Sebo solidário» em laranja escuro embaixo. A imagem redonda do logo continua a mesma. No computador largo, depois de rolar, o nome que ainda aparece na barra fina também é marinho.

**Why this priority**: É o pedido literal sobre a cor do logo e o que a pessoa vê primeiro em toda página pública.

**Independent Test**: Abrir a home no topo a 1440 px e a 1024 px e, em 1440 px, rolar até a barra fina. O título é `#0F2A48` e o subtítulo é `#A13C0D`. Repetir depois de já ter aberto a página inicial, com o ponteiro sobre o nome e com o nome focado pelo teclado.

**Acceptance Scenarios**:

1. **Given** a home (ou outra página pública) no topo com largura de 1440 px, **When** a pessoa olha o nome da marca na barra creme, **Then** «Cão Quixote» está em azul marinho `#0F2A48` e «Sebo solidário» está em `#A13C0D`.
2. **Given** a mesma página no topo com largura de 1024 px, **When** a pessoa olha o nome, **Then** «Cão Quixote» também está em `#0F2A48`.
3. **Given** largura de 1440 px e a página rolada até a barra fina, onde o nome continua visível, **When** a pessoa lê «Cão Quixote», **Then** a cor continua `#0F2A48`.
4. **Given** a pessoa já abriu a página inicial antes, **When** volta a olhar o nome, passa o ponteiro ou chega nele pelo teclado, **Then** «Cão Quixote» continua `#0F2A48`, e não fica no laranja `#B8460F` nem no azul `#284C7A`.
5. **Given** a home no topo, **When** a pessoa olha o bloco do nome, **Then** não há tarja pêssego atrás de «Cão Quixote» nem de «Sebo solidário». As frases marcadas no meio da página continuam com fundo pêssego.

---

### User Story 2 - Textos da faixa azul (Priority: P2)

No computador, sem rolar, a faixa marinho mostra «Doe via PIX» e «Quero doar livros». O segundo passa a ler em branco, inclusive com o ponteiro em cima e depois de a pessoa já ter aberto a página de doar livros. O primeiro continua com letras e contorno pêssego. Destinos e rótulos não mudam.

**Why this priority**: Completa a leitura da faixa, que é o outro trecho que o Felipe apontou, sem redesenhar o botão de PIX.

**Independent Test**: Na home, largura 1440 px e 1024 px, rolagem zero, ler as duas pílulas da faixa. «Quero doar livros» é branco `#FFFFFF` em repouso e com o ponteiro. «Doe via PIX» é pêssego `#F8CE99` no texto e no contorno, com fundo transparente. Os destinos continuam a página de PIX e a página de doar livros.

**Acceptance Scenarios**:

1. **Given** largura de 1440 px no topo, **When** a pessoa lê «Quero doar livros» na faixa marinho, **Then** o texto é branco `#FFFFFF`, também com o ponteiro em cima, com foco e depois de já ter aberto essa página.
2. **Given** a mesma faixa, **When** a pessoa lê «Doe via PIX», **Then** o texto e a borda continuam pêssego `#F8CE99`, o fundo continua transparente, e isso vale também com o ponteiro, com foco e depois de já ter aberto a página de PIX.
3. **Given** largura de 1024 px no topo, **When** a pessoa lê os dois botões, **Then** «Quero doar livros» é branco e «Doe via PIX» continua pêssego no texto e na borda.
4. **Given** qualquer uma dessas larguras, **When** a pessoa aciona os botões, **Then** «Doe via PIX» segue para a página de doação em dinheiro e «Quero doar livros» segue para a página de doação de livros, com os mesmos rótulos de hoje.

---

### User Story 3 - Coração só no botão Doar (Priority: P3)

Depois de rolar no computador, o botão «Doar» abre um painel. O item «Doar livros» deixa de mostrar um coração ao lado do título. O botão «Doar» continua com coração. Os dois itens do painel continuam levando às mesmas páginas e o painel continua fechando como já faz hoje.

**Why this priority**: É uma correção pontual de ícone, independente das cores, e só importa com o painel aberto.

**Independent Test**: Em 1440 px, rolar até aparecer «Doar», abrir o painel e conferir que «Doar livros» não tem coração, que o botão «Doar» tem, e que os dois itens ainda navegam.

**Acceptance Scenarios**:

1. **Given** largura de 1440 px e a barra fina com o botão «Doar» visível, **When** a pessoa abre o painel, **Then** o item «Doar livros» não mostra ícone de coração ao lado do título nem da linha de apoio.
2. **Given** o mesmo estado, **When** a pessoa olha o botão «Doar», **Then** o coração continua no botão, junto com a seta que indica o painel.
3. **Given** o painel aberto, **When** a pessoa escolhe «Doar via PIX» ou «Doar livros», **Then** os destinos continuam a página de PIX e a página de doar livros, e o painel fecha como já definido no cabeçalho da Opção I.

---

### Edge Cases

- Abaixo de 1024 px a faixa não mostra esses dois botões. O nome «Cão Quixote» no celular também fica marinho, sem mudar o menu, a altura nem o coração de «Quero doar livros» dentro do menu.
- Entre 1024 e 1439 px, na barra fina, o nome fica só para leitor de tela. A cor marinho continua valendo nesse texto, sem precisar que ele esteja visível.
- Sem JavaScript no computador, a faixa com os dois botões continua visível e não existe o botão «Doar». As cores da faixa e do nome valem do mesmo jeito. Não há painel para tirar o coração.
- O coração de «Quero doar livros» na faixa e no menu do celular não sai.
- O nome «Cão Quixote» do rodapé, em creme sobre marinho, não entra nesta correção.
- Contraste: branco a 19 px em negrito sobre o laranja `#D35013` do botão mede 4,26:1 e passa como texto grande (mínimo 3:1). Marinho `#0F2A48` sobre o creme da barra mede cerca de 12:1. Pêssego `#F8CE99` sobre o marinho da faixa mede cerca de 9,9:1. Nenhum fundo ou borda precisa mudar para chegar no AA.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O título «Cão Quixote» do cabeçalho público DEVE aparecer em azul marinho `#0F2A48` no topo, em larguras de 1024 px e 1440 px, e na barra fina de 1440 px quando o nome está visível, direto sobre a barra creme, sem tarja pêssego.
- **FR-002**: Essa cor DEVE permanecer quando a pessoa já abriu a página inicial, quando o ponteiro está sobre o nome e quando o nome recebe foco pelo teclado. O título NÃO DEVE cair no azul `#284C7A`.
- **FR-003**: O subtítulo «Sebo solidário» DEVE continuar em `#A13C0D`. A imagem do logo NÃO DEVE ser trocada nem recolorida por um arquivo novo.
- **FR-004**: Na faixa marinho, a partir de 1024 px e no topo, o texto de «Quero doar livros» DEVE ser branco `#FFFFFF` em repouso, com o ponteiro, com foco e depois de a página de doar livros já ter sido aberta. Fundo laranja, altura e destino permanecem os de hoje. O coração desse botão permanece.
- **FR-005**: «Doe via PIX» DEVE manter texto e borda pêssego `#F8CE99` e fundo transparente, inclusive com o ponteiro, com foco e depois de a página de PIX já ter sido aberta. Rótulo e destino permanecem.
- **FR-006**: O item «Doar livros» do painel do botão «Doar» NÃO DEVE exibir ícone de coração. O título e a linha «Livros parados viram cuidado» permanecem, com destino na página de doar livros.
- **FR-007**: O botão «Doar» DEVE continuar exibindo o coração e a seta do painel. A cor laranja desse botão não muda.
- **FR-008**: Abrir, fechar e navegar no painel DEVE continuar como no cabeçalho da Opção I: destinos de PIX e de livros, fechar ao escolher um item, ao sair com Tab, com Esc devolvendo o foco ao botão, e ao clicar fora.
- **FR-009**: Abaixo de 1024 px, a faixa continua só com a frase curta, sem os dois botões. O menu do celular não perde o coração de «Quero doar livros». Ordem do menu, alturas, rotas e comportamento sem JavaScript da Opção I não mudam.
- **FR-010**: O texto de design ganha uma emenda curta com estes três pontos (nome marinho, texto branco de «Quero doar livros» na faixa, sem coração em «Doar livros» no painel). As imagens de referência e o mapa de auditoria visual não mudam.
- **FR-011**: Nenhuma cor nova entra na paleta. Os tons usados são os que já existem: marinho `#0F2A48`, branco `#FFFFFF`, pêssego `#F8CE99`, laranja do botão `#D35013`, laranja do subtítulo `#A13C0D`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 1440 px e em 1024 px, no topo, uma pessoa identifica «Cão Quixote» como `#0F2A48` e «Sebo solidário» como `#A13C0D` sem abrir o código.
- **SC-002**: Em 1440 px, com a página rolada o suficiente para a barra fina, o nome visível continua `#0F2A48`.
- **SC-003**: Na faixa, «Quero doar livros» lê branco em repouso e com o ponteiro em 1440 px e em 1024 px; «Doe via PIX» lê pêssego no texto e no contorno, como antes desta correção.
- **SC-004**: Com o painel «Doar» aberto em 1440 px, «Doar livros» não mostra coração e o botão «Doar» mostra.
- **SC-005**: Os dois itens do painel e os dois botões da faixa levam às mesmas páginas de hoje, e o contraste do texto branco sobre o laranja do botão permanece pelo menos 3:1 (medido 4,26:1) sem alterar o fundo.

## Assumptions

- A base é a branch `012-menu-opcao-i`. Esta feature não reconstitui o cabeçalho; só corrige cor do título, cor dos textos da faixa e o coração do item do painel.
- «Cor do logo» é o título «Cão Quixote», não a fotografia `/brand/logo.webp` e não o nome creme do rodapé.
- O azul mais claro `#284C7A` que aparece hoje quando o link já foi visitado é o desvio a corrigir. A paleta não troca o valor de marinho.
- O texto branco de «Quero doar livros» já é o desejado no desenho do botão laranja; a correção é fazê-lo permanecer branco depois da visita, no hover e no foco. O fundo laranja não muda, porque o contraste de texto grande já passa.
- Emenda de texto no design substitui atualização de PNG e do mapa de auditoria, por decisão do Felipe.
- Fora de escopo: tirar coração da faixa ou do menu mobile; mudar ordem do menu, alturas, dropdown além do ícone, rotas, admin, rodapé, hero, carrossel, páginas internas, seed, CI ou dependências; reabrir miolo, grude do cabeçalho ou o comportamento sem JavaScript.
