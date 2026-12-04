# Research: Refino do carrossel

## 1. Onde a barra e a fatia nascem hoje

- **Decision**: Trocar o `flex-basis` percentual com sobra (30% / 46% / 85%) por página de 100% da largura. Esconder a barra no próprio trilho.
- **Rationale**: Em `src/styles/global.css`, `.carrossel-trilho` está `overflow-x: auto` e `.carrossel-faixa .carrossel-item` usa `flex: 0 0 30%` a partir de 1200 px, `46%` entre 768 e 1199, e `85%` abaixo de 768. As medidas do preview (`CQ-012-refs/medidas.json`) mostram `overflowX: auto` e, em 1024 px, o terceiro cartão de cão com `right` 1374 contra o trilho em 984. Em 1440 px o cartaz vai até 1344 e o terceiro cartão inteiro acaba em 1251. O componente `Carrossel.astro` ainda desenha a barra com Anterior, Próximo e Pausar movimentação.
- **Alternatives considered**: Encolher o cartaz até a fileira cortada (a spec proíbe: a fileira é que se ajusta). Espiada com fade (rejeitada na spec: continua sendo fatia e quebra o alinhamento). Biblioteca de carrossel (proibida).

## 2. Página sem estilo inline

- **Decision**: O script agrupa os `.carrossel-item` da faixa em `.carrossel-folha`, cada uma com `flex: 0 0 100%`. A grade interna usa `data-cols="1|2|3"` e classes já no CSS. Sem `element.style` e sem atributo `style`.
- **Rationale**: `src/middleware.ts` publica `style-src 'self'` sem `'unsafe-inline'`. Atribuir `element.style.gridTemplateColumns` conta como estilo inline e a CSP bloqueia. `data-cols` é atributo, como o `hidden` que a CQ-011 já usa.
- **Alternatives considered**: `style="--cols: 3"` (atributo style, bloqueado). Calcular `flex-basis` em pixel no script via CSSOM (o mesmo bloqueio). Deixar o snap em cada cartão e avançar um cartão (a spec pede página, um ponto por página).

## 3. Sem JavaScript

- **Decision**: O CSS da faixa, sozinho, já usa os mesmos limiares: 100% abaixo de 768 px, `calc((100% - 16px) / 2)` de 768 a 1199, `calc((100% - 32px) / 3)` a partir de 1200, com `gap: 16px` e `scroll-snap-align: start` em cada item. `scrollbar-width: none` e o pseudo `::-webkit-scrollbar` com altura 0 ficam no CSS, não no script.
- **Rationale**: A spec exige, sem script, zero barra e zero cartão cortado em repouso. Com a conta exata, N cartões preenchem 100% e o snap para no começo de um cartão, então a janela mostra N cartões inteiros. Pontos e o timer podem faltar.
- **Alternatives considered**: `overflow: hidden` sem scroll, mostrando só a primeira página (também aceito pela spec, mas perde o arrastar sem script). O snap nativo preserva o deslizar.

## 4. Dois intervalos

- **Decision**: `INTERVALO_FAIXA_MS = 5000` e `INTERVALO_DESTAQUE_MS = 6000` em `src/lib/carrossel.ts`. `INTERVALO_MS` permanece 5000, igual à faixa, para não quebrar a leitura antiga. O componente grava `data-intervalo` a partir dessas constantes (6000 no modo `pagina`, 5000 no modo `faixa`). O script usa `setInterval` com esse número.
- **Rationale**: A CQ-011 usa um único `INTERVALO_MS` de 5000 para as três regiões (`src/scripts/carrossel.ts`). A CQ-012 separa cartaz (6 s) e fileiras (5 s). `page.clock.fastForward(5000)` dispara o timer de 5000 e não o de 6000. `fastForward(6000)` dispara os dois: o teste do cartaz não pode exigir que a fileira tenha ficado parada nesse salto.
- **Alternatives considered**: Manter 5 s no cartaz (descumpre o enunciado, que distingue ~6 s e ~5 s). Um único timer de 1000 ms contando ticks (mais estado, e o `fastForward` dispararia várias vezes).

## 5. Caso zero adotáveis

- **Decision**: Não mudar `const destaques = listaCaes.filter((c) => c.disponivel_para_adocao === 1)` em `src/pages/index.astro`. Com a lista vazia, o bloco `.carrossel-destaque` não é desenhado.
- **Rationale**: A spec 008 FR-006 e o teste `aviso vazio com CI` em `tests/e2e/adocao-pagina.spec.ts` exigem ausência de "Procura um lar" e de "Quero conhecer" quando todas as marcas estão em 0. A fileira `.secao-painel .cao-card` continua. A frase do enunciado da CQ-012 que põe ajudados no cartaz contradiz esse teste aprovado. A spec 009 registra a decisão.
- **Alternatives considered**: Passar a desenhar o cartaz com cães sem a marca e sem a fita (reabre a regra e quebra o e2e já verde).

## 6. Grito do megafone

- **Decision**: Na regra base `.megafone-box .marca-texto.grito`, trocar `font-size: 1.375rem` (22 px com raiz 16) por `24px`. Manter `font-weight: 400`. Não alterar o bloco 768–1199 (`24px`) nem o de 1200 px (`2.5rem`, 40 px).
- **Rationale**: O par `#B8460F` (`--laranja-escuro`) sobre `#F8CE99` (`--pessego`) está na design-spec como 3,64:1, só para texto grande: ≥ 24 px regular ou ≥ 19 px negrito. Hoje a base é 22 px e peso 400. 24 px regular fecha o critério sem mudar o peso que o teste de 768 px já espera (`font-weight: 400`). Lilita One entra no projeto só no arquivo 400 (`@fontsource/lilita-one/400.css`); inventar peso 700 não traz um arquivo novo.
- **Alternatives considered**: Peso 700 a 22 px (o enunciado aceita, mas não há fonte 700 da Lilita e o teste de 768 px fixa o peso 400 na mesma classe). Aumentar também o desktop (a spec manda não diminuir e não reabrir o que já passa; 40 px fica).

## 7. Pausa sem botão

- **Decision**: Apagar o nó da barra. O script segura o intervalo enquanto a `section` casa com `:hover` ou `:focus-within`, ou enquanto um ponteiro está abaixado nela. Ao soltar os três, rearma `setInterval` sem disparar na hora. `deveAutomatizar` continua recebendo `pausaUsuario: true` nesse intervalo. Não existe mais pausa grudada nem o texto "Continuar movimentação".
- **Rationale**: O Felipe dispensou o botão e aceitou o desvio. Hover sozinho não cobre teclado; `focus-within` cobre. Toque não tem hover depois que o dedo sai; durante o gesto o `pointerdown` segura, e `prefers-reduced-motion` cobre quem não pode conviver com o movimento.
- **Alternatives considered**: Deixar o botão `hidden` (a spec proíbe: não reservar espaço e não manter o controle no documento). Pausar só no hover (falha teclado).

## 8. Alinhamento da última página

- **Decision**: `data-cols` da folha é o número de cartões **dentro dela**, não o tamanho cheio da página. Duas folhas cheias usam 3; a última, com 2, usa 2. A grade `repeat(n, minmax(0, 1fr))` faz os cartões encostarem nas duas bordas.
- **Rationale**: A medição de aceite compara a união dos cartões visíveis com o cartaz. Uma última página alinhada à esquerda com vão à direita reprova. No seed de e2e são 4 cães publicados e 4 livros disponíveis: em 1440 px a conta é 3+1. No seed de exemplo a estante chega ao `LIMIT 8` (3+3+2). Os dois casos precisam encostar nas bordas.
- **Alternatives considered**: Largura fixa e vão à direita (reprova o ± 1 px nessa página). Esconder o resto que não completa uma página (perde conteúdo).
