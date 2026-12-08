# Research: Botão «Ir para a estante»

## 1. Onde o menu mora hoje

- **Decision**: Editar só `src/components/Cabecalho.astro` e `src/styles/global.css`, mais a emenda em `design/design-spec.md` e os testes antigos que citam «A estante».
- **Rationale**: O array `linksNav` coloca «A estante» em primeiro, com `estante: true`, ícone `livro-aberto` de 17 px em `var(--laranja)` antes do texto e classe `nav-estante`. Os outros quatro links vêm em seguida. «Doe via PIX» e «Quero doar livros» do celular estão no mesmo `<nav id="menu-principal">`. O botão «Doar» está fora da nav, em `.doar-ancora`.
- **Alternatives considered**: Criar um segundo link só para o celular. Rejeitado: a spec exige um único tab.

## 2. Caixa visual de «Quero doar livros» na faixa

- **Decision**: A partir de 1024 px o botão novo usa a mesma caixa já declarada para `.btn-faixa-livros`: `height: 36px`, `padding: 6px 16px`, `border-radius: 999px`, `border: 2px solid var(--laranja)`, `font-weight: 800`, `font-size: 1.1875rem` (19 px), `line-height: 20px`, `gap: 6px`, `color: var(--branco)`, `background: var(--laranja)`. Hover: fundo e borda `var(--laranja-escuro)` (`#B8460F`). O coração da faixa é `Icone` `heart` tamanho 16, cor `var(--branco)`.
- **Rationale**: Medido no bloco `@media (min-width: 1024px)` de `global.css`. Abaixo de 1024 px `.faixa-acoes` é `display: none`, então essa classe não pinta o celular.
- **Alternatives considered**: Copiar os números numa classe paralela. Rejeitado pela spec («sem estilo paralelo»).

## 3. Como compartilhar a classe sem quebrar a CQ-018

- **Decision**: Criar `.btn-laranja` com a caixa e as cores, no mesmo bloco em que `.btn-faixa-livros` é o último seletor antes da chave (`.btn-laranja, .btn-faixa-livros { ... color: var(--branco); ... }` e o equivalente no `:hover`). O HTML da faixa permanece exatamente `class="btn-faixa-livros"`, sem segunda classe. O botão novo é `class="btn-estante btn-laranja"` e não recebe `btn-faixa-livros`. O grupo `a.btn-faixa-livros:any-link` (e `:hover`, `:focus`, `:focus-visible`, `:active`) continua, com `color: var(--branco)`. Acrescentar os mesmos cinco estados de `a.btn-estante:any-link` nesse grupo ou num grupo irmão. `.btn-faixa-pix` intocado.
- **Rationale**: A regex de `botoes-contraste.test.ts` casa `.btn-faixa-livros` seguido de `{` e, no corpo, `color: var(--branco)`. Um seletor agrupado em que `.btn-faixa-livros` é o último antes da chave passa nessa regex (conferido com o CSS atual e com um bloco de exemplo). Já `cabecalho-cores-cq018.test.ts` procura a string exata `class="btn-faixa-livros"` (aspas logo depois do nome). `class="btn-faixa-livros btn-laranja"` não contém essa string (`indexOf` = -1). Os e2e usam `page.locator(".btn-faixa-livros")` no modo estrito com `href="/doar-livros"`. Segunda ocorrência da classe quebra a CQ-018, que não pode ser afrouxada.
- **Alternatives considered**: Somar `btn-laranja` no atributo da faixa. Rejeitado: quebra o `indexOf` do teste unitário. Por `btn-faixa-livros` no botão novo. Rejeitado: o locator estrito passa a achar dois links.

## 4. Um link na coluna direita e primeiro no celular

- **Decision**: Dentro de `#menu-principal`, nesta ordem de fonte: `.nav-links` (quatro textos), `.nav-pix-mobile`, `.nav-livros-mobile`, e por último `.nav-direita`. `.nav-direita` é um flex que contém o `<a class="btn-estante btn-laranja">` e, depois, `.doar-ancora` (`#botao-doar` e `#painel-doar` iguais, mesmos ids). A string `class="doar-ancora"` fica depois de `nav-livros-mobile`, e o coração desse link fica entre as duas, como o teste unitário da CQ-018 exige. Abaixo de 1024 px, `.nav-direita` e `.nav-links` usam `display: contents`, `.doar-ancora` fica `display: none` e `.btn-estante` usa `order: -1`, então a ordem visual é botão, quatro links, PIX, «Quero doar livros». A partir de 1024 px, `#menu-principal` usa `display: contents` (o landmark de navegação precisa continuar exposto; conferir no snapshot de acessibilidade). `.nav-links` vai para a coluna do meio (`justify-self: center`). `.nav-direita` vai para a coluna da direita (`justify-self: end`, vão 10 px). O bloco `.barra-nav { grid-template-columns: 1fr auto 1fr }` dentro de `@media (min-width: 1024px)` permanece, porque `faixa-nav.test.ts` procura essa frase. Regras `#menu-principal #painel-doar a` seguram o visual do dropdown, agora dentro da nav. O clique num link da nav continua fechando o menu do celular (`menu.ts` escuta os `<a>` da nav).
- **Rationale**: A grade `1fr auto 1fr` só centra os quatro links se a coluna do meio não incluir o botão. O botão e o «Doar» precisam do mesmo pai flex para ficarem lado a lado em fluxo, senão a 1024 px rolado o botão absoluto invade os links. Mover `.doar-ancora` para antes de `nav-livros-mobile` quebra o recorte do teste da CQ-018 (`slice` do coração mobile).
- **Alternatives considered**: Botão com `position: absolute`. Rejeitado: não reserva largura. Somar `btn-laranja` no HTML da faixa. Rejeitado na decisão 3. Subgrid na nav cobrindo a marca. Rejeitado: o elemento da nav intercepta o clique no logo.

## 5. Página atual

- **Decision**: Apagar `.nav-estante` e a regra `#menu-principal a[aria-current="page"]:not(.nav-estante)` (fundo `var(--pessego)`). Links em `.nav-links` com `aria-current="page"`: fundo transparente, texto `var(--marinho)`, `text-decoration: underline`, `text-decoration-thickness: 2px`, `text-decoration-color: var(--marinho)`, `text-underline-offset: 4px`. Botão `.btn-estante[aria-current="page"]::after`: faixa de 2 px, `background: var(--marinho)`, `position: absolute`, `left: 10px`, `right: 10px`, `height: 2px`, `bottom: -4px` (vão de 2 px sob a pílula). O `::after` não entra na altura do layout. `ativo("/catalogo")` já trata subpáginas com `startsWith`.
- **Rationale**: Hoje o link comum atual é pêssego `#F8CE99` e «A estante» tem `border-bottom: 3px solid var(--laranja)`. A spec troca os dois pelo mesmo marinho `#0F2A48` de 2 px. A borda laranja da pílula (2 px em volta) não é o indicador; o indicador é o `::after`.
- **Alternatives considered**: `border-bottom` no botão. Rejeitado: com `box-sizing: border-box` e altura fixa de 36 px a borda come a pílula em vez de ficar abaixo dela.

## 6. Celular e barra rolada

- **Decision**: Abaixo de 1024 px, `.btn-estante` é largura 100%, `padding: 15px 26px`, `font-size: 1.1875rem`, `font-weight: 800`, `border-radius: 999px`, fundo `var(--laranja)`, texto branco, ícone 16 px. É a grossura de `.nav-livros-mobile` (que permanece, coração tamanho 18). No rolado, `#botao-doar` já é 36 px, `1.1875rem`, peso 800: o botão da estante não encolhe a letra. Histerese, `hidden` do botão Doar e o script não mudam.
- **Rationale**: Lido em `.nav-livros-mobile` e em `html.js .site-cabecalho.compacto #botao-doar`. `LIMIAR_COMPACTA = 80` e `LIMIAR_EXPANDE = 24` em `src/scripts/cabecalho-estado.ts`.
- **Alternatives considered**: Forçar 36 px também no celular. Rejeitado na clarificação: no celular a outra pílula laranja é a do fim do menu.

## 7. Caber de 1024 a 1440

- **Decision**: `white-space: nowrap` nos quatro links e no botão. Entre 1024 e 1439 px, se a linha não couber, baixar o `padding-inline` de `.barra-nav` e da `.faixa-topo` de 32 px para no mínimo 16 px, o `gap` de `.nav-links` para no mínimo 12 px e o vão de `.nav-direita` para 8 px. A 1440 px o padding de 64 px e o gap de 34 px dos links ficam. Não mudar `font-size` dos botões laranja nem as alturas do header (146, 130, 56, 52).
- **Rationale**: O texto «Ir para a estante» mais o ícone é mais largo que «A estante». A folga está prevista na spec. `faixa-nav.test.ts` não exige o valor do padding, só a grade.
- **Alternatives considered**: Encolher a letra do botão no rolado. Rejeitado: «Doar» está em 19 px, e os dois têm de coincidir. Abaixo de 18,66 px o contraste 4,26:1 deixaria de ser texto grande.

## 8. Contraste

- **Decision**: Não trocar `#D35013` nem o branco. Registrar na emenda do design: razão 4,26:1, luminância do laranja 0,196, texto 19 px, peso 800. O implementador confirma no navegador o `font-size` e o `font-weight` computados. Se saírem abaixo de 18,66 px ou do peso 700, para e registra; não muda a cor.
- **Rationale**: Cálculo WCAG com sRGB: L(`#D35013`) = 0,1963; (1,05)/(0,1963+0,05) = 4,26. Texto grande em negrito começa em 18,66 px. O botão da faixa já usa essa dupla.
- **Alternatives considered**: Escurecer o laranja para passar 4,5:1 como texto normal. Rejeitado pelo pedido do Felipe.

## 9. Stack

- **Decision**: Manter Astro, TypeScript strict, Vitest e Playwright. Node v24.22.3. Sem pacote novo.
- **Rationale**: O repositório já tem `lint`, `typecheck`, `test`, `build` e `test:e2e`.
- **Alternatives considered**: Nenhum framework novo. A constituição manda não superdimensionar.
