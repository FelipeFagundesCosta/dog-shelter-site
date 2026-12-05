# Feature Specification: Ajustes de UI e do painel

**Feature Branch**: `011-ajustes-ui-admin`

**Created**: 2026-12-03

**Status**: Draft

**Input**: User description: "CQ-016 — Ajustes de UI (menu, Como doar, Transparência) e admin (espaçamento, Sair, salvar configurações). Lote de 6 correções. Base: branch 010-carrossel-setas-loop, HEAD fce5bec."

## Clarifications

### Session 2026-12-03

Respostas decididas pelo analista neste ciclo (não havia pessoa disponível para escolher). Cada uma já está nos requisitos.

- Q: Qual largura única de borda nos cards de Como doar? → A: 2 px, num token só, aplicado só em `/doar-livros` (passos, aceita, recusa, Entrega e megafone). A home e o restante do site conservam as bordas atuais (FR-007, FR-008).
- Q: Onde fica "Doe via PIX" no celular, se o desktop ganha um botão primário? → A: No menu aberto continua o link de texto que já existe, um só. O botão primário novo só aparece de 1024 px em diante, imediatamente à esquerda de "Quero doar livros". A faixa azul não mostra mais o Pix em largura nenhuma (FR-002, FR-003, FR-004).
- Q: Para onde vai Sair quando não há Cloudflare Access? → A: Em ambiente local e em preview, Sair limpa o cookie de confirmação do painel e termina na página inicial (200). Em produção, Sair continua levando ao logout do Access. O atalho do painel aponta sempre para a rota do próprio site (FR-013, FR-014, FR-015).
- Q: O cookie de confirmação pode perder o prefixo rígido e a marca Secure? → A: Só quando o ambiente é local e o endereço é http. Em https e em produção permanecem o prefixo rígido e Secure. Preview em http não entra nessa folga (FR-017).
- Q: A recusa de confirmação inválida vale só em Configurações? → A: Não. Todo envio do painel que hoje responderia só com a palavra Forbidden passa a responder 403 com página em português, no visual do painel, e um link para voltar e tentar de novo (FR-021).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Salvar configurações no preview local (Priority: P1)

A pessoa da equipe abre Configurações no preview local, pelo endereço da rede (http, não localhost) ou por localhost, clica em Salvar sem mudar nada e volta para a mesma página com os dados gravados. Se o código de confirmação do formulário estiver errado, ela vê uma página em português dentro do visual do painel, com um link para tentar de novo, e não um texto cru em inglês.

**Why this priority**: Hoje o salvamento está quebrado nos dois jeitos de abrir o preview (proibido na rede, erro interno em localhost). Sem isso a equipe não atualiza contato, Pix nem textos de doação.

**Independent Test**: Com o preview local no ar, enviar Configurações sem alterar campos por localhost e por um host http que não seja localhost. Os dois terminam de novo em Configurações, sem página de erro. Um envio com confirmação trocada devolve 403 e a página amigável.

**Acceptance Scenarios**:

1. **Given** o painel local aberto em localhost, **When** a pessoa salva Configurações sem editar os campos, **Then** a página de Configurações reaparece com sucesso e os valores continuam os mesmos.
2. **Given** o mesmo painel aberto por http num host que não é localhost (o IP da rede, ou um nome que aponta para a mesma máquina), **When** a pessoa salva sem editar, **Then** o resultado é o mesmo sucesso, e o navegador chegou a guardar o cookie de confirmação.
3. **Given** um formulário do painel com a confirmação adulterada, **When** a pessoa envia, **Then** a resposta continua recusada (403), o corpo é uma página em português no visual do painel, com um título e um link para voltar e tentar de novo, e o corpo inteiro não é a palavra Forbidden.
4. **Given** https ou o ambiente de produção, **When** o painel grava o cookie de confirmação, **Then** ele continua com o prefixo rígido e a marca Secure.

---

### User Story 2 - Sair do painel sem erro de host (Priority: P1)

A pessoa da equipe clica em Sair no preview local (pelo IP da rede ou por localhost) e cai na página inicial do site, sem a mensagem "Invalid Host header" e sem página não encontrada. Em produção, o mesmo botão ainda encerra a sessão do Access.

**Why this priority**: O atalho atual aponta para um endereço que o preview não serve. A pessoa não consegue sair.

**Independent Test**: No preview local, clicar em Sair a partir do painel e conferir a página inicial (200). Um teste sem navegador confere o destino escolhido para local, preview e produção.

**Acceptance Scenarios**:

1. **Given** o painel local, **When** a pessoa aciona Sair, **Then** o destino do atalho é uma rota do próprio site, a resposta final é a página inicial (200) e não aparecem "Invalid Host header" nem uma página 404.
2. **Given** o ambiente preview, **When** Sair é acionado, **Then** o destino também é a página inicial, não o logout do Access.
3. **Given** o ambiente de produção, **When** Sair é acionado, **Then** a pessoa é levada ao logout do Access.
4. **Given** Sair no ambiente local, **When** a resposta é enviada, **Then** o cookie de confirmação do painel é apagado, e o atalho de desenvolvimento que já existia continua permitindo entrar de novo sem criar uma sessão nova.

---

### User Story 3 - Menu fixo e Pix ao lado de doar livros (Priority: P1)

Quem visita o site no computador rola a página e o cabeçalho continua no topo. "Doe via PIX" sai da faixa azul e vira um botão do mesmo estilo de "Quero doar livros", ao lado dele, levando a `/doar`. No celular, o Pix continua no menu aberto, uma vez só. O Instagram pode ficar na faixa azul.

**Why this priority**: É o pedido visível do Felipe para a navegação. O Pix na faixa azul compete com o Instagram e some no fluxo principal.

**Independent Test**: Em 1440 e 1024 px, rolar cerca de 800 px e ver o cabeçalho ainda no topo, o Pix no menu principal ao lado de "Quero doar livros", e nenhum Pix na faixa azul. Em 390 px, abrir o menu e ver um único Pix.

**Acceptance Scenarios**:

1. **Given** uma página pública em 1440 ou 1024 px, **When** a pessoa rola cerca de 800 px, **Then** o cabeçalho continua visível encostado no topo da janela.
2. **Given** largura de 1024 px ou mais, **When** a pessoa olha o menu principal, **Then** "Doe via PIX" é um botão primário imediatamente à esquerda de "Quero doar livros", os dois com o mesmo estilo visual, e o link do Pix é `/doar`.
3. **Given** qualquer largura, **When** a pessoa olha a faixa azul, **Then** não há link "Doe via PIX". O Instagram, se estiver cadastrado, continua nessa faixa.
4. **Given** largura de 390 px e o menu aberto, **When** a pessoa procura o Pix, **Then** há um único link "Doe via PIX" para `/doar` dentro do menu, e o botão primário novo não aparece duplicado.
5. **Given** o cabeçalho grudado no topo, **When** a pessoa usa "Pular para o conteúdo" ou um destino interno, **Then** o conteúdo focado não fica escondido debaixo do cabeçalho.
6. **Given** a home em 390, 768, 1024 e 1440 px, **When** a página termina de carregar, **Then** não há rolagem horizontal. O rodapé e a seção "Para onde vai cada real" continuam com o seu "Doe via PIX".

---

### User Story 4 - Borda igual nos cards de Como doar (Priority: P2)

Em `/doar-livros`, os cards de passo, "A gente aceita", "Não dá pra aceitar", Entrega e megafone mostram a mesma espessura de borda marinho. Cores e cantos arredondados permanecem. A home não muda por causa disso.

**Why this priority**: As bordas medidas hoje vão de cerca de 1 px a 3 px na mesma página. O pedido é uma espessura só.

**Independent Test**: Em 1440, 1024 e 390 px, medir a borda superior dos cinco cards e obter o mesmo valor, 2 px.

**Acceptance Scenarios**:

1. **Given** `/doar-livros` com o conteúdo de doação publicado, **When** se mede a borda superior dos cinco cards em 1440, 1024 e 390 px, **Then** todos reportam a mesma espessura, 2 px, cor marinho.
2. **Given** a home, **When** se olham o megafone e os cards de passo, **Then** as bordas deles não foram afinadas nem engrossadas por esta tarefa.

---

### User Story 5 - Ar de Transparência no topo (Priority: P2)

Em `/transparencia`, o kicker "Prestação de contas" não cola no cabeçalho. A folga entre a base do cabeçalho e o kicker é a mesma de `/doar-livros`, no computador e no celular, inclusive com o cabeçalho grudado, medida no topo da página.

**Why this priority**: A página de prestação de contas nasce colada no menu, diferente das outras páginas internas.

**Independent Test**: No topo de cada página (rolagem zero), em 1440, 1024 e 390 px, a distância cabeçalho → kicker em `/transparencia` é igual à de `/doar-livros` (tolerância de 1 px).

**Acceptance Scenarios**:

1. **Given** rolagem zero, **When** se comparam `/transparencia` e `/doar-livros` em 1440, 1024 e 390 px, **Then** a distância entre a base do cabeçalho e o topo do kicker é a mesma, tolerância de 1 px.
2. **Given** o cabeçalho grudado da história 3, **When** a medida é feita no topo da página, **Then** a igualdade continua valendo.

---

### User Story 6 - Seções do painel separadas por uma linha (Priority: P2)

Em Equipe, "Nova pessoa" não fica colada na tabela. Em Transparência do painel, "Novo lançamento" não fica colado no título, e a lista de meses não fica colada no formulário. A separação é a mesma já usada entre as seções de Configurações: espaço e uma linha marinho.

**Why this priority**: Dois formulários do painel parecem um bloco só. Configurações já mostra o padrão certo.

**Independent Test**: Medir o vão e a linha acima de "Nova pessoa", de "Novo lançamento" e do primeiro mês listado, e comparar com a linha acima de "PIX" em Configurações.

**Acceptance Scenarios**:

1. **Given** Equipe com a tabela visível, **When** se mede "Nova pessoa", **Then** há pelo menos 32 px entre a tabela e o título, uma linha superior de 1 px marinho e 16 px de respiro entre a linha e o texto.
2. **Given** Transparência do painel, **When** se medem "Novo lançamento" e o título do primeiro mês, **Then** cada um tem a mesma linha e o mesmo respiro das seções de Configurações que não são a primeira.
3. **Given** Configurações, **When** se olha "Contato", **Then** esse primeiro título continua sem a linha acima, como já aprovado.

### Edge Cases

- Instagram vazio: a faixa azul fica só com a frase. Não se inventa um @ e não se devolve o Pix para a faixa.
- Doação de livros ainda sem textos: a página pode mostrar só o aviso. O teste dos cinco cards exige o conteúdo publicado (o seed de teste já traz passos, aceitos, recusados e entrega).
- Transparência pública sem lançamentos: o kicker e o título continuam com a mesma folga do topo.
- Painel de Transparência sem meses: a linha de "Novo lançamento" ainda existe. O teste do mês usa o seed, que tem lançamentos.
- Sair com o cookie de confirmação já ausente: a rota ainda redireciona, sem erro.
- Confirmação ausente, curta demais ou de outro tamanho: a mesma página amigável de 403, sem detalhar o motivo técnico.
- Ambiente local em https: o cookie rígido com Secure permanece. A folga sem Secure é só http local.
- Preview não ganha o atalho de desenvolvimento que só vale no local. Sair em preview vai para a página inicial, mas entrar de novo continua exigindo a prova que o preview já exigia.
- Dois cliques seguidos em Salvar, sem editar, continuam gravando e voltando para Configurações.
- O cabeçalho grudado não cobre as setas do carrossel enquanto elas estão na área visível abaixo dele, e não altera o contorno de foco delas (marinho na estante, dourado no painel).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: De 1024 px em diante, o cabeçalho público fica grudado no topo da janela enquanto a pessoa rola. Abaixo de 1024 px ele rola com a página, como hoje.
- **FR-002**: De 1024 px em diante, "Doe via PIX" é um botão primário no menu principal, imediatamente à esquerda de "Quero doar livros", com o mesmo estilo visual desse botão (fundo laranja, texto branco, pílula). O endereço continua `/doar`.
- **FR-003**: A faixa azul não contém "Doe via PIX" em largura nenhuma. O Instagram cadastrado permanece na faixa. O Pix do rodapé e o da seção "Para onde vai cada real" na home permanecem.
- **FR-004**: Abaixo de 1024 px, o menu aberto mostra um único "Doe via PIX" para `/doar`. Não há segundo Pix no mesmo menu.
- **FR-005**: Com o cabeçalho grudado, "Pular para o conteúdo" e destinos internos deixam o alvo visível abaixo do cabeçalho, não por baixo dele.
- **FR-006**: A home não ganha rolagem horizontal em 390, 768, 1024 nem 1440 px. Os dois botões do menu podem quebrar para uma segunda linha do cabeçalho se não couberem; eles continuam lado a lado e nenhum rótulo é cortado. O vão entre a marca e "A estante", quando compartilham a linha, permanece o já aprovado (cerca de 56 px).
- **FR-007**: Em `/doar-livros`, passos, "A gente aceita", "Não dá pra aceitar", o card de Entrega e o megafone usam uma única espessura de borda, 2 px, marinho, vinda de um token só. A borda superior medida é a mesma nos cinco, em 1440, 1024 e 390 px.
- **FR-008**: Essa unificação não muda a cor de fundo, a cor do texto nem o raio desses cards, e não altera as bordas dos mesmos componentes na home nem no resto do site.
- **FR-009**: No topo da página (rolagem zero), a distância entre a base do cabeçalho e o kicker de `/transparencia` é igual à de `/doar-livros` em 1440, 1024 e 390 px, tolerância de 1 px, com ou sem o cabeçalho grudado.
- **FR-010**: Em Equipe, "Nova pessoa" fica separada da tabela pelo mesmo padrão das seções seguintes de Configurações: pelo menos 32 px de vão, linha superior de 1 px marinho e 16 px de respiro interno.
- **FR-011**: Em Transparência do painel, "Novo lançamento" e cada bloco de mês usam esse mesmo padrão. "Contato" em Configurações continua sem linha acima.
- **FR-012**: Os números 32 px, 16 px e 1 px marinho existem numa regra só, compartilhada. Não se copiam os três valores em regras soltas.
- **FR-013**: O controle Sair do painel aponta para uma rota do próprio site, não para o endereço cru do logout do Access.
- **FR-014**: Em ambiente local e em preview, essa rota apaga o cookie de confirmação do painel e redireciona para a página inicial. A página final é 200. Não aparecem "Invalid Host header" nem 404, nem pelo IP da rede nem por localhost.
- **FR-015**: Em produção, a mesma rota leva ao logout do Access. A escolha depende só do ambiente já configurado. Nada de ambiente, binding ou segredo é editado no arquivo de deploy.
- **FR-016**: O atalho de desenvolvimento que reconhece a equipe sem Access continua só no ambiente local, e vale tanto para abrir o painel quanto para enviar formulários. Não se cria sessão nova.
- **FR-017**: O cookie de confirmação perde o prefixo rígido e a marca Secure somente quando o ambiente é local e o endereço é http, para que o navegador o guarde também fora de localhost. Em https e em produção (e em preview, mesmo http) permanecem prefixo rígido e Secure. HttpOnly, SameSite Lax e caminho `/` permanecem. Não se define domínio no cookie.
- **FR-018**: A leitura do cookie usa o nome emitido para aquele ambiente e aquele esquema. Sair apaga o nome em uso e também o outro nome, para não sobrar cookie velho.
- **FR-019**: Não se cria lista fixa de hosts. Se alguma checagem de origem existir, ela compara com o host da própria requisição.
- **FR-020**: A gravação das configurações numera os parâmetros de forma contígua, a partir do primeiro, e a quantidade de valores coincide com o maior índice. As gravações de equipe, transparência, livros e cães são conferidas; as que já coincidem não são renumeradas à toa.
- **FR-021**: Nenhum envio do painel recusado por confirmação inválida ou ausente devolve só a palavra Forbidden. A resposta é 403, página em português, um título, um link "Voltar e tentar de novo" para a página do painel de onde veio o envio, no visual do painel (topo marinho, fundo creme, um único título de página).
- **FR-022**: Salvar Configurações reenviando os mesmos valores, em localhost e em http fora de localhost no ambiente local, redireciona de volta para Configurações sem 403 e sem erro interno.
- **FR-023**: Carrosséis (setas, loop, foco marinho na estante e dourado no painel), demais páginas públicas e o restante do painel não regridem.
- **FR-024**: Cada história ganha teste automatizado não interativo: unidade para destino de Sair, atributos do cookie e numeração da gravação; ponta a ponta para o menu, as bordas, a folga da Transparência, as linhas do painel, Sair, o salvamento nos dois hosts e a página 403.
- **FR-025**: Páginas alteradas continuam com idioma português, um título principal, foco visível e sem violação grave de acessibilidade automatizada.
- **FR-026**: Não se alteram manifesto de dependências, arquivos de trava, fluxos de integração, arquivo de deploy nem segredos. Não se imprime senha, e-mail de atalho nem arquivo de variáveis locais.

### Key Entities

- **Cabeçalho público**: faixa azul, menu e botões. De 1024 px em diante gruda no topo. O Pix do menu principal é botão primário só nessa faixa de largura.
- **Cards de Como doar**: cinco regiões da página `/doar-livros` que passam a compartilhar a espessura de borda de 2 px.
- **Kicker de Transparência**: a linha "Prestação de contas" cuja distância até o cabeçalho deve igualar a de "Doe livros" em Como doar.
- **Seção seguinte do painel**: título com linha superior e respiro, o mesmo padrão já visto entre Contato, Pix e Doação de livros.
- **Saída do painel**: ação que, fora de produção, encerra no início do site e, em produção, no logout do Access.
- **Cookie de confirmação**: valor que o formulário do painel reenvia. Em http local o navegador precisa poder guardá-lo fora de localhost. Em https e em produção ele continua o mais restrito que o navegador permite.
- **Configurações do site**: o registro único gravado pelo formulário. A gravação precisa receber exatamente os valores que declara.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 1440 e 1024 px, depois de rolar cerca de 800 px, o topo do cabeçalho está a no máximo 1 px do topo da janela e o cabeçalho continua visível.
- **SC-002**: Em 1440 e 1024 px, "Doe via PIX" do menu está à esquerda de "Quero doar livros", com no máximo 32 px entre eles, o mesmo estilo primário, e a faixa azul tem zero links com esse nome. Em 390 px, o menu aberto tem exatamente um.
- **SC-003**: Nos cinco cards de `/doar-livros`, a borda superior medida é 2 px em 1440, 1024 e 390 px.
- **SC-004**: A folga cabeçalho → kicker de `/transparencia` e de `/doar-livros` difere no máximo 1 px em 1440, 1024 e 390 px, no topo da página.
- **SC-005**: "Nova pessoa", "Novo lançamento" e o primeiro mês do painel têm linha superior de 1 px na cor marinho do site e vão de pelo menos 32 px até o bloco anterior.
- **SC-006**: No preview local, Sair pelo IP da rede e por localhost termina na página inicial (200), sem "Invalid Host header" e sem 404. Em produção o destino do fluxo é o logout do Access.
- **SC-007**: Salvar Configurações sem editar funciona por localhost e por http fora de localhost no ambiente local (volta para Configurações). Confirmação inválida produz a página em português com status recusado, e o corpo não é só "Forbidden".
- **SC-008**: A home não ganha rolagem horizontal nas quatro larguras, e os testes já existentes de carrossel e de contraste do botão Sair continuam passando, com o atalho de Sair atualizado para a rota do site.

## Assumptions

- A base de trabalho é a branch `010-carrossel-setas-loop` no commit `fce5bec`, não a `main`. O pedido do Felipe é empilhar esta tarefa em cima do carrossel ainda não mergeado, para o PR já aberto continuar limpo.
- A stack, os scripts de qualidade e o desenho Opção A já existem. Esta tarefa não escolhe framework nem acrescenta dependência.
- "Preview 4400" do enunciado é o `wrangler dev` local (ambiente `local`). O ambiente nomeado `preview` não tem Access na frente, então Sair também vai para a página inicial, mas o atalho de desenvolvimento continua recusado nesse ambiente, como os testes atuais já exigem.
- A espessura única de 2 px é a que passos e recusa já usam. O megafone de 3 px e o card de 1,5 px mudam só dentro de `/doar-livros`. A emenda visual fica no texto da design-spec; os PNG de referência e o `frontend.json` não são redesenhados, no mesmo espírito das emendas anteriores.
- A folga de referência em Como doar é a já declarada nessa página (48 px no bloco do conteúdo). Transparência pública passa a usar o mesmo mecanismo de classe, no lugar do estilo inline.
- Não há, no código atual, checagem de Origin com host fixo. A tarefa não cria uma.
- Livros, cães e equipe já numeram os parâmetros de forma que o maior índice coincide com a quantidade de valores. Só a gravação de configurações está furada (índices a partir do segundo, até o décimo quinto, com catorze valores).
- O seed usado pelos testes de ponta a ponta já publica os textos de doação e dois meses de transparência. Não se altera esse seed para fazer o teste passar.
- Screenshots pedidos no enunciado são evidência do ciclo, fora do repositório do site.
