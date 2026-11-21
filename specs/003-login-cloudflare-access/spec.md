# Feature Specification: Login do painel via Cloudflare Access

**Feature Branch**: `003-login-cloudflare-access`

**Created**: 2026-11-21

**Status**: Draft

**Input**: User description: "O acesso ao painel /admin deixa de usar e-mail e senha e passa a usar Cloudflare Access com login Google. Motivo: no plano gratuito do hospedeiro o processamento por visita é curto demais para a verificação lenta de senha atual, que pode derrubar o login. Aprovaram esta mudança em 21/11/2026."

## Clarifications

### Session 2026-11-21

Respostas decididas pelo analista neste ciclo (não havia pessoa disponível para escolher). Cada uma já está refletida nos requisitos e nas premissas.

- Q: A prova de acesso inválida e a conta Google que não está na equipe mostram a mesma frase? → A: Não. Prova ausente, inválida, expirada ou portão sem configuração mostra sempre a mesma frase genérica, sem causa. Prova válida cujo e-mail não está ativo na equipe mostra outra frase, clara, e essa frase é a mesma para e-mail desconhecido e para e-mail inativo (FR-004, FR-005).
- Q: O atalho do computador de desenvolvimento dispensa a lista de membros? → A: Não. Ele só substitui a prova do portão. O e-mail ainda precisa estar ativo na equipe (FR-012).
- Q: Quem foi desativado pode voltar a entrar sem um cadastro novo? → A: Sim. Reativar continua no painel. Remover apaga o registro, pede confirmação e também recusa apagar o último membro ativo (FR-008, FR-009).
- Q: O nome exibido vem da conta Google ou do cadastro da equipe? → A: Do cadastro. O topo do painel continua mostrando o e-mail, como o desenho já pede (FR-007, FR-010).
- Q: Sair ou abrir o painel grava uma linha no histórico? → A: Não. O botão Sair só leva ao logout do portão. O histórico segue registrando alterações de dados, e a autoria é o e-mail da conta que entrou (FR-011, FR-014).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Entrar no painel com a conta Google (Priority: P1)

Uma pessoa da equipe abre o painel. O portão de acesso (Cloudflare Access) pede a conta Google. Se essa conta já foi cadastrada e está ativa, a pessoa vê o painel e continua publicando livros, cães e o restante, sem digitar senha do site. Cada visita ao painel é conferida de novo. Não existe sessão própria do site nem tela de e-mail e senha.

**Why this priority**: Sem um jeito de entrar, a equipe não atualiza o sebo. A senha atual arrisca falhar no plano gratuito do hospedeiro.

**Independent Test**: Com a primeira pessoa já criada pela operação de setup e o portão reconhecendo a conta Google dela, abrir o painel, ver o e-mail no topo e publicar um livro. Confirmar que não existe campo de senha.

**Acceptance Scenarios**:

1. **Given** a primeira pessoa já preparada pela operação de setup e o portão reconhecendo a conta Google dela, **When** ela abre o painel, **Then** entra sem digitar senha do site e vê o próprio e-mail no topo.
2. **Given** a pessoa está no painel, **When** ela procura campo de senha, senha temporária ou troca obrigatória de senha, **Then** nenhum desses existe.
3. **Given** a pessoa encerra pelo botão Sair, **When** o botão é acionado, **Then** o navegador vai para o logout do portão (`/cdn-cgi/access/logout`) e uma nova visita ao painel depende de o portão reconhecer a conta de novo.
4. **Given** a pessoa autenticada grava, altera ou apaga um dado, **When** o pedido não vem do formulário do próprio painel, **Then** a alteração não acontece.

---

### User Story 2 - Recusar quem não pode entrar (Priority: P1)

Quem chega ao painel sem uma prova de acesso aceitável vê uma recusa genérica, sempre com as mesmas palavras, sem pista do que falhou. Quem tem uma prova válida, mas o e-mail não está ativo na equipe, vê uma recusa clara em português. Nos dois casos o painel não abre e nada é alterado.

**Why this priority**: O painel guarda a chave PIX, os textos e o acervo. A recusa errada ou falante demais vaza informação ou tranca a equipe.

**Independent Test**: Repetir entradas com prova ausente, prova inválida, prova expirada e portão sem configuração e ler a mesma frase genérica. Repetir com prova válida para um e-mail inativo e para um e-mail que nunca foi cadastrado e ler a mesma frase clara. Confirmar que o painel não mudou nenhum dado.

**Acceptance Scenarios**:

1. **Given** prova ausente, inválida, expirada ou portão sem a configuração necessária, **When** a pessoa abre qualquer endereço do painel, **Then** vê o título "Acesso negado" e a frase "Não foi possível confirmar o seu acesso.", e a página não diz qual dessas causas ocorreu.
2. **Given** uma prova válida de um e-mail que não está na equipe ou que está inativo, **When** a pessoa abre o painel, **Then** vê o título "Acesso negado" e a frase "Esta conta Google não está autorizada a usar o painel."
3. **Given** qualquer uma dessas recusas, **When** a pessoa tenta gravar algo no painel, **Then** nada é gravado.
4. **Given** a tela de acesso negado no computador e no celular, **When** a pessoa a compara com o pôster vintage, **Then** reconhece o cartão central creme, o título em caixa-alta e a mesma paleta do restante do site, sem formulário de senha.

---

### User Story 3 - Cuidar da equipe sem senha (Priority: P1)

Quem já entrou adiciona outra pessoa só com nome e e-mail da conta Google, desativa, reativa ou remove. Não dá para desativar nem remover a última pessoa ativa, nem quando ela tenta fazer isso consigo mesma. A primeira pessoa não nasce numa página aberta do site.

**Why this priority**: A equipe precisa incluir e tirar gente sem senha e sem depender de uma página pública de cadastro.

**Independent Test**: Com duas pessoas ativas, a primeira cria a segunda só com nome e e-mail; a segunda entra com a conta Google. A primeira não consegue se desativar nem se remover se for a única ativa. Remover pede confirmação.

**Acceptance Scenarios**:

1. **Given** nenhuma pessoa cadastrada, **When** alguém abre o painel, **Then** não existe página pública para criar a primeira conta.
2. **Given** uma pessoa autenticada, **When** ela informa nome e e-mail de uma conta Google ainda não cadastrada, **Then** essa conta passa a poder entrar e não existe cadastro aberto ao público.
3. **Given** nome curto demais, longo demais ou e-mail inválido ou repetido, **When** ela tenta adicionar, **Then** o painel recusa e explica em português, sem criar a pessoa.
4. **Given** duas ou mais pessoas ativas, **When** uma desativa ou remove a outra, **Then** a pessoa afetada perde o acesso na próxima visita e a que ficou continua entrando.
5. **Given** uma única pessoa ativa, **When** ela tenta desativar ou remover a si mesma, **Then** a operação é recusada, ela continua ativa e ainda consegue entrar.
6. **Given** uma pessoa inativa e pelo menos uma ativa, **When** alguém reativa a inativa, **Then** a conta Google dela volta a abrir o painel.
7. **Given** a pessoa pede para remover alguém, **When** ela ainda não confirmou, **Then** o registro continua; após confirmar, o registro some, salvo se for o último ativo.

---

### User Story 4 - Privacidade e autoria (Priority: P2)

O aviso de privacidade conta que a equipe entra com a conta Google pelo Cloudflare Access e que o site guarda nome e e-mail dessas pessoas. O histórico de alterações mostra o e-mail de quem fez a mudança.

**Why this priority**: A visitante precisa entender os dados da equipe, e a equipe precisa saber quem alterou o acervo. Isso não bloqueia o primeiro acesso.

**Independent Test**: Abrir a privacidade e ler a menção à conta Google, ao Cloudflare Access e a nome e e-mail. Entrar no painel, alterar um dado público e ver o próprio e-mail no histórico.

**Acceptance Scenarios**:

1. **Given** a página de privacidade, **When** a visitante a lê, **Then** o texto diz que a equipe entra com a conta Google por meio do Cloudflare Access e que isso envolve o nome e o e-mail das pessoas da equipe, que a visitante não é cadastrada e como falar com a equipe.
2. **Given** uma alteração de livro, cão, transparência, dado público ou membro, **When** ela é concluída, **Then** o histórico guarda o e-mail da conta que entrou, o que foi feito e quando.
3. **Given** a pessoa só abriu o painel ou saiu, **When** ela consulta o histórico, **Then** essa visita sozinha não criou uma linha nova.

---

### User Story 5 - Atalho só no computador local (Priority: P2)

Quem desenvolve o site, no próprio computador, pode indicar um e-mail que substitui a prova do portão, para trabalhar e para os testes automáticos. Em prévia e em produção esse atalho não existe: a mesma indicação é ignorada.

**Why this priority**: Os testes e o trabalho local precisam abrir o painel sem o portão real. O atalho não pode virar uma porta nos ambientes publicados.

**Independent Test**: No ambiente local, com o e-mail do atalho ativo na equipe, abrir o painel sem prova do portão. Repetir a mesma indicação com o ambiente marcado como prévia e como produção e confirmar que o painel não abre.

**Acceptance Scenarios**:

1. **Given** o ambiente local e um e-mail de atalho que está ativo na equipe, **When** a pessoa abre o painel sem prova do portão, **Then** entra como essa pessoa.
2. **Given** o ambiente local e um e-mail de atalho que não está ativo, **When** a pessoa abre o painel, **Then** vê a frase clara de não autorização.
3. **Given** o ambiente de prévia ou de produção, mesmo com o e-mail de atalho preenchido, **When** a pessoa abre o painel sem prova válida, **Then** vê a frase genérica e o atalho não é usado.
4. **Given** o ambiente local e uma visita que pede para ignorar o atalho, **When** não há prova válida, **Then** o painel não abre. Esse pedido nunca concede acesso e é ignorado fora do ambiente local.

---

### Edge Cases

- Prova válida sem e-mail identificável: tratar como prova inválida (frase genérica), não como "conta não autorizada".
- E-mail da prova e e-mail cadastrado com diferença só de maiúsculas ou espaços nas pontas: considerar a mesma conta.
- Duas pessoas ativas editam o mesmo livro: a última gravação confirmada prevalece, como na v1.
- A pessoa perde a conta Google e é a única da equipe: não há redefinição no site. Quem administra o site refaz a operação de setup, fora de qualquer página.
- Configuração do portão ausente, incompleta ou com formato que não é o domínio do time: frase genérica, sem mostrar o valor configurado.
- Prova que ainda não vale ou que já venceu: frase genérica.
- Pedido de gravação vindo de outro site: não grava, mesmo com a pessoa reconhecida.
- Visitante da parte pública: não vê o painel no menu e não precisa de conta Google para catálogo, doação ou reserva.
- Última pessoa ativa tenta se remover pela página de confirmação: a confirmação não apaga.
- Remover uma pessoa inativa enquanto existe outra ativa: permitido.
- Atalho local e prova válida ao mesmo tempo, no ambiente local: vale o e-mail do atalho, para os testes não dependerem de uma prova real. Fora do local, o atalho não existe e só a prova vale.
- Textos de exemplo do desenho e o contraste continuam os da v1 e da fidelidade visual já aceita. Esta feature não redesenha a home nem o catálogo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O painel deixa de oferecer entrada por e-mail e senha. Não há senha armazenada, senha temporária, troca obrigatória de senha, bloqueio por tentativas nem tela de login com esses campos.
- **FR-002**: A equipe entra com a conta Google por meio do Cloudflare Access. Não há cadastro público. A primeira pessoa nasce de uma operação de setup feita por quem administra o site, uma vez por ambiente, fora de qualquer página do site.
- **FR-003**: Toda visita a qualquer endereço do painel confere de novo a prova de acesso daquela visita. O site não mantém sessão própria da equipe. Uma prova que deixou de ser aceita não abre o painel.
- **FR-004**: Prova ausente, inválida, expirada ou portão sem configuração utilizável resulta em recusa genérica. O título visível é "Acesso negado" e a frase é exatamente "Não foi possível confirmar o seu acesso." A página não revela causa, nome de campo da prova, valor de configuração nem detalhe interno. Nada no painel é alterado.
- **FR-005**: Prova válida cujo e-mail não pertence a uma pessoa ativa resulta em recusa clara. O título visível é "Acesso negado" e a frase é exatamente "Esta conta Google não está autorizada a usar o painel." A frase é a mesma quando o e-mail nunca foi cadastrado e quando está inativo. A página não repete o e-mail.
- **FR-006**: As duas recusas usam o cartão já definido para a entrada da equipe no desenho Pôster vintage (cartão central, creme claro, borda marinho, canto arredondado, marca, um único título principal), sem campos de formulário. Há um link "Voltar ao início" para a página inicial pública. O painel autenticado permanece como já especificado na fidelidade visual.
- **FR-007**: Uma pessoa ativa é nome, e-mail único da conta Google e a indicação de ativa ou inativa. O e-mail é comparado sem diferenciar maiúsculas. O topo do painel mostra o e-mail cadastrado.
- **FR-008**: Qualquer pessoa ativa pode adicionar outra (nome e e-mail, sem senha), desativar, reativar ou remover. Nome precisa ter de 2 a 80 caracteres. E-mail inválido ou repetido é recusado com explicação em português. Não existe página pública de convite.
- **FR-009**: O sistema recusa desativar ou remover a última pessoa ativa, inclusive quando ela tenta fazer isso consigo mesma. As frases são "Não é possível desativar o último acesso ativo." e "Não é possível remover o último acesso ativo." Remover exige confirmação explícita antes de apagar. Reativar uma pessoa inativa é permitido.
- **FR-010**: O nome guardado é o que a equipe digitou ao adicionar a pessoa. A entrada pelo Google não substitui esse nome.
- **FR-011**: O botão Sair do painel leva a `/cdn-cgi/access/logout`. O site não encerra uma sessão própria porque ela não existe.
- **FR-012**: No ambiente local, uma configuração do computador pode indicar um e-mail que substitui a prova do portão. Esse atalho só funciona quando o ambiente é local. Em prévia e em produção ele é ignorado, mesmo que a configuração esteja presente. O e-mail do atalho ainda precisa estar ativo na equipe; se não estiver, vale a recusa clara. Uma visita local pode pedir para ignorar o atalho; esse pedido só recusa o atalho, nunca abre o painel, e é ignorado fora do local.
- **FR-013**: Toda ação que grava, altera ou apaga dados continua recusando pedidos forjados a partir de outro site.
- **FR-014**: O histórico registra quem alterou o quê e quando, para livros, cães, transparência, dados públicos e membros. A autoria gravada é o e-mail da conta com a qual a pessoa entrou. Membros ativos podem ler o histórico dos últimos 24 meses. Só abrir o painel ou acionar Sair não cria linha de histórico.
- **FR-015**: Os únicos dados pessoais armazenados continuam sendo nome e e-mail dos membros da equipe. O site público não oferece formulário de nome, e-mail ou telefone da visitante nem cookies de rastreamento. Um cookie estritamente funcional, que só amarra o formulário do painel ao mesmo navegador para impedir pedido forjado, é permitido e não é cookie de rastreamento nem sessão de login.
- **FR-016**: O aviso de privacidade, em linguagem simples, diz que a equipe entra com a conta Google por meio do Cloudflare Access, que o site guarda nome e e-mail dessas pessoas, que a visitante não é cadastrada e como falar com a equipe.
- **FR-017**: A verificação da prova precisa caber com folga no limite curto de processamento do plano gratuito do hospedeiro. A feature não pede plano pago nem aumenta esse limite.
- **FR-018**: Páginas públicas, acessibilidade, SEO e o restante do comportamento da v1 que esta feature não cita permanecem como estão.

### Key Entities

- **Membro da equipe**: quem pode usar o painel. Atributos: nome, e-mail único da conta Google, ativo ou inativo. Não há segredo de senha nem marca de senha temporária. Só nome e e-mail são dados pessoais.
- **Prova de acesso**: reconhecimento, feito a cada visita, de que o portão aceitou a conta Google para este site e de que a prova ainda está no prazo. Não é um registro guardado pelo site.
- **Histórico**: quem fez qual alteração, em qual registro, e quando. A autoria é o e-mail da conta que entrou.
- **Atalho local**: e-mail indicado só no computador de desenvolvimento. Não é um membro extra e não existe em prévia nem em produção.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Uma pessoa já cadastrada e ativa entra no painel com a conta Google, sem digitar senha do site, e vê o próprio e-mail no topo.
- **SC-002**: Em 100% das tentativas testadas com prova ausente, inválida, expirada ou portão sem configuração, a frase visível é "Não foi possível confirmar o seu acesso." e a página não revela a causa.
- **SC-003**: Em 100% das tentativas testadas com prova válida e e-mail inativo ou desconhecido, a frase visível é "Esta conta Google não está autorizada a usar o painel."
- **SC-004**: Em 100% das tentativas de desativar ou remover a última pessoa ativa, a operação é recusada e essa pessoa ainda consegue entrar.
- **SC-005**: Em 100% das tentativas em prévia e em produção, o atalho local é ignorado e não abre o painel.
- **SC-006**: A tela de acesso negado e o painel passam em verificação automática de acessibilidade sem problemas graves ou críticos, cada uma com um único título principal, e usam só as cores e as famílias de letra do pôster vintage.
- **SC-007**: A página de privacidade menciona a conta Google, o Cloudflare Access e o nome e o e-mail da equipe.
- **SC-008**: Depois de uma alteração feita por uma pessoa autenticada, o histórico mostra o e-mail dessa conta como autoria.

## Assumptions

- O portão na frente do site é o Cloudflare Access e o provedor de identidade que o Felipe configura é o Google. O site confere a prova emitida por esse portão e a lista de membros. Não confere um segundo provedor. Se o portão for configurado com outro provedor, a lista de membros ainda barra quem não foi cadastrado; o texto de privacidade fala em Google porque essa é a decisão aprovada.
- O domínio do time é um hostname `nome.cloudflareaccess.com`, sem esquema e sem caminho. A prova só é aceita se tiver sido emitida por esse domínio, para este site, dentro do prazo, com assinatura do próprio portão. O site não busca chaves num endereço escolhido pela prova.
- `ACCESS_TEAM_DOMAIN` e `ACCESS_AUD` identificam o portão e este site. Não são segredos. Quem os coloca em prévia e em produção é o Felipe. O repositório só documenta os nomes. Esta feature não altera workflows, nem os blocos de ambiente, vínculos ou identificadores do arquivo de publicação do hospedeiro, nem configura o painel da Cloudflare.
- A operação de setup da primeira pessoa é um comando documentado no quickstart, executado uma vez por ambiente, fora do site. Não imprime segredo porque não há senha. Rodar de novo com o mesmo e-mail não duplica a pessoa.
- Se a única pessoa perder a conta Google, a recuperação é a mesma classe de operação, fora do site, feita por quem administra o site. Não há e-mail automático de redefinição.
- O plano gratuito do hospedeiro interrompe a visita quando o processamento passa de 10 ms. Esperar rede ou o banco não entra nessa conta. A verificação lenta de senha sai por esse motivo. A substituição não aumenta o limite e não adiciona biblioteca pesada de criptografia.
- O atalho local chama-se, na configuração do computador, `ACCESS_DEV_BYPASS_EMAIL`. O pedido local para ignorá-lo viaja no cabeçalho `x-cq-ignorar-bypass: 1`. Os testes de ponta a ponta do harness usam o atalho. O cabeçalho existe para a suíte enxergar a recusa genérica sem desligar o atalho do servidor inteiro.
- Fuso, histórico de 24 meses, confirmação antes de excluir e a regra da última gravação permanecem os da v1.
- O desenho de referência continua a opção A "Pôster vintage". A tela de acesso negado reutiliza o cartão que a design-spec descrevia para o login. Não há quadro novo no Figma. O painel não muda de estrutura: topo marinho, e-mail, Sair, navegação e conteúdo creme.
- Há uma folga de 60 segundos na comparação do prazo da prova, para um relógio ligeiramente adiantado ou atrasado não derrubar uma visita válida. Fora dessa folga, prova vencida ou ainda não válida é recusada com a frase genérica.
- No ambiente local, se o atalho estiver preenchido, ele prevalece sobre uma prova que também tenha vindo na visita. Fora do local isso não acontece.
- Volume segue a v1: menos de 10 membros.

## Out of Scope

- Configurar Cloudflare Access, Zero Trust, Google como provedor, DNS, domínio ou segredos no painel da Cloudflare.
- Alterar workflows de integração contínua, ou os blocos de ambiente, vínculos e identificadores do arquivo de publicação.
- Subir o limite de processamento ou migrar para o plano pago.
- Conta de visitante, outros provedores de login além do Google no portão, e autenticação de dois fatores própria do site.
- Redesenhar a home, o catálogo ou as páginas públicas, salvo o texto de privacidade.

## Constituição

Nenhum princípio de I a VII é violado. Não se propõe emenda à constituição.

Desvio operacional aprovado no enunciado CQ-005, e só nesta feature: a branch `003-login-cloudflare-access` nasce de `002-fidelidade-figma`, que já contém a `main`. A constituição continua pedindo que features futuras nasçam da `main` atualizada quando ela já tiver o trabalho anterior. Não se altera o texto da constituição.

A troca de senha por prova do portão atende o princípio de segurança (sem segredo novo no repositório, entrada externa conferida, dependência a menos). O cookie funcional anti-forja não é cookie de rastreamento. O atalho local não existe fora do ambiente local.

## Emenda à spec 001

Esta feature substitui, na spec `specs/001-site-v1/spec.md`, o sentido de FR-022, FR-023, FR-024, FR-026, FR-027, FR-028, FR-029, FR-030, FR-031, SC-007 e das premissas de senha, sessão, bloqueio e senha temporária. SC-008 permanece no mérito (último membro ativo). Os identificadores antigos continuam na spec 001, com o texto novo, para o histórico não ficar com dois requisitos contraditórios. O contrato `specs/001-site-v1/contracts/auth.md` e o modelo de dados de admin da v1 ficam marcados como substituídos pelos artefatos desta feature.
