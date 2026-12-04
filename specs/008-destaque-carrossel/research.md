# Research: Destaque para adoção e carrossel na home

## 1. Sem biblioteca de carrossel

- **Decision**: CSS `scroll-snap` no trilho e um módulo `src/scripts/carrossel.ts` que chama `scrollTo` num `setInterval` de 5000 ms.
- **Rationale**: O `package.json` não tem Swiper, Embla nem Keen. A home já tem um trilho móvel (`.carrossel-caes`) só abaixo de 768 px, com `scroll-snap-type: x mandatory`, mas é outra marcação duplicada da grade de desktop e não anda sozinha. A CSP só permite script e estilo de `'self'`. Playwright 1.65 já instalado expõe `page.clock`, que falsifica `setInterval`.
- **Alternatives considered**: Swiper/Embla/Keen (proibidos pelo enunciado e pelo peso). Animar só com `opacity` (o Felipe pediu deslize, não fade). `requestAnimationFrame` para o passo de 5 s (o relógio do Playwright também o falsifica, mas `setInterval` casa direto com `fastForward` e é mais simples). Clonar cartões para loop infinito (duplica links e foge de "não inventar loop").

## 2. Um componente, três regiões

- **Decision**: `Carrossel.astro` com `modo="pagina"` (cada filho ocupa 100% da janela: o cartaz) ou `modo="faixa"` (vários cartões visíveis: cães e livros). O mesmo script procura `[data-carrossel]`.
- **Rationale**: O enunciado manda a fileira de livros usar o mesmo componente da fileira de cães, não uma segunda implementação. O cartaz é o mesmo mecanismo com outro tamanho de item. Três relógios independentes: pausar um não pausa os outros.
- **Alternatives considered**: Três scripts. Grade de desktop mais trilho só no mobile (é o que a home faz hoje e não cumpre setas, auto-avanço nem o desktop).

## 3. Cartaz some quando ninguém está para adoção

- **Decision**: Opção (b) da CQ-011. Sem publicado com a marca, o bloco do cartaz não é renderizado. A fileira de publicados continua.
- **Rationale**: O rótulo é "Destaque para adoção" e a fita é "Procura um lar". Colocar ali um cão sem a marca mentiria. Não se inventa cão. `/adocao` já tem o aviso vazio.
- **Alternatives considered**: Opção (a), mostrar um ajudado sem fita e sem CTA de adoção. Exige um segundo desenho do cartaz e um texto que o estudo visual não tem.

## 4. Sem chips e sem coluna

- **Decision**: Não renderizar sexo, porte, castração nem vacina. Não criar migração.
- **Rationale**: `migrations/0001_init.sql` cria `caes` com id, slug, nome, história, custeado, foto, publicado, ordem e datas. `migrations/0003_adocao.sql` só acrescenta `disponivel_para_adocao`. História tem `CHECK (length(historia) BETWEEN 1 AND 5000)`, então o trecho nunca parte de vazio.
- **Alternatives considered**: Colunas novas só para o cartaz parecer com o gerador. O enunciado proíbe.

## 5. Seeds para o trilho transbordar em 1440 px

- **Decision**: A janela de 1440 usa `flex: 0 0 30%` e `gap: 16px`, então cabem três cartões e uma fatia do quarto. O exemplo ganha Nino publicado sem a marca (quatro publicados: Mel, Thor, Luna, Nino). O e2e ganha Luna publicada sem a marca (Rex, Nina, Thor, Luna) e um quinto livro disponível. A estante da home usa `LIMIT 8`.
- **Rationale**: Com três itens e três vagas, `scrollWidth` não passa de `clientWidth` e o auto-avanço não tem o que mover. O enunciado exige o avanço em 1440 px e proíbe loop falso. O seed de exemplo hoje tem só Mel, Thor e Luna publicados. O e2e tem Rex, Nina e Thor publicados, e três livros `disponivel` (o quarto livro do seed está `reservado`).
- **Alternatives considered**: Mostrar um cartão só no desktop para forçar transbordo com três itens. A Opção 3 desenha três cartões. Baixar o `LIMIT` dos livros. A fileira deixaria de ter o que andar no e2e.

## 6. Contraste contra o gerador da Opção 3

- **Decision**: Rótulo "Destaque para adoção" em `--laranja-tinta` sobre `--creme`. Fita em `--laranja` com texto `--branco` a 24 px. Ponto ativo no painel em `--dourado`, não em `--laranja`. Segundo botão é `.btn-fantasma` (texto `--marinho`). Primário do cartaz é o `.btn-prim` já travado (texto `--branco`).
- **Rationale**: Medido nos hex de `src/styles/global.css`: laranja `#D35013` sobre creme `#F9E9C8` é 3,56:1 (abaixo de 4,5:1 para texto comum). Laranja-tinta `#A13C0D` sobre creme é 5,53:1. Branco sobre laranja é 4,26:1, suficiente para texto grande (24 px, limiar 3:1). Laranja sobre painel `#16335C` é 2,96:1 (abaixo de 3:1 para o ponto). Dourado sobre painel é 5,96:1. O gerador `.op3-*` usa `--laranja` no rótulo de 13 px; a emenda corrige isso e registra o desvio.
- **Alternatives considered**: Copiar o CSS do gerador sem medir. Reprovaria contraste. Escurecer `--laranja` no `:root`. Mexeria no primário já aceito na CQ-007.

## 7. Controles só com script, lista sem script

- **Decision**: Setas, pontos e Pausar nascem no HTML com `hidden` até o script, se houver o que mover e não for o caso de um item só, remover `hidden` e marcar a região com a classe `carrossel-ativo`. O trilho é `overflow-x: auto` e `scroll-snap-type: x mandatory` desde o CSS, sem classe.
- **Rationale**: `hidden` é atributo, não estilo inline, e a CSP bloqueia `style=`. Sem script a lista rola. Com um item o script não tira `hidden`. `fastForward` do Playwright dispara cada timer no máximo uma vez: o teste instala o relógio antes do `goto` e avança 5000 ms uma vez.
- **Alternatives considered**: `<noscript>` para esconder controles (não cobre script que falhou depois). Classe no `<html>` posta por um script no `<head>` com `is:inline` (a CSP e o padrão do repo recusam `is:inline`).

## 8. Cartão de livro na fileira nova

- **Decision**: O trilho da estante não usa `.grade-livros` (essa classe é grade). As regras de 390 px que hoje estão em `.grade-livros .livro-card` (flex-direction row, capa 72×104) passam a valer também para `.carrossel-estante .livro-card`. O `margin-top: auto` do `.fio-card` continua, com os itens do trilho esticados na mesma altura, para o alinhamento de 1 px.
- **Rationale**: `tests/e2e/livro-fileira.spec.ts` exige `flex-direction: row` em 390 px e topos de `.fio-card` com diferença ≤ 1 px em 1440 e 768. Essas regras estão amarradas a `.grade-livros`. O catálogo `.pagina-estante` não entra no seletor novo.
- **Alternatives considered**: Deixar `grade-livros` no trilho e sobrescrever `display` para flex. A grade e o snap brigam, e o teste de quatro colunas deixaria de descrever a home.
