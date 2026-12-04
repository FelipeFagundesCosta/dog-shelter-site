# Feature Specification: Site v1 do Cão Quixote

**Feature Branch**: `001-site-v1`

**Created**: 2026-11-20

**Status**: Emendada em 2026-11-21 pela feature `003-login-cloudflare-access` (acesso da equipe por Cloudflare Access com conta Google). O parágrafo Input abaixo é o pedido original e fica como histórico.

**Input**: User description: "Site v1 do sebo solidário Cão Quixote: a venda de livros usados financia alimentação, castração, medicamentos e cuidados básicos de animais comunitários. Conteúdo público em português do Brasil (contato, como doar livros, catálogo com busca e filtros, cães ajudados, transparência mensal). Reserva de livro abre conversa no WhatsApp, sem pagamento online. Doação em dinheiro por chave PIX estática e QR Code. Painel interno com e-mail e senha para a equipe manter livros, cães, transparência, contato e outros admins. Identidade visual Pôster vintage."

## Clarifications

### Session 2026-11-20

Respostas decididas pelo analista neste ciclo (não havia pessoa disponível para escolher). Cada uma já está refletida nos requisitos e nas premissas.

- Q: O botão Reservar tira o livro da disponibilidade ou só abre o WhatsApp? → A: Só abre o WhatsApp com título, autor e código. O status só muda quando a equipe marca reservado, vendido ou disponível (FR-013, FR-014).
- Q: Livros já vendidos ou reservados continuam no catálogo? → A: Sim. A lista abre em "disponíveis" e a visitante pode incluir os demais (FR-009).
- Q: Como a equipe recupera a senha se o site não envia e-mail? → A: Outro membro define uma senha temporária com troca obrigatória. Se só houver um membro, a recuperação é a operação de setup, fora do site (FR-028). **Superada em 2026-11-21:** não há mais senha; ver a sessão abaixo.
- Q: WhatsApp, endereço, horário e PIX ficam gravados no site ou a equipe altera quando quiser? → A: A equipe altera no painel. Campo vazio não é preenchido com dado inventado (FR-004, FR-032).
- Q: Em quanto tempo a visitante vê um livro recém-marcado como reservado? → A: Em até 60 segundos, sem republicar o site (FR-015, SC-004).

### Session 2026-11-21

Emenda aprovada pelo Felipe (CQ-005). O detalhe novo está em `specs/003-login-cloudflare-access/spec.md`. Os identificadores abaixo mudam de sentido; o texto antigo de senha não vale mais.

- Q: A equipe continua entrando com e-mail e senha? → A: Não. Entra com a conta Google pelo Cloudflare Access. Senha, bloqueio por tentativas, senha temporária e sessão própria saem (FR-022, FR-023, FR-024, FR-026, FR-028).
- Q: Como fica a recusa de quem não pode entrar? → A: Prova inválida ou ausente mostra sempre "Não foi possível confirmar o seu acesso." Prova válida de e-mail inativo ou desconhecido mostra sempre "Esta conta Google não está autorizada a usar o painel." (FR-023, FR-026, SC-007).
- Q: O que acontece com o último membro e com o histórico? → A: Continua proibido desativar ou remover o último ativo. A autoria no histórico é o e-mail da conta Google. O aviso de privacidade passa a citar esse login (FR-027, FR-029, FR-030, FR-031, SC-008).

Emenda da feature `004-ajustes-visuais-adocao`, no mesmo dia, sem reabrir o acesso:

- Q: O modelo do cão ganha algum dado novo? → A: Sim. A marca "disponível para adoção", desligada por padrão. A etiqueta pública e o quarto número da home usam só cães publicados com a marca ligada. A categoria de gasto Castração e a frase de financiamento (alimentação, castração, medicamentos e cuidados) permanecem (FR-002, FR-041). Superada em 2026-11-21 só no nome público da categoria: ver a emenda 005 abaixo. A frase de financiamento não muda.

Emenda da feature `005-gastos-medicos`, no mesmo dia, só no nome público da categoria de gasto:

- Q: A categoria que a pessoa lia como "Castração" continua com esse nome? → A: Não. O nome público passa a "Gastos médicos" nas barras, no seletor do painel, no relatório mensal e no exemplo da suíte que usava esse nome como título de lançamento. O item de gasto continua existindo, com o mesmo código já gravado (`castracao`); não se recria a tabela. A frase de financiamento (alimentação, castração, medicamentos e cuidados) e as histórias de cães não mudam. "Castrações pagas" continua fora. O detalhe está em `specs/005-gastos-medicos/spec.md` (FR-017, FR-041).

Emenda da feature `006-adocao`, no mesmo dia. O menu ganha a área de adoção e o terceiro número da home muda de rótulo. Não se cria espécie nova.

- Q: A visitante alcança uma lista só de quem está disponível para adoção? → A: Sim. Pelo menu, no item Adoção (`/adocao`), e por uma seção na home quando houver alguém. A lista geral de cães ajudados continua. O terceiro cartão passa a se chamar "animais ajudados" e continua contando todos os publicados. "Animais para adoção" não muda de conta (FR-003, FR-041). O detalhe está em `specs/006-adocao/spec.md`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Conhecer o sebo e falar com a equipe (Priority: P1)

Uma pessoa chega ao site, entende em poucos segundos que o Cão Quixote é um sebo solidário e encontra um jeito de falar com a equipe: WhatsApp, Instagram, e-mail, endereço e horário. O site está em português do Brasil, funciona no celular e no computador e segue a identidade de pôster vintage (creme, azul-marinho, laranja queimado, títulos grandes, cão lendo e caixa de chamada com megafone).

**Why this priority**: Sem identidade e contato o restante do site não gera doação nem reserva. É a porta de entrada e já entrega valor sozinha.

**Independent Test**: Abrir a página inicial e a página de contato com o painel ainda vazio de livros e confirmar que a proposta, os caminhos principais e os dados de contato cadastrados aparecem, e que nenhum dado de contato é inventado.

**Acceptance Scenarios**:

1. **Given** a página inicial, **When** a visitante a abre, **Then** ela vê o nome Cão Quixote, a frase de que a venda de livros usados financia alimentação, castração, medicamentos e cuidados básicos de animais comunitários, a ilustração do cão lendo e caminhos para catálogo, doar livros, doar dinheiro, cães ajudados, adoção, transparência e contato. Emenda 2026-11-21 (006): adoção entra no menu.
2. **Given** dados de contato cadastrados, **When** a visitante abre o contato, **Then** vê WhatsApp, Instagram, e-mail, endereço e horário, cada um acionável quando for link (WhatsApp, Instagram, e-mail).
3. **Given** um campo de contato ainda não cadastrado, **When** a visitante abre o contato, **Then** esse campo não mostra telefone, endereço ou chave fictícios; indica que a informação ainda não foi informada.
4. **Given** qualquer página pública, **When** a visitante usa apenas o teclado, **Then** alcança o conteúdo principal, os links do menu e o contato, com foco visível.
5. **Given** a página inicial no celular e no computador, **When** a visitante a compara com o pôster vintage escolhido, **Then** reconhece a mesma paleta, as mesmas famílias de letra e a organização de pôster (títulos em caixa-alta, filetes, marca-texto e caixa de chamada).

---

### User Story 2 - Achar um livro e reservar pelo WhatsApp (Priority: P1)

A visitante percorre o catálogo, busca por título, autor ou gênero, filtra por conservação, faixa de preço e disponibilidade, abre a ficha do livro e, se ele estiver disponível, toca em Reservar. O WhatsApp abre com uma mensagem já escrita contendo título, autor e código do livro. Reservar não tira o livro do balcão: só a equipe muda o status.

**Why this priority**: É o caminho que transforma o acervo em renda para os animais, e não depende de pagamento no site.

**Independent Test**: Com um acervo de exemplo já publicado (sem usar o painel nesta prova), buscar um título, filtrar, abrir a ficha, acionar Reservar e conferir a mensagem. Repetir com livro reservado e com livro vendido e confirmar que não há botão Reservar.

**Acceptance Scenarios**:

1. **Given** livros publicados, **When** a visitante abre o catálogo, **Then** vê, para cada livro, capa ou alternativa textual, título, autor, gênero, estado de conservação, preço em reais e status (disponível, reservado ou vendido), começando pelos disponíveis.
2. **Given** um termo com ou sem acento e em qualquer combinação de maiúsculas, **When** a visitante busca, **Then** o resultado inclui livros cujo título, autor ou gênero contém o termo, e a busca fica no endereço da página para poder ser compartilhada.
3. **Given** filtros de conservação, preço mínimo, preço máximo e disponibilidade, **When** a visitante aplica um ou mais, **Then** a lista mostra só os livros que atendem a todos ao mesmo tempo, e os filtros também ficam no endereço da página.
4. **Given** mais de 24 livros no resultado, **When** a visitante avança a página, **Then** vê até 24 livros por página, com indicação da página atual.
5. **Given** um livro disponível e o WhatsApp da equipe cadastrado, **When** a visitante aciona Reservar, **Then** abre uma conversa no WhatsApp com a mensagem em português contendo o título, o autor e o código do livro, e o status do livro permanece o mesmo.
6. **Given** um livro reservado ou vendido, **When** a visitante abre a ficha, **Then** o status está visível e não existe ação de reservar.
7. **Given** uma busca ou filtro sem resultados, **When** a lista fica vazia, **Then** a visitante vê uma mensagem clara e um jeito de limpar a busca e os filtros.
8. **Given** o WhatsApp da equipe ainda não cadastrado, **When** a visitante abre um livro disponível, **Then** Reservar não abre conversa com número inventado e explica que a reserva ainda não está disponível.

---

### User Story 3 - Equipe mantém o catálogo (Priority: P1)

Uma pessoa da equipe entra no painel com a conta Google, pelo Cloudflare Access, publica um livro com capa, corrige os dados, troca o status entre disponível, reservado e vendido e, se precisar, exclui o livro. Quem o portão não reconhece, ou cujo e-mail não está ativo na equipe, não acessa o painel nem altera nada. Não há senha do site.

**Why this priority**: Sem a equipe conseguir atualizar o acervo, o catálogo público fica parado e a reserva perde a confiança.

**Independent Test**: Criar o primeiro acesso por fora do site, entrar com a conta Google já cadastrada, publicar um livro, vê-lo no catálogo, marcá-lo como reservado e confirmar que um novo visitante vê o status atualizado em até 60 segundos. Sair pelo botão do portão e confirmar que uma nova visita depende de o portão reconhecer a conta de novo.

**Acceptance Scenarios**:

1. **Given** nenhuma conta criada, **When** uma pessoa abre o endereço do painel, **Then** não consegue se cadastrar sozinha nem criar a primeira conta por uma página pública.
2. **Given** a primeira conta já preparada pela operação de setup e o portão reconhecendo a conta Google dela, **When** a pessoa abre o painel, **Then** entra sem digitar senha do site.
3. **Given** prova de acesso ausente, inválida, expirada ou portão sem configuração, **When** a pessoa tenta abrir o painel, **Then** vê "Não foi possível confirmar o seu acesso." e a página não diz a causa.
4. **Given** prova válida de um e-mail que não está ativo na equipe, **When** a pessoa tenta abrir o painel, **Then** vê "Esta conta Google não está autorizada a usar o painel.", igual para e-mail desconhecido e para e-mail inativo.
5. **Given** a pessoa autenticada, **When** ela inclui um livro com título, autor, gênero, conservação, preço e capa e o marca como publicado, **Then** o livro aparece no catálogo público com um código único no formato CQ- seguido de número, que não é reaproveitado se o livro for excluído.
6. **Given** um livro publicado, **When** a pessoa muda o status para reservado, vendido ou de volta para disponível, **Then** um visitante que abre o catálogo de novo vê o novo status em até 60 segundos, sem precisar de uma republicação do site.
7. **Given** um livro em rascunho (não publicado), **When** um visitante abre o catálogo, **Then** esse livro não aparece.
8. **Given** a pessoa pede para excluir um livro, **When** ela ainda não confirmou, **Then** nada é apagado; após confirmar, o livro some do catálogo e do painel.
9. **Given** a pessoa aciona Sair, **When** ela tenta usar o painel de novo sem o portão reconhecer a conta, **Then** não entra. O site não mantém sessão própria de 12 horas.
10. **Given** uma pessoa sem prova aceitável ou sem e-mail ativo, **When** ela tenta abrir ou alterar qualquer endereço do painel, **Then** vê a recusa correspondente e nenhuma alteração acontece.

---

### User Story 4 - Saber como doar livros (Priority: P2)

A visitante lê o passo a passo para doar livros, o que é aceito, o que não é aceito e onde ou como entregar.

**Why this priority**: A doação de livros alimenta o sebo, mas o site já explica a causa e vende o que já existe sem esta página. Por isso vem depois do catálogo.

**Independent Test**: Abrir a página de doação de livros e conferir os quatro blocos (passos, aceitos, recusados, entrega) com o texto cadastrado pela equipe.

**Acceptance Scenarios**:

1. **Given** o texto de doação cadastrado, **When** a visitante abre a página, **Then** vê os passos numerados, a lista do que é aceito, a lista do que não é aceito e as orientações de entrega.
2. **Given** o texto ainda não cadastrado, **When** a visitante abre a página, **Then** vê um aviso de que as orientações ainda serão publicadas, sem instruções inventadas.
3. **Given** a pessoa autenticada no painel, **When** ela edita esses textos e salva, **Then** a página pública passa a mostrar o texto novo em até 60 segundos.

---

### User Story 5 - Doar dinheiro com PIX (Priority: P2)

A visitante que quer contribuir em dinheiro vê a chave PIX e um QR Code que o aplicativo do banco consegue ler. Ela escolhe o valor no próprio banco. Não há pagamento dentro do site.

**Why this priority**: Completa a renda da causa, mas a reserva de livros já funciona sem ela.

**Independent Test**: Com uma chave PIX de teste cadastrada, abrir a página de doação em dinheiro, copiar a chave e ler o QR Code com um leitor de PIX de teste, confirmando que não há valor fixo embutido.

**Acceptance Scenarios**:

1. **Given** a chave PIX cadastrada, **When** a visitante abre a doação em dinheiro, **Then** vê a chave por extenso, um botão para copiar e um QR Code correspondente, sem valor pré-definido.
2. **Given** a chave ainda não cadastrada, **When** a visitante abre a página, **Then** não vê chave nem QR inventados; vê que a doação por PIX ainda não está disponível.
3. **Given** qualquer página do site, **When** a visitante procura pagar um livro com cartão ou checkout, **Then** essa possibilidade não existe.

---

### User Story 6 - Ver os cães ajudados (Priority: P2)

A visitante vê os animais já apoiados, com foto, nome, história e o que a renda custeou. A equipe inclui, edita, oculta e exclui esses relatos.

**Why this priority**: Mostra o destino concreto da renda e sustenta a confiança, depois que o caminho de reserva já existe.

**Independent Test**: Publicar um cão no painel e abrir a lista e a página dele no site; ocultá-lo e confirmar que some da lista pública.

**Acceptance Scenarios**:

1. **Given** cães publicados, **When** a visitante abre a lista, **Then** vê foto ou alternativa textual, nome e um caminho para a história de cada um, na ordem definida pela equipe.
2. **Given** a página de um cão, **When** a visitante a abre, **Then** lê a história e o que foi custeado.
3. **Given** nenhum cão publicado, **When** a visitante abre a lista, **Then** vê um estado vazio compreensível, sem animais fictícios.
4. **Given** a pessoa autenticada, **When** ela cria, edita, oculta ou exclui (após confirmação) um cão com foto, **Then** a lista pública reflete a mudança em até 60 segundos.

---

### User Story 7 - Acompanhar a transparência do mês (Priority: P2)

A visitante vê, mês a mês, quanto entrou e para onde foi: alimentação, castração, medicamentos, cuidados básicos ou outros. A equipe lança os itens; o total exibido é a soma deles.

**Why this priority**: Prestação de contas é obrigatória para a confiança, e pode estrear assim que houver o primeiro mês lançado.

**Independent Test**: Lançar dois itens num mês, abrir a transparência pública e conferir o total e as categorias. Abrir um mês sem lançamento e confirmar que ele não aparece como se tivesse arrecadado zero.

**Acceptance Scenarios**:

1. **Given** um mês com itens lançados, **When** a visitante abre a transparência, **Then** vê o mês em português, o total arrecadado e cada destino com categoria, descrição e valor, do mês mais recente para o mais antigo.
2. **Given** itens de alimentação e de medicamento no mesmo mês, **When** a visitante lê o total, **Then** o total é exatamente a soma dos itens daquele mês.
3. **Given** um mês sem itens, **When** a visitante abre a transparência, **Then** esse mês não aparece com total zero.
4. **Given** a pessoa autenticada, **When** ela inclui, edita ou exclui um item, **Then** a página pública acompanha a mudança em até 60 segundos.
5. **Given** a página de transparência, **When** a visitante a lê, **Then** fica claro que os valores são informados manualmente pela equipe, não por um pagamento automático.

---

### User Story 8 - Cuidar da equipe, dos dados públicos e do histórico (Priority: P2)

Quem já entrou no painel atualiza contato, horário, PIX e textos de doação; adiciona outra pessoa da equipe com nome e e-mail da conta Google; desativa, reativa ou remove alguém, sem nunca desativar ou remover o último acesso ativo; e consulta quem alterou o quê e quando. Não há senha temporária.

**Why this priority**: Evita dependência de uma única pessoa e de um programador para mudar o WhatsApp ou a chave PIX, depois que o miolo do catálogo já funciona.

**Independent Test**: Com duas contas ativas, a primeira cria a segunda só com nome e e-mail, a segunda entra com a conta Google, e a primeira não consegue desativar a si mesma se for a única ativa. O histórico mostra as alterações com o e-mail de quem fez e o horário.

**Acceptance Scenarios**:

1. **Given** uma pessoa autenticada, **When** ela adiciona nome e e-mail de outra pessoa, **Then** a nova pessoa consegue entrar com a conta Google e não existe cadastro aberto ao público.
2. **Given** duas ou mais pessoas ativas, **When** uma desativa ou remove a outra, **Then** a pessoa removida perde o acesso nas próximas visitas e a que ficou continua entrando.
3. **Given** uma única pessoa ativa, **When** ela tenta desativar ou remover a si mesma, **Then** a operação é recusada e ela continua conseguindo entrar.
4. **Given** uma pessoa inativa, **When** outra pessoa da equipe a reativa, **Then** a conta Google dela volta a abrir o painel.
5. **Given** a única pessoa da equipe perde a conta Google, **When** se procura um e-mail automático de redefinição ou uma senha temporária, **Then** isso não existe; a recuperação é uma operação de quem administra o site, fora das páginas públicas.
6. **Given** qualquer inclusão, edição, exclusão, mudança de status, mudança de dados públicos ou mudança de equipe, **When** a ação é concluída, **Then** o histórico guarda o e-mail da conta que entrou, o que fez e quando, e uma pessoa autenticada consegue ler esse histórico.
7. **Given** um pedido para definir senha do site, **When** alguém procura essa ação no painel, **Then** ela não existe.

---

### Edge Cases

- Catálogo sem nenhum livro publicado: estado vazio com caminho para doar livros, sem livros de exemplo apresentados como reais.
- Livro publicado sem capa: a ficha mostra uma alternativa visual com o título, e o nome da imagem ausente não quebra a página.
- Arquivo de capa ou foto que não seja imagem JPEG, PNG ou WebP, ou que passe de 5 MB: a equipe vê o motivo da recusa e o registro anterior permanece.
- Preço abaixo de R$ 1,00, acima de R$ 9.999,99, vazio ou com texto: o painel não salva e aponta o campo.
- Dois membros editam o mesmo livro: a última gravação confirmada prevalece; não há edição simultânea.
- Código de livro excluído não volta a ser usado.
- Busca só com espaços ou com caracteres especiais: tratada como busca vazia, sem erro técnico exposto à visitante.
- Página de livro, cão ou mês inexistente: mensagem de não encontrado com caminho de volta, sem detalhes internos.
- Prova de acesso vencida no meio de um formulário: a alteração não é salva e a pessoa vê "Não foi possível confirmar o seu acesso."; o que ela tinha digitado pode se perder.
- Pedido de alteração vindo de outro site, sem a pessoa ter submetido o formulário do próprio painel: a alteração não acontece.
- Link de WhatsApp ou Instagram: abre fora do site e o texto acessível avisa isso.
- Visitante com ampliação de texto em 200%: o conteúdo continua legível, sem corte de botões essenciais.
- Mês de transparência com descrição longa: o texto quebra em vez de vazar para fora da página.
- Nome de cão repetido: as páginas continuam distintas.
- Campo de PIX com tipo incompatível com o valor (por exemplo e-mail sem @): o painel não salva.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O site público e o painel devem estar inteiramente em português do Brasil, incluindo rótulos, erros, datas por extenso, preços em reais (vírgula decimal, ponto de milhar) e o idioma declarado da página.
- **FR-002**: A página inicial deve apresentar o Cão Quixote como sebo solidário cuja venda de livros usados financia alimentação, castração, medicamentos e cuidados básicos de animais comunitários, com a ilustração do cão lendo e a caixa de chamada com megafone.
- **FR-003**: A visitante deve alcançar, a partir da página inicial e do menu, as áreas de catálogo, doação de livros, doação em dinheiro, cães ajudados, transparência e contato. A área da equipe não aparece nesse menu. Emenda 2026-11-21 (006): o menu também alcança a área de adoção em `/adocao`, só com publicados marcados como disponíveis. A área da equipe continua de fora.
- **FR-004**: O contato deve exibir WhatsApp, Instagram, e-mail, endereço e horário quando cadastrados. Cada dado ausente deve aparecer como ainda não informado, nunca com valor inventado.
- **FR-005**: A página de doação de livros deve mostrar o passo a passo, o que é aceito, o que não é aceito e onde ou como entregar, com texto editável pela equipe.
- **FR-006**: O catálogo público deve listar somente livros publicados, com capa ou alternativa textual, título, autor, gênero, estado de conservação, preço e status de venda.
- **FR-007**: Os estados de conservação permitidos são ótimo, bom, regular e gasto. Os status de venda permitidos são disponível, reservado e vendido.
- **FR-008**: A busca deve considerar título, autor e gênero, ignorando acentos e diferença entre maiúsculas e minúsculas, e o endereço da página deve refletir o termo para poder ser compartilhado.
- **FR-009**: Os filtros de conservação, faixa de preço (mínimo e máximo, inclusive) e disponibilidade devem poder ser combinados; todos os critérios escolhidos precisam ser atendidos ao mesmo tempo. O filtro inicial de disponibilidade é "disponível", com opção de ver reservados, vendidos ou todos.
- **FR-010**: Resultados do catálogo devem paginar de 24 em 24, com a página atual perceptível e alcançável sem depender só de um gesto de rolagem infinita.
- **FR-011**: Cada livro publicado deve ter uma página própria estável, identificada pelo código, com os mesmos dados da lista e a ação de reserva quando couber.
- **FR-012**: O sistema deve atribuir a cada livro um código único e visível no formato CQ- seguido de número. Códigos de livros excluídos não podem ser reutilizados.
- **FR-013**: O botão Reservar deve existir apenas para livro disponível quando o WhatsApp da equipe estiver cadastrado. Ele deve abrir o WhatsApp com mensagem em português já preenchida contendo título, autor e código. Reservar não muda o status do livro.
- **FR-014**: A equipe autenticada deve criar, editar, publicar, ocultar e excluir livros, inclusive a capa, e deve poder marcar disponível, reservado ou vendido em qualquer sentido.
- **FR-015**: Uma mudança feita pela equipe em livro, cão, transparência ou texto público deve aparecer para um novo visitante em até 60 segundos, sem republicar o site.
- **FR-016**: A lista de cães deve mostrar foto ou alternativa textual, nome, história e o que foi custeado, somente para relatos publicados, na ordem definida pela equipe. A equipe deve criar, editar, ocultar e excluir esses relatos, com foto.
- **FR-017**: A transparência deve agrupar os lançamentos por mês civil no fuso de Brasília, do mais recente ao mais antigo, com total igual à soma dos itens daquele mês. Categorias permitidas: alimentação, castração, medicamentos, cuidados básicos e outros. Mês sem itens não é exibido. A página deve dizer que os valores são lançados manualmente pela equipe. Emenda 2026-11-21 (005): o nome que a pessoa lê para a categoria antes chamada Castração é "Gastos médicos". O conjunto continua os mesmos cinco destinos, com o mesmo código `castracao` nessa categoria. Medicamentos não absorve essa categoria.
- **FR-018**: A doação em dinheiro deve mostrar a chave PIX cadastrada, permitir copiá-la e exibir um QR Code sem valor pré-definido, legível por aplicativos de banco. Não há pagamento dentro do site.
- **FR-019**: O preço de um livro deve ser no mínimo R$ 1,00 e no máximo R$ 9.999,99. O painel deve recusar valores fora dessa faixa.
- **FR-020**: Capas e fotos devem aceitar somente JPEG, PNG ou WebP de até 5 MB. Arquivo recusado não substitui a imagem anterior. Toda imagem informativa deve ter alternativa textual (título do livro ou nome do cão).
- **FR-021**: Excluir livro, cão, item de transparência ou membro da equipe deve exigir confirmação explícita.
- **FR-022**: O acesso da equipe é pela conta Google, por meio do Cloudflare Access. Não há senha do site, não há cadastro público e a primeira conta não pode ser criada por uma página aberta do site; ela nasce de uma operação de setup feita por quem administra o site, uma vez por ambiente. Emenda 2026-11-21: o texto anterior, que exigia e-mail e senha e proibia rede social, não vale mais.
- **FR-023**: O site não pede nem guarda senha. Prova de acesso ausente, inválida, expirada ou portão sem configuração utilizável mostra exatamente "Não foi possível confirmar o seu acesso." e não revela a causa. Emenda 2026-11-21: a regra antiga de 12 caracteres não vale mais.
- **FR-024**: O site não mantém sessão própria da equipe. Cada visita ao painel confere a prova de novo. O botão Sair leva a `/cdn-cgi/access/logout`. Uma pessoa sem prova aceitável, ou cujo e-mail não está ativo, não vê nem altera dados do painel. Emenda 2026-11-21: o prazo de 12 horas sem atividade não vale mais; o prazo é o da prova do portão.
- **FR-025**: Toda ação que grava, altera ou apaga dados deve recusar pedidos forjados a partir de outro site.
- **FR-026**: O site não conta tentativas de senha nem bloqueia e-mail por 15 minutos. Prova válida de e-mail desconhecido ou inativo mostra exatamente "Esta conta Google não está autorizada a usar o painel.", a mesma frase nos dois casos, sem repetir o e-mail. Emenda 2026-11-21: o bloqueio de 5 tentativas não vale mais.
- **FR-027**: Qualquer membro ativo deve poder adicionar outro membro (nome e e-mail da conta Google, sem senha), desativar, reativar ou remover outro membro. O sistema deve recusar desativar ou remover o último membro ativo, inclusive quando a pessoa tenta fazer isso consigo mesma. Remover exige confirmação.
- **FR-028**: Não há senha temporária, troca obrigatória de senha nem redefinição por e-mail. Se o único membro perder a conta Google, a recuperação é uma operação de quem administra o site, fora do site, da mesma classe da operação de setup. Emenda 2026-11-21: as regras de senha temporária de 72 horas não valem mais.
- **FR-029**: O painel deve registrar em histórico quem alterou o quê e quando, para livros, cães, transparência, dados públicos e membros. A autoria é o e-mail da conta Google com a qual a pessoa entrou. Membros autenticados podem ler esse histórico. O histórico cobre pelo menos os últimos 24 meses. Só abrir o painel ou acionar Sair não cria linha nova.
- **FR-030**: Os únicos dados pessoais armazenados são nome e e-mail dos membros da equipe. O site público não oferece formulário de nome, e-mail ou telefone da visitante, nem cookies de rastreamento. Um cookie funcional que só impede pedido forjado no painel é permitido e não é rastreamento nem sessão de login. O contato da visitante acontece pelo WhatsApp, Instagram ou e-mail já exibidos. A entrada da equipe usa a conta Google via Cloudflare Access; o site guarda o nome digitado pela equipe e o e-mail.
- **FR-031**: O site deve ter um aviso de privacidade em linguagem simples, dizendo que a equipe entra com a conta Google por meio do Cloudflare Access, que o site guarda nome e e-mail dessas pessoas, que a visitante não é cadastrada e como falar com a equipe.
- **FR-032**: A equipe deve poder editar, pelo painel, WhatsApp, Instagram, e-mail público, endereço, horário, chave PIX (com tipo), nome do recebedor, cidade do recebedor e os textos de doação de livros.
- **FR-033**: Páginas públicas devem ter título próprio, descrição e dados básicos para compartilhamento em redes. O painel não deve ser oferecido para indexação; as páginas públicas sim.
- **FR-034**: Cada página deve ter um único título principal, hierarquia de títulos, rótulos nos campos, foco visível e caminho por teclado. Links que abrem WhatsApp ou Instagram devem avisar que saem do site.
- **FR-035**: A identidade visual deve seguir a opção Pôster vintage: fundos creme `#F9E9C8`, creme claro `#FBF3E2` e papel `#F2DCB5`; textos e filetes em azul-marinho `#0F2A48`, painel `#16335C` ou boina `#284C7A`; chamada em laranja queimado `#D35013` somente com texto branco em negrito de tamanho suficiente para contraste; marca-texto pêssego `#F8CE99` e dourado `#EAA526` apenas como realce, nunca como texto sobre creme ou branco; laranja escuro `#B8460F` quando o laranja precisar sustentar texto menor. Títulos em Lilita One, caixa-alta; texto em Alegreya; rótulos e botões em Nunito. Ícones de contorno; pata preenchida como marca. As letras devem continuar legíveis enquanto carregam.
- **FR-036**: Estados vazios, erros de validação e página inexistente devem usar linguagem clara, em português, sem expor detalhe interno do sistema.
- **FR-037**: O site não oferece pagamento online, conta de comprador, carrinho, frete, vários idiomas nem newsletter.
- **FR-038**: A última gravação confirmada de um mesmo registro prevalece quando duas pessoas editam ao mesmo tempo.
- **FR-039**: Gênero é um texto curto escolhido pela equipe. O filtro de gênero lista os gêneros já usados em livros publicados, mais a opção de ver todos.
- **FR-040**: Endereço e horário são texto livre editável. A chave PIX deve ser coerente com o tipo escolhido (CPF, e-mail, telefone ou chave aleatória) antes de ser salva.
- **FR-041**: Emenda 2026-11-21. Cada cão tem a marca "disponível para adoção", desligada por padrão, editável no mesmo formulário de "Publicado". A etiqueta pública "Disponível para adoção" só aparece no cartão e na ficha quando o cão está publicado e com a marca ligada. O quarto número da home passa a ser "animais para adoção" e conta só esses cães. O terceiro número continua sendo todos os publicados. Emenda 2026-11-21 (006): o rótulo visível desse terceiro número é "animais ajudados", não "animais atendidos". A página `/adocao` e a seção da home listam só os publicados com a marca. A frase de que a venda financia alimentação, castração, medicamentos e cuidados (FR-002) não muda. A expressão "castrações pagas" não é usada. Superada em 2026-11-21 pela feature 005 só no nome público da categoria de gasto, que passa a "Gastos médicos" (FR-017). A categoria não é removida.

### Key Entities *(include if feature involves data)*

- **Livro**: exemplar à venda. Atributos: código único, título, autor, gênero, conservação, preço, status de venda, visibilidade (publicado ou oculto), capa, datas de criação e atualização. Um código nunca volta a ser usado.
- **Cão ajudado**: relato público de um animal. Atributos: nome, história, o que foi custeado, foto, visibilidade, ordem de exibição e, desde 2026-11-21, a marca "disponível para adoção" (desligada por padrão).
- **Lançamento de transparência**: um destino de dinheiro dentro de um mês. Atributos: ano, mês, categoria, descrição, valor. O total do mês é a soma dos lançamentos.
- **Membro da equipe**: quem acessa o painel. Atributos: nome, e-mail único da conta Google, ativo ou inativo. Não há senha. Só e-mail e nome são dados pessoais. Emenda 2026-11-21: senha irreversível e senha temporária pendente saíram.
- **Prova de acesso**: reconhecimento, a cada visita, feito pelo Cloudflare Access. O site não guarda sessão. Emenda 2026-11-21: a entidade Sessão deixou de existir.
- **Histórico**: quem fez qual alteração, em qual registro, e quando. A autoria é o e-mail da conta Google. Emenda 2026-11-21: a entidade Tentativa de entrada deixou de existir.
- **Dados públicos do site**: um único conjunto editável com WhatsApp, Instagram, e-mail, endereço, horário, PIX e textos de como doar livros.
- **Página pública**: início, contato, como doar livros, catálogo, ficha do livro, cães, ficha do cão, transparência, doação em dinheiro e privacidade.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em um catálogo de até 500 livros, uma visitante encontra um livro disponível pelo título e abre a ficha em menos de 1 minuto.
- **SC-002**: A partir da ficha de um livro disponível, a visitante chega ao WhatsApp com título, autor e código corretos em um único acionamento (Reservar).
- **SC-003**: Um membro já autenticado publica um livro completo, com capa, em menos de 3 minutos.
- **SC-004**: Depois que a equipe marca um livro como reservado, um visitante que abre a ficha de novo vê o status novo em até 60 segundos, em pelo menos 95% das verificações feitas em sequência.
- **SC-005**: Todas as páginas públicas, a tela de acesso negado e o painel passam em uma verificação automática de acessibilidade sem problemas graves ou críticos, e cada página tem um único título principal.
- **SC-006**: Cada página pública atinge nota mínima de 90 em desempenho, acessibilidade, boas práticas e SEO numa auditoria padrão de página web, em visualização de celular.
- **SC-007**: Em 100% das tentativas com prova ausente, inválida, expirada ou portão sem configuração, a frase é "Não foi possível confirmar o seu acesso." e a causa não aparece. Em 100% das tentativas com prova válida e e-mail inativo ou desconhecido, a frase é "Esta conta Google não está autorizada a usar o painel." Emenda 2026-11-21: o critério antigo, de uma só frase para e-mail inexistente e senha errada, não vale mais.
- **SC-008**: Em 100% das tentativas de desativar ou remover o último membro ativo, a operação é recusada e esse membro ainda consegue entrar.
- **SC-009**: Uma visitante lê o total de um mês e a lista de destinos sem criar conta e sem informar dados pessoais.
- **SC-010**: Nenhuma página pública apresenta formulário pedindo nome, e-mail ou telefone da visitante.
- **SC-011**: Texto corrido sobre creme, creme claro ou papel usa azul-marinho, painel ou boina e atinge contraste mínimo de 4,5:1. Texto branco sobre laranja queimado só aparece em negrito com tamanho de texto grande (pelo menos 19 px) e atinge pelo menos 3:1. Pêssego e dourado não são usados como cor de texto sobre fundo claro.
- **SC-012**: Com a chave PIX de teste cadastrada, um leitor de payload PIX reconhece a chave e não encontra valor fixo.

## Assumptions

- O botão Reservar apenas abre o WhatsApp. Quem marca o livro como reservado ou vendido é a equipe, depois da conversa. Isso evita reserva anônima duplicada e qualquer gravação feita por visitante.
- Livros vendidos e reservados continuam no acervo, para a visitante ver o movimento do sebo. A lista abre filtrada em disponíveis.
- Ainda não foram fornecidos número de WhatsApp, Instagram, e-mail público, endereço, horário, chave PIX, nome do recebedor, cidade, domínio final nem quem será a primeira pessoa da equipe. Esses dados são configuráveis. Até serem preenchidos, o site não inventa valores. A operação de setup da primeira conta é feita por quem administra o site, uma vez por ambiente, fora de qualquer página pública.
- Não há serviço de e-mail transacional. Não há redefinição de senha: a senha do site deixou de existir em 2026-11-21. Se o único membro perder a conta Google, a recuperação é a operação de setup, fora do site.
- Volume esperado no primeiro ano: até 500 livros, até 100 cães, até 36 meses de transparência e menos de 10 membros. Não é meta atender picos de grande portal.
- Um livro tem um gênero. A ordem padrão do catálogo é a de publicação, a mais recente primeiro. A ordem dos cães é a definida pela equipe.
- Preço mínimo de R$ 1,00 evita exemplar "à venda" sem valor. O teto de R$ 9.999,99 cobre o sebo sem abrir espaço para erro de digitação grosseiro.
- Fuso de Brasília para meses e horários exibidos. Emenda 2026-11-21: não há mais prazo de sessão, bloqueio por tentativas nem senha temporária para converter nesse fuso.
- A equipe entra com a conta Google pelo Cloudflare Access. O site confere a prova a cada visita e não oferece "continuar conectado".
- Não há pausa de 5 falhas nem senha temporária de 72 horas. Emenda 2026-11-21.
- Histórico guardado por 24 meses. A autoria é o e-mail da conta Google.
- Imagens até 5 MB, somente JPEG, PNG ou WebP.
- PIX de doação não traz valor: a pessoa escolhe o valor no banco.
- Textos de doação de livros, contato e PIX são editáveis no painel para a equipe não depender de uma nova publicação a cada mudança de horário ou chave.
- A última gravação ganha. Não haverá aviso de conflito em tempo real na v1.
- O desenho de referência é a opção A "Pôster vintage" (página inicial no computador, página inicial no celular e tela interna do catálogo). As demais páginas reutilizam o mesmo cabeçalho, rodapé, paleta, letras e regras, mesmo sem um quadro específico.
- O contraste manda mais que o tamanho mínimo de 16 px sugerido para o laranja: texto branco no laranja queimado precisa ser negrito e de tamanho grande (pelo menos 19 px), porque 16 px não atinge o patamar de texto grande da WCAG.
- Fora da v1: pagamento online, conta de comprador, carrinho, cálculo ou etiqueta de frete, vários idiomas e newsletter.

## Out of Scope

- Cobrança ou checkout dentro do site, incluindo cartão, boleto e PIX com confirmação automática.
- Conta, login ou histórico de compra para quem compra ou doa livro.
- Carrinho, reserva de vários livros numa única mensagem montada pelo site e envio pelos Correios.
- Newsletter, comentários públicos e formulário de contato que grave dados da visitante.
- Idiomas além de português do Brasil.
- Aplicativo próprio, além do site e do WhatsApp já usado pela equipe.
