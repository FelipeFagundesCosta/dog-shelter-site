# Contrato visual: cartaz, fileiras e emenda

Tokens já definidos em `src/styles/global.css`. Não criar cor nova. Não usar `style=`.

Referências a copiar para o repo (o testador de front-end abre estas e as de origem):

- origem desktop: `/home/felipe/Documents/WebDev/.orquestracao/pipeline/entrada/CQ-011-refs/op3-desktop.png`
- origem mobile: `/home/felipe/Documents/WebDev/.orquestracao/pipeline/entrada/CQ-011-refs/op3-mobile.png`
- destino: `design/referencias/op3-home-desktop.png` e `design/referencias/op3-home-mobile.png`

O gerador `cq-adocao-opcoes/gerar.mjs` (classes `.op3-*`) é medida de referência, não código a colar. Os desvios abaixo prevalecem sobre o gerador.

## Cartaz `.destaque-adocao`

Dentro do slide, em cima do painel `--painel` (`#16335C`).

- Fundo `--creme` (`#F9E9C8`), borda 2 px `--dourado` (`#EAA526`), `border-radius: 24px`, `overflow: hidden`, texto `--marinho`.
- De 768 px em diante: grelha de duas colunas `1.05fr 1fr`. Foto à esquerda, texto à direita com padding `40px 44px`. Foto com `min-height: 380px`, fundo `--papel`, conteúdo centrado.
- Abaixo de 768 px: uma coluna. Foto com `min-height: 220px` em cima. Texto com padding `24px`.
- Fita: `position: absolute; top: 22px; left: -8px` (o pai da foto é `position: relative`). Fundo `--laranja`, texto `--branco`, Lilita (`--fonte-titulo`), `font-size: 24px` (texto grande; branco sobre `#D35013` é 4,26:1, acima de 3:1). Padding `6px 22px 6px 26px`, raio `0 999px 999px 0`. Texto: "Procura um lar".
- Rótulo: Nunito 800, 13 px, `letter-spacing: 0.1em`, maiúsculas, cor `--laranja-tinta` (`#A13C0D` sobre creme é 5,53:1). Não usar `--laranja` aqui (3,56:1, reprova texto comum).
- Nome: `h3`, Lilita, maiúsculas, `--marinho`, `line-height: 1`. 56 px de 768 px em diante, 40 px abaixo. Margem 0.
- História: Alegreya (`--fonte-texto`), 19 px, `line-height: 1.45`, `--marinho`.
- Botões: fila com `gap: 12px` e `flex-wrap`. Principal `.btn.btn-prim` (texto branco já travado; não alterar `.btn-prim`). Segundo `.btn.btn-fantasma` (texto `--marinho` sobre o creme, 12,12:1). Hover do fantasma continua `--papel` com texto `--marinho`.

## Subtítulo

`p.sub-caes`: Lilita, maiúsculas, `--creme`, 28 px de 768 px em diante e 22 px abaixo, margem `0 0 20px`. Não é heading.

## Setas e pontos

Área de clique pelo menos 44×44 px. Ícone `arrow` do `Icone.astro` com `cor="currentColor"`. A seta anterior gira 180° por classe CSS (`.carrossel-anterior .icone { transform: rotate(180deg); }`), não por atributo `style`.

No painel (cartaz e cães), setas: texto e borda `--creme`, fundo transparente, hover com fundo `--dourado` e texto `--marinho` (6,86:1). Anel `:focus-visible` de 3 px `--pessego` (incluir `.secao-painel .carrossel :focus-visible`, porque o anel global `--marinho` some no painel). Ponto inativo: disco 10 px `--creme`. Ponto ativo: disco 10 px `--dourado` (5,96:1 sobre o painel). Não usar `--laranja` no ponto do painel (2,96:1).

Na estante (faixa `--papel`), setas: texto e borda `--marinho`, hover fundo `--marinho` e texto `--creme`. Ponto inativo: disco `--marinho`. Ponto ativo: disco `--laranja-tinta` (4,95:1 sobre `#F2DCB5`). Anel de foco pode ficar no `--marinho` global, que contrasta com o papel.

Nenhum texto de botão na cor do fundo. Não mexer no Sair pêssego nem no primário branco.

## Fileira de livros

Não usar `.grade-livros` no trilho da home. Acrescentar `.carrossel-estante` ao lado de `.grade-livros` nas regras que fazem o cartão da home:

- abaixo de 768 px, `flex-direction: row`, capa 72×104, título visível (o bloco que hoje começa em `.grade-livros .livro-card` nesse media query);
- de 768 px em diante, o miolo em coluna com `.fio-card { margin-top: auto; }`.

O trilho usa `align-items: stretch`. Não alterar `.pagina-estante .grade-livros` nem a grade de 3/4 colunas do catálogo. A classe `.home-quatro` pode sair da home; se nada mais a usar, a regra pode sair.

## Emenda a colar no fim de `design/design-spec.md`

```markdown
## Emenda 2026-11-22 — destaque e carrossel na home

Esta emenda prevalece sobre o cartaz em `design/referencias/` e sobre a frase da emenda de adoção que criava, na home, a seção clara "Disponíveis para adoção". PNG da Opção A e `figma-fonte/` não mudam. As emendas de animais para adoção, Gastos médicos, Sair pêssego e painel admin continuam valendo. Referência do miolo novo: `design/referencias/op3-home-desktop.png` e `design/referencias/op3-home-mobile.png`.

- A home não tem seção "Disponíveis para adoção". O painel "Cães que estamos ajudando" continua no mesmo lugar e passa a conter o cartaz e a fileira.
- O cartaz só existe quando há cão publicado para adoção. Foto à esquerda a partir de 768 px e em cima abaixo disso, fita "Procura um lar", rótulo "Destaque para adoção", nome, trecho da história, "Quero conhecer {nome}" para a ficha e o segundo botão para `/adocao`. Sem chips de sexo, porte, castração ou vacina.
- Abaixo, "Todos os cães ajudados" e a fileira horizontal de todos os publicados, disponíveis primeiro, com a etiqueta quando a marca está ligada. Em 1440 px a fileira mostra três cartões e uma fatia do seguinte, para se ver que ela anda. A Opção 3 estática desenhava três cartões fechados; a fatia é o desvio aceito.
- "Na estante agora" é uma fileira horizontal do mesmo tipo, com os cartões e "Ver estante completa" de antes. Não é mais uma grade fixa de quatro.
- As duas fileiras e o cartaz, quando há mais de um e a fileira transborda, andam sozinhas cerca de 5 segundos, pausam, têm setas e pontos, encaixam no arrastar e respeitam menos movimento. Com um só item, sem setas e sem avanço sozinho.
- Rótulo do cartaz em `--laranja-tinta` sobre `--creme`. Fita com texto branco a 24 px sobre `--laranja`. Ponto ativo no painel em `--dourado`. O laranja vivo não serve de texto pequeno sobre creme nem de ponto sobre o painel.
```

## `design/frontend.json`

Na rota `home`, manter `referencias.desktop` e `referencias.mobile` da Opção A e acrescentar:

```json
"op3Desktop": "referencias/op3-home-desktop.png",
"op3Mobile": "referencias/op3-home-mobile.png"
```

Não remover rotas. Não mudar tokens nem viewports do JSON.
