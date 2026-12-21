# Feature Specification: Animais (saúde, porte, idade), busca por vários gêneros e carrossel por categoria

**Feature Branch**: `019-animais-busca-carrossel`

**Created**: 2026-12-21

**Status**: Draft

**Input**: Pedido do Felipe (2026-12-21): "Adicionar checkbox nos caes para adoção com: Vermifugo, Antipulgas/carrapatos, Castrado, Vacinado, Porte (mini, p, m, g e nao se aplica [para gatos por exemplo]). Adicionar idade (troca manual). Deve ser possivel fazer a busca por mais de uma categoria de livro ao mesmo tempo, selecionando duas ou mais checkbox. O carrossel devera mostrar o ultimo livro publicado em cada uma das seguintes 8 categorias: Romance, Suspense, Fantasia, Autoajuda, Drama, Aventura, Infantil, Biografia."

## Decisões

- **Idade**: texto livre digitado e atualizado à mão pela equipe (ex.: "2 anos", "8 meses"), até 40 caracteres, opcional. Não é calculada a partir de data de nascimento.
- **Cuidados de saúde**: cada item é sim/não. Desmarcado significa "não" ou "não informado"; por isso o site público mostra só os cuidados marcados (nunca "não vacinado").
- **Porte**: `mini`, `p`, `m`, `g` ou `nao_se_aplica` (padrão; usado para gatos, por exemplo). "Não se aplica" não aparece no site.
- **Onde mostrar**: os dados aparecem nos cartões públicos de animais (home, `/animais`, `/adocao`) e na ficha `/animais/<apelido>`, só quando o animal está marcado como disponível para adoção e há algo a mostrar.
- **Vários gêneros**: o filtro Gênero da estante passa de botões de opção para caixas de seleção. Marcar dois ou mais gêneros mostra livros de qualquer um deles (OU). Nenhum marcado = todos. A URL usa `genero` repetido (`?genero=romance&genero=aventura`) e continua aceitando um único `genero=` de links antigos. O filtro de preço continua; o catálogo continua mostrando só livros publicados e disponíveis (018).
- **Carrossel "Na estante agora"**: um livro por categoria, na ordem Romance, Suspense, Fantasia, Autoajuda, Drama, Aventura, Infantil, Biografia. Categoria sem livro publicado e disponível é pulada. "Último publicado" = maior `numero` (código CQ sequencial, cresce a cada cadastro). O schema não tem data de publicação; `atualizado_em` muda em qualquer edição e `criado_em` pode ser igual para livros importados em lote, então `numero` é o critério mais estável. A comparação de gênero usa `genero_norm` (sem acento, minúsculas).
- **Migration 0008**: só schema (ALTER TABLE ADD COLUMN com padrões), sem dados/conteúdo, conforme a regra do Felipe.

## User Scenarios & Testing

### User Story 1 - Dados de adoção do animal (P1)

A equipe cadastra ou edita um animal e marca Vermífugo, Antipulgas/carrapatos, Castrado e Vacinado, escolhe o Porte e digita a Idade.

1. **Given** o formulário de novo animal ou de edição, **When** a equipe abre, **Then** vê as quatro caixas, a lista de porte (Mini, P, M, G, Não se aplica) e o campo Idade.
2. **Given** um animal salvo com dados, **When** a equipe reabre a edição, **Then** os valores salvos aparecem marcados/preenchidos.
3. **Given** idade com mais de 40 caracteres ou porte inválido, **When** o formulário é enviado, **Then** volta 400 com mensagem e os valores digitados.
4. **Given** um animal disponível para adoção com dados, **When** alguém abre o cartão ou a ficha, **Then** vê a idade, o porte e selos dos cuidados marcados.
5. **Given** um animal que não está para adoção, ou sem nenhum dado, **When** alguém abre o cartão ou a ficha, **Then** nada novo aparece.

### User Story 2 - Busca por vários gêneros (P1)

1. **Given** a estante, **When** a pessoa abre Filtrar, **Then** Gênero mostra caixas de seleção (sem "Todos").
2. **Given** Romance e Aventura marcados, **When** aplica, **Then** vê livros de Romance ou de Aventura, e a URL fica `?genero=romance&genero=aventura`.
3. **Given** vários gêneros e uma faixa de preço, **When** aplica, **Then** os dois filtros se combinam (E entre gênero e preço).
4. **Given** uma busca com vários gêneros, **When** usa a busca por texto, a paginação ou a ordenação, **Then** os gêneros escolhidos continuam.

### User Story 3 - Carrossel por categoria (P1)

1. **Given** livros disponíveis em várias das 8 categorias, **When** alguém abre a home, **Then** o carrossel mostra o livro de maior número de cada categoria, na ordem definida.
2. **Given** uma categoria sem livro disponível (ou só vendido/reservado/não publicado), **When** abre a home, **Then** essa categoria não aparece.
3. **Given** livros de categorias fora da lista (ex.: Conto), **When** abre a home, **Then** eles não entram no carrossel (continuam na estante).

## Requisitos

- **FR-001**: Migration `0008` adiciona em `animais`: `vermifugado`, `antipulgas`, `castrado`, `vacinado` (0/1, padrão 0), `porte` (padrão `nao_se_aplica`) e `idade` (texto opcional, até 40).
- **FR-002**: Formulários de novo animal e edição gravam e mostram esses campos.
- **FR-003**: Cartões e ficha públicos mostram idade, porte e cuidados marcados para animais disponíveis para adoção.
- **FR-004**: Filtro de gênero com múltipla seleção (OU), URL compartilhável.
- **FR-005**: Carrossel da home com o último livro disponível de cada uma das 8 categorias.
- **FR-006**: Testes unitários e e2e atualizados/adicionados.

## Fora de escopo

Push, deploy e migration em produção (dependem do OK do Felipe).
