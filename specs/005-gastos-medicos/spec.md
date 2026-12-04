# Feature Specification: Categoria de gasto Gastos médicos

**Feature Branch**: `005-gastos-medicos`

**Created**: 2026-11-21

**Status**: Draft

**Input**: User description: "CQ-008 — A categoria de gasto que a pessoa lia como Castração passa a se chamar Gastos médicos em toda a transparência, no painel, no relatório mensal, nos exemplos visíveis e nos testes. O indicador castrações pagas continua ausente. Marca-texto, rodapé e histórias de cães que falam de castração como destino ou fato do animal permanecem. A chave já gravada nos lançamentos permanece, porque recriar a regra do banco foi julgado arriscado."

## Clarifications

### Session 2026-11-21

Respostas decididas pelo analista neste ciclo (não havia pessoa disponível para escolher). Cada uma já está nos requisitos.

- Q: A categoria muda de código interno ou só do nome que a pessoa lê? → A: Só o nome. O código já gravado em cada lançamento continua `castracao`. Recriar a tabela de lançamentos para trocar a lista de códigos aceitos arrisca os valores já publicados e foi rejeitado. Não há migração nova e as migrações já aplicadas não são reescritas. Lançamentos antigos continuam na mesma barra, agora com o nome "Gastos médicos" (FR-004, FR-005).
- Q: O desenho ao lado dessa barra continua a tesoura? → A: Não. Passa a ser uma cruz médica, no mesmo tamanho (22 px) e nas mesmas cores das outras barras. A tesoura fazia a categoria parecer só castração. Sem desenho embutido em `data:` e sem estilo inline (FR-006).
- Q: Marca-texto, rodapé e histórias que dizem "castração" também mudam de nome? → A: Não. Continuam. Não são o nome da categoria na transparência nem no seletor do painel (FR-008).
- Q: O título de exemplo "Castração (exemplo)" no relatório da suíte automática muda? → A: Sim. Esse título é o nome antigo da categoria aparecendo na lista do mês. Passa a "Gastos médicos (exemplo)". O texto "Castração e vacinas (exemplo)" no relato da Mel permanece, porque é o que a renda custeou na história do cão, não o nome da categoria (FR-007).
- Q: Medicamentos passa a fazer parte de Gastos médicos? → A: Não. Gastos médicos substitui só o nome da categoria que era Castração. Alimentação, Medicamentos, Cuidados básicos e Outros continuam com os mesmos nomes e os mesmos lançamentos (FR-003).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ler Gastos médicos na prestação de contas (Priority: P1)

A visitante abre a transparência, o bloco "Para onde vai cada real" na home ou o cartão do mês na página de doação em dinheiro e vê a categoria que antes se chamava Castração com o nome **Gastos médicos**. Os valores e as porcentagens dos meses já publicados não mudam. A barra dessa categoria leva uma cruz médica, não uma tesoura.

**Why this priority**: É o pedido do Felipe. Se o nome público não mudar, a tarefa não existe.

**Independent Test**: Com o exemplo da suíte automática, junho de 2025 mostra as barras Alimentação e Gastos médicos, o total que a página já mostrava (R$ 800,00) e a linha "Gastos médicos (exemplo)". A palavra Castração não aparece como nome de categoria. Com o exemplo longo, novembro de 2025 continua 29%, 47%, 8%, 4% e 12%, e a barra de 47% se chama Gastos médicos.

**Acceptance Scenarios**:

1. **Given** o mês de junho de 2025 da suíte automática, **When** a visitante abre a transparência, **Then** vê "Gastos médicos" e "Alimentação", o total de R$ 800,00, a frase de lançamento manual e "junho de 2025", e não vê o nome de categoria "Castração".
2. **Given** o exemplo longo, **When** a visitante lê "Para onde vai cada real" na home (mês mais recente, novembro de 2025), **Then** a barra que era Castração se chama Gastos médicos e a parte dela continua 47%.
3. **Given** o mesmo novembro, **When** a visitante abre a página de doação em dinheiro, **Then** o cartão do mês usa o mesmo nome Gastos médicos nessa barra.
4. **Given** um mês que não tem lançamento nessa categoria, **When** a visitante lê as barras, **Then** a barra de Gastos médicos não aparece. As outras categorias continuam com a regra de sempre.
5. **Given** a barra de Gastos médicos, **When** a visitante a vê, **Then** há uma cruz médica ao lado do nome, no mesmo tamanho das outras barras, e o nome também está em texto (não só no desenho).

---

### User Story 2 - Lançar na mesma categoria pelo painel (Priority: P1)

Quem cuida da transparência escolhe **Gastos médicos** no seletor. O lançamento entra no mesmo grupo dos lançamentos antigos dessa categoria. A lista do painel e o relatório público não voltam a chamar esse grupo de Castração.

**Why this priority**: Sem o seletor, a equipe gravaria o nome antigo ou um grupo novo e a prestação de contas se partiria.

**Independent Test**: No painel, a opção do seletor mostra "Gastos médicos" e o valor enviado continua o código já gravado. Um lançamento novo de R$ 10,00 num mês que ainda não existe (abril de 2025) aparece na transparência sob "Gastos médicos", e junho de 2025 continua em R$ 800,00. A lista do painel mostra "Gastos médicos (exemplo)" no item que a suíte já trazia.

**Acceptance Scenarios**:

1. **Given** o formulário de novo lançamento, **When** a pessoa abre o seletor Categoria, **Then** uma opção diz "Gastos médicos" e nenhuma opção diz "Castração".
2. **Given** essa opção escolhida e um valor válido, **When** a pessoa inclui o lançamento, **Then** ele aparece na transparência pública na barra Gastos médicos, somado aos lançamentos antigos do mesmo mês e da mesma categoria.
3. **Given** lançamentos já gravados nessa categoria antes da troca de nome, **When** a pessoa abre o relatório, **Then** os mesmos valores continuam visíveis sob "Gastos médicos". Nada some e nada é reclassificado para Medicamentos ou Outros.
4. **Given** a lista do painel da suíte automática, **When** a pessoa lê junho de 2025, **Then** o item que se chamava "Castração (exemplo)" se chama "Gastos médicos (exemplo)".

---

### User Story 3 - Deixar quieto o que não é o nome da categoria (Priority: P2)

A troca não reescreve a causa do sebo, não devolve o indicador "castrações pagas" e não mexe na etiqueta de adoção nem nas correções visuais já aprovadas.

**Why this priority**: O ciclo anterior já foi aprovado. Reabrir esse trabalho é regressão, não pedido.

**Independent Test**: O marca-texto do hero ainda contém "castração". O rodapé ainda descreve castração como destino do dinheiro. O relato da Mel ainda diz "Castração e vacinas (exemplo)". A home não diz "castrações pagas" e o quarto cartão continua "animais para adoção".

**Acceptance Scenarios**:

1. **Given** a home, **When** a visitante lê o marca-texto do hero, **Then** o texto continua "alimentação, castração, medicação & cuidados básicos".
2. **Given** o rodapé, **When** a visitante lê a frase do sebo, **Then** ela continua dizendo que os livros viram alimentação, castração e cuidados.
3. **Given** o relato da Mel no exemplo longo, **When** a visitante lê o que a renda custeou, **Then** continua "Castração e vacinas (exemplo)".
4. **Given** a home e o painel, **When** a pessoa procura "castrações pagas", **Then** não encontra. O quarto cartão continua "animais para adoção".

---

### Edge Cases

- Mês só com essa categoria: a barra Gastos médicos mostra 100% e o total do mês. O nome não volta a Castração.
- Mês sem essa categoria: a barra não aparece. As porcentagens das outras categorias não são recalculadas por causa do nome.
- Lançamento antigo e lançamento novo no mesmo mês e na mesma categoria: uma barra só, com a soma dos dois, chamada Gastos médicos.
- Descrição livre que a equipe escrever no futuro pode citar a palavra castração. Esta tarefa não censura descrições novas. O que não pode voltar é o nome da categoria e o título de exemplo que era esse nome.
- "Gastos médicos" e "Medicamentos" aparecem juntas quando o mês tem as duas (novembro de 2025 do exemplo longo: 47% e 8%).
- A cruz médica não usa endereço `data:` nem estilo inline. A tesoura pode continuar existindo no conjunto de desenhos; ela só deixa de marcar essa categoria.
- Nenhuma página ganha rolagem horizontal em 390, 768 ou 1440 px por causa desta troca.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Onde a categoria de gasto era lida como "Castração", o texto visível passa a ser exatamente "Gastos médicos" (G maiúsculo, resto minúsculo, com o espaço). Não se usa abreviação nem "Gasto médico" no singular.
- **FR-002**: Esse nome aparece nas barras de "Para onde vai cada real" na home, no cartão do mês em doar dinheiro e em todas as barras da página de transparência. A ordem das barras não muda: alimentação, esta categoria, medicamentos, cuidados básicos, outros. Categoria sem valor no mês continua de fora.
- **FR-003**: Alimentação, Medicamentos, Cuidados básicos e Outros conservam nome, valores e lançamentos. Gastos médicos não absorve Medicamentos.
- **FR-004**: Lançamentos já gravados nessa categoria continuam visíveis, com os mesmos valores em centavos, no mesmo mês, somados na mesma barra. A troca de nome não apaga, não zera e não move esses lançamentos.
- **FR-005**: O código interno gravado permanece `castracao`. A lista de códigos aceitos pelo banco não muda. Não se reescreve migração já aplicada (`0001`, `0002`, `0003`) e não se cria migração nova. O seletor envia esse mesmo código. Um código novo `gastos_medicos` não é aceito, porque os lançamentos antigos deixariam de cair na barra.
- **FR-006**: O ícone dessa barra é uma cruz médica, 22 px, traço 2, no mesmo conjunto já usado (sem pacote novo e sem `data:`). Na faixa clara a cor é marinho; no painel escuro é pêssego. O nome "Gastos médicos" continua em texto ao lado do ícone. O ícone decorativo não substitui o texto para leitor de tela.
- **FR-007**: No exemplo da suíte automática, a descrição do lançamento dessa categoria em junho de 2025 passa de "Castração (exemplo)" para "Gastos médicos (exemplo)". O código e os 30000 centavos não mudam. No exemplo longo, "Mutirão (exemplo)" e "Duas cirurgias (exemplo)" permanecem. "Castração e vacinas (exemplo)" no relato da Mel permanece.
- **FR-008**: Permanecem o marca-texto "alimentação, castração, medicação & cuidados básicos", o rodapé que descreve o destino do dinheiro e as histórias que dizem que um cão foi castrado ou que a renda pagou castração. Esses textos não são nome de categoria.
- **FR-009**: A expressão "castrações pagas" continua ausente da interface, do painel e dos testes. O quarto cartão da home continua "animais para adoção". A etiqueta "Disponível para adoção" não é reaberta.
- **FR-010**: O teste automático que exigia o texto exato "Castração" na transparência passa a exigir "Gastos médicos" e a falhar se "Castração" aparecer nessa página. Os testes que exigem "castração" no marca-texto do hero continuam exigindo essa palavra. Nenhum teste é apagado para ficar verde.
- **FR-011**: As specs da v1 e da fidelidade, e a spec da feature de adoção, registram que o nome público deixou de ser Castração. A referência visual ganha uma emenda escrita: o cartaz original e os PNG não são redesenhados; a emenda prevalece só no rótulo e no ícone dessa barra.
- **FR-012**: Não se altera entrada da equipe, workflows, vínculos e identificadores de publicação, segredos, política de segurança (sem estilo inline novo, sem SVG em `data:`) nem as correções visuais já aprovadas. Dados continuam de exemplo.

### Key Entities

- **Lançamento de transparência**: destino de dinheiro num mês. O código da categoria que era lida como Castração continua `castracao`. O nome que a pessoa lê passa a "Gastos médicos". Valor, mês, descrição e as outras quatro categorias não mudam de regra.
- **Nome público da categoria**: texto mostrado na barra, no seletor e, quando o exemplo usava o nome antigo como título da linha, nessa linha. Não é o marca-texto, nem o rodapé, nem a história do cão.
- **Ícone da barra**: cruz médica só nessa categoria. As outras barras conservam os desenhos atuais.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Em 100% das telas públicas que listam as barras do mês (início, doar dinheiro e transparência), a categoria antes chamada Castração aparece como "Gastos médicos" e não aparece como "Castração".
- **SC-002**: Junho de 2025 da suíte automática continua somando R$ 800,00, com Alimentação e Gastos médicos, e a linha dessa categoria se chama "Gastos médicos (exemplo)". Novembro de 2025 do exemplo longo continua 29%, 47%, 8%, 4% e 12%, com a barra de 47% chamada Gastos médicos.
- **SC-003**: No seletor do painel, a opção correspondente mostra "Gastos médicos" e nenhuma opção mostra "Castração". Um lançamento novo nessa opção aparece na barra Gastos médicos do mês escolhido, somado aos antigos do mesmo mês. Lançamentos antigos dessa categoria continuam visíveis.
- **SC-004**: O marca-texto do hero continua com "castração". O rodapé continua descrevendo castração como destino. O relato da Mel no exemplo longo continua "Castração e vacinas (exemplo)". Nenhuma tela mostra "castrações pagas".
- **SC-005**: Num mês que tem as duas, Gastos médicos e Medicamentos aparecem como barras distintas (no exemplo longo de novembro, 47% e 8%).
- **SC-006**: A leitura automática de acessibilidade das rotas já avaliadas não aponta falha grave ou crítica nova. As páginas já medidas continuam com pelo menos 90 em desempenho, acessibilidade, boas práticas e SEO. Não há rolagem horizontal em 390, 768 e 1440 px.

## Assumptions

- A base desta feature é a branch `004-ajustes-visuais-adocao` no commit `d856039`, não a `main`. A `main` ainda não contém o site implementado.
- A stack permanece a do repositório: Astro 5, TypeScript estrito, Cloudflare (D1, R2, Access), Vitest, Playwright e axe. Node do ambiente: v24.22.1. Não se adiciona dependência.
- "Gastos médicos" é o texto exato pedido em 21/11/2026. Não se discute sinônimo.
- Manter o código `castracao` é a decisão de segurança dos dados: o banco só aceita esse código entre os cinco já existentes, e trocar a regra exigiria recriar a tabela.
- O exemplo longo é o que `npm run dev:local` mostra. A suíte automática usa o outro exemplo, com junho de 2025 em R$ 800,00. Os dois precisam do nome novo.
- Volume segue o da v1. Não se cria índice novo.
- A emenda visual não redesenha PNG nem os textos-fonte do cartaz. Quem testa a fidelidade usa a emenda escrita, não o rótulo "Castração" desenhado no cartaz.

## Out of Scope

- Remover a categoria, fundi-la com Medicamentos ou criar uma sexta categoria.
- Trocar o código interno para `gastos_medicos` ou recriar a tabela de lançamentos.
- Reescrever marca-texto, rodapé ou histórias de cães.
- Recolocar "castrações pagas", reabrir a etiqueta de adoção ou refazer as correções visuais da feature 004.
- Mudar autenticação, workflows, vínculos de publicação, segredos ou a política de segurança.
- Redesenhar os PNG do cartaz ou editar os arquivos-fonte do Figma.
- Censurar uma descrição futura que a equipe escreva com a palavra castração.
