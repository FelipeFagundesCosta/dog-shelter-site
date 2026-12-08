# Research: Cores do cabeçalho e coração do dropdown

## 1. Por que o título não está marinho no navegador

- **Decision**: Dar cor própria `var(--marinho)` a `.marca-nome` e neutralizar o destaque só dentro de `.marca .marca-texto` (fundo transparente, padding 0, peso 400, sem pêssego e sem `--laranja-escuro`). Travar também `a.marca:any-link` (hover, focus, focus-visible, active) em `--marinho`. Não editar o primeiro bloco `.marca-texto` (por volta da linha 600).
- **Rationale**: O cabeçalho usa `<span class="marca-texto">` em volta do título. O mesmo nome de classe é o destaque do miolo: em `src/styles/global.css` o primeiro `.marca-texto` põe `background: var(--pessego)`, `padding: 0 6px` e `color: var(--laranja-escuro)` (`#B8460F`). O segundo bloco, no cabeçalho, só muda `display`. O título não tem cor própria e herda o laranja. Playwright na home, sem servidor reaproveitado de outro checkout, mediu `header .marca .marca-nome` como `rgb(184, 70, 15)`. O subtítulo `.marca-sub` já declara `--laranja-tinta` e fica por cima dessa herança. No Figma (`design/figma-fonte/opcao-a-home-desktop.txt`, função `T`), texto sem `c` usa `C.navy` (`#0F2A48`). «CÃO QUIXOTE» não passa cor; «SEBO SOLIDÁRIO» passa `C.orange`. Além disso, `a:visited` pinta o `<a class="marca">` com `--boina` porque perde para a especificidade 0,1,1; isso não é a cor que o teste vê hoje, mas volta a aparecer se o miolo deixar de ter cor própria.
- **Alternatives considered**: Mudar o primeiro `.marca-texto` ou o token `--marinho` ou o arquivo do logo. Rejeitado: o destaque do hero e do megafone precisa continuar pêssego com texto `#B8460F`, e o token já é `#0F2A48`. Só `a.marca:any-link`. Rejeitado: não vence a cor declarada no `span.marca-texto`.

## 2. Por que «Quero doar livros» não permanece branco

- **Decision**: Acrescentar, dentro de `@media (min-width: 1024px)`, o grupo `a.btn-faixa-livros:any-link` até `:active` com `color: var(--branco)`, no mesmo formato de `a.btn-prim:any-link` (linhas 265–281 de `global.css`). Manter o bloco `.btn-faixa-livros` que já tem fundo `--laranja` e texto `--branco`.
- **Rationale**: `.btn-faixa-livros` (0,1,0) perde para `a:visited` (0,1,1). Depois de abrir `/doar-livros`, o rótulo fica `#284C7A` sobre `#D35013`, contraste 2,05:1, abaixo de 3:1. `.btn-faixa-livros:hover` (0,2,0) já vence `a:visited` e já é branco; o buraco é o repouso visitado e qualquer estado sem regra mais forte. Branco sobre `#D35013` mede 4,26:1. 19 px com peso 800 é texto grande (negrito a partir de 14 pt). AA de texto grande pede 3:1. O fundo não muda.
- **Alternatives considered**: Fundo `--laranja-escuro` para subir o contraste do branco. Rejeitado na spec 012 e de novo aqui: 4,26:1 já passa e o critério de parada do CQ-018 (branco sem AA sem mudar fundo) não dispara.

## 3. «Doe via PIX» continua pêssego, inclusive visitado

- **Decision**: Grupo `a.btn-faixa-pix:any-link` até `:active` com `color: var(--pessego)`. Não mudar `border: 2px solid var(--pessego)` nem `background: transparent` do bloco `.btn-faixa-pix`. Não editar as expectativas `rgb(248, 206, 153)` de `tests/e2e/cabecalho-opcao-i.spec.ts`.
- **Rationale**: A mesma `a:visited` pinta o PIX com `--boina` depois que a pessoa abre `/doar`. Borda não é afetada, porque `a:visited` só declara `color`. Pêssego sobre `#0F2A48` mede 9,88:1. No hover o fundo já vai para `--painel` (`#16335C`); pêssego sobre esse fundo mede 8,59:1. Os dois passam AA de texto normal.
- **Alternatives considered**: Texto branco no PIX, como o rascunho anterior do pedido. Rejeitado pelo Felipe em 08/12/2026 09:46.

## 4. Coração só no botão «Doar»

- **Decision**: Apagar a única linha `<Icone nome="heart" tamanho={16} cor="var(--laranja)" />` dentro de `#painel-doar` em `src/components/Cabecalho.astro` (o link `href="/doar-livros"`). Não apagar os corações de `.btn-faixa-livros`, `.nav-livros-mobile` nem `#botao-doar`.
- **Rationale**: O arquivo tem quatro `nome="heart"`. Só o do painel usa `cor="var(--laranja)"`. O contrato da spec 012 pedia esse ícone; o CQ-018 o revoga. O botão «Doar» continua com coração e chevron brancos.
- **Alternatives considered**: Esconder o ícone com CSS. Rejeitado: o critério pede o ícone ausente no markup do painel, não um `display: none`.

## 5. O que o teste automático consegue ver

- **Decision**: Playwright mede a cor do título (hoje `rgb(184, 70, 15)`, alvo `rgb(15, 42, 72)`) e o fundo do bloco da marca. Vitest lê o CSS para o estado visitado, que `getComputedStyle` não revela, e para o destaque do miolo continuar pêssego.
- **Rationale**: A cor laranja do título é declarada no elemento, então o Playwright vê. A cor de `a:visited` não. O unitário falha enquanto faltarem `color` em `.marca-nome`, a regra `.marca .marca-texto` e os grupos `:any-link`, e enquanto `#painel-doar` ainda tiver `nome="heart"`.
- **Alternatives considered**: Só o unitário. Rejeitado: o critério do Felipe pede a cor computada na página.

## 6. Design e harness

- **Decision**: Emenda textual no fim de `design/design-spec.md`. Sem PNG, sem `frontend.json`, sem `figma-fonte`. Sem harness de pesquisa.
- **Rationale**: Decisão do Felipe. Não há escolha de stack nem API externa para checar em documentação de terceiros. As fontes primárias são o CSS, o componente e o script do Figma citados acima.
- **Alternatives considered**: Atualizar os PNG da Opção A. Rejeitado: a Opção I já divergiu do PNG de propósito, e o Felipe pediu só a emenda.
