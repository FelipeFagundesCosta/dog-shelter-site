# Contrato: botão «Ir para a estante» (CQ-019)

Substitui, só nos pontos abaixo, o menu descrito em `specs/012-menu-opcao-i/contracts/cabecalho.md` e a frase da emenda Opção I em `design/design-spec.md` que lista «A estante» como primeiro link destacado.

Não altera o contrato `specs/013-cabecalho-cores-cq018/contracts/cabecalho-cores.md`. Se uma regra daqui exigir mudar cor de «Cão Quixote», da faixa ou do coração do dropdown, pare.

## 1. Markup em `src/components/Cabecalho.astro`

`linksNav` fica só com os quatro links, nesta ordem: `/caes`, `/adocao`, `/transparencia`, `/contato`. Sem `estante: true`. Sem o rótulo «A estante».

Dentro de `<nav id="menu-principal">`, nesta ordem de fonte (não é a ordem visual do celular):

```html
<div class="nav-links">
  <!-- os quatro <a>, aria-current como hoje, via ativo() -->
</div>
<a class="nav-pix-mobile" href="/doar">Doe via PIX</a>
<a class="btn btn-prim nav-cta nav-livros-mobile" href="/doar-livros">
  Quero doar livros <Icone nome="heart" tamanho={18} cor="var(--branco)" />
</a>
<div class="nav-direita">
  <a class="btn-estante btn-laranja" href="/catalogo">
    Ir para a estante
    <Icone nome="livro-aberto" tamanho={16} cor="var(--branco)" />
  </a>
  <div class="doar-ancora">
    <!-- #botao-doar e #painel-doar, iguais aos de hoje, inclusive hidden -->
  </div>
</div>
```

A ordem visual no celular (botão primeiro) vem do CSS (`order: -1`), não desta ordem de fonte. `nav-livros-mobile` tem de aparecer no arquivo antes de `class="doar-ancora"`, com o `nome="heart"` entre os dois: o teste unitário da CQ-018 corta exatamente esse trecho.

O `aria-current="page"` do botão usa `ativo("/catalogo")`, o mesmo critério de prefixo que os outros links. O SVG continua `aria-hidden` (já é assim em `Icone.astro`). Não criar um segundo `<a href="/catalogo">` no cabeçalho.

O `<a>` da faixa permanece com o atributo exatamente `class="btn-faixa-livros"` (aspas fechando logo depois do nome; não escrever `class="btn-faixa-livros btn-laranja"`). Coração tamanho 16 e href `/doar-livros`. Essa string tem de continuar antes de `class="marca"`. Não inverta faixa e marca.

## 2. CSS em `src/styles/global.css`

Não editar o bloco `:root`. Não pôr `overflow-x` em `html` ou `body`.

### Classe compartilhada

A caixa do computador mora num bloco em que `.btn-faixa-livros` é o **último** seletor antes da chave, para a regex de `botoes-contraste.test.ts` continuar casando:

```css
.btn-laranja,
.btn-faixa-livros {
  /* fundo var(--laranja), color var(--branco), height 36px, padding 6px 16px,
     border-radius 999px, border 2px solid var(--laranja), font-weight 800,
     font-size 1.1875rem, line-height 20px, gap 6px, inline-flex, nowrap */
}
.btn-laranja:hover,
.btn-faixa-livros:hover {
  background: var(--laranja-escuro);
  border-color: var(--laranja-escuro);
  color: var(--branco);
}
```

O botão novo herda por ter a classe `btn-laranja` no HTML. A faixa herda por `.btn-faixa-livros`, sem classe extra. Não apague o grupo `a.btn-faixa-livros:any-link` (e `:hover`, `:focus`, `:focus-visible`, `:active`) com `color: var(--branco)`. Inclua `a.btn-estante:any-link` nos mesmos cinco estados.

### Posição

Dentro de `@media (min-width: 1024px)`:

- Conservar um bloco `.barra-nav { ... grid-template-columns: 1fr auto 1fr; ... }` dentro de `@media (min-width: 1024px)`. O teste `faixa-nav` procura essa frase depois dessa media. Esse bloco é o layout usado, não uma sobra.
- `#menu-principal { display: contents; }` só no desktop, para `.nav-links` e `.nav-direita` virarem itens da grade. Confira no snapshot de acessibilidade que o landmark `navigation` "Principal" continua. Se sumir, não deixe a nav cobrindo a marca: `pointer-events` não pode roubar o clique do logo.
- `.nav-links`: coluna 2, `justify-self: center`, flex, `align-items: center`. Links com `white-space: nowrap`. Gap 22 px de 1024 a 1439 e 34 px a partir de 1440, podendo cair até 12 px só em 1024–1439 se a linha não couber.
- `.nav-direita`: coluna 3, `justify-self: end`, flex, `align-items: center`, vão 10 px (8 px se precisar em 1024–1439). Quando `#botao-doar` está `hidden`, `.doar-ancora` não deve ocupar vão (pode usar `:has(#botao-doar[hidden]) { display: none }` no desktop e voltar a `display: block` / `position: relative` no compacto).
- `#menu-principal #painel-doar a` repete o visual atual do item do painel, com especificidade maior que `#menu-principal a`. «Doar livros» continua sem coração.
- `.nav-pix-mobile` e `.nav-livros-mobile` continuam `display: none` no desktop.
- Remover todas as regras `.nav-estante`.

Abaixo de 1024 px:

- `.nav-direita` e `.nav-links`: `display: contents`.
- `.doar-ancora`: `display: none`.
- `.btn-estante`: `order: -1` (primeiro item, embora no HTML venha depois), largura 100%, padding 15 px 26 px, altura automática (não deixar os 36 px do bloco compartilhado vencerem: esta regra vem depois ou é mais específica), raio 999 px, borda 2 px `var(--laranja)`, fundo `var(--laranja)`, texto branco, peso 800, `font-size: 1.1875rem`, `gap: 6px`, `inline-flex`, `justify-content: center`, `white-space: nowrap`, `border-bottom: none`. O bloco compartilhado de 36 px pode ficar dentro de `@media (min-width: 1024px)` para não vazar para o celular.
- Hover do botão no celular: fundo `var(--laranja-escuro)`, texto branco.

### Indicador

- Apagar o fundo pêssego de `#menu-principal a[aria-current="page"]`.
- `.nav-links a[aria-current="page"]`: `background: transparent`, `color: var(--marinho)`, `font-weight: 800`, `text-decoration: underline`, `text-decoration-thickness: 2px`, `text-decoration-color: var(--marinho)` (`#0F2A48`), `text-underline-offset: 4px`. Sem padding de pílula.
- `.btn-estante { position: relative; }`
- `.btn-estante[aria-current="page"]::after`: `content: ""`, `position: absolute`, `left: 10px`, `right: 10px`, `height: 2px`, `bottom: -4px`, `background: var(--marinho)`, `pointer-events: none`.
- O outline global `:focus-visible` (3 px sólido `var(--marinho)`, offset 2 px) não é sobrescrito no botão.

### Folga e nowrap

- Links de `.nav-links` e `.btn-estante`: `white-space: nowrap`.
- Entre 1024 e 1439 px, se 1024, 1100 ou 1280 rolarem na horizontal ou quebrarem linha: `padding-inline` de `.barra-nav` e `.faixa-topo` pode ir de 32 px até 16 px. Não mexer no padding de 64 px que vale a partir de 1440. Não mexer em `.miolo`.

### Alturas que não mudam

146 px (topo ≥ 1440), 130 px (topo 1024–1439), 56 px (rolado ≥ 1440), 52 px (rolado 1024–1439), incluindo o fio. Compacto, sombra, transições e `prefers-reduced-motion` ficam como estão.

## 3. Emenda em `design/design-spec.md`

Acrescentar ao fim, sem apagar as emendas anteriores:

## Emenda 2026-12-08 — botão «Ir para a estante» (CQ-019)

Esta emenda prevalece sobre a lista de cinco links da emenda «cabeçalho Opção I» e sobre o fundo pêssego do link atual. Não prevalece sobre a emenda de cores da CQ-018. PNG, `figma-fonte/` e `design/frontend.json` não mudam.

- «A estante» sai dos links. Ficam Cães ajudados, Adoção, Transparência e Contato, centralizados. À direita, na mesma linha, o botão «Ir para a estante» (`/catalogo`), mesma pílula de «Quero doar livros» da faixa (fundo `#D35013`, texto branco 19 px peso 800, altura 36 px), ícone de livro à direita, 16 px, branco. A cor de repouso é a mesma na estante e nas outras páginas. Com o ponteiro, acompanha o escurecimento já usado por «Quero doar livros» (`#B8460F`).
- Página atual: risco de 2 px em `#0F2A48` sob o botão (vão de cerca de 2 px, sem aumentar a barra) e sob o link de texto atual. Sem fundo pêssego e sem sublinhado laranja.
- Barra rolada: o botão fica imediatamente à esquerda de «Doar», mesma altura 36 px e mesma letra 19 px.
- Celular: o botão é o primeiro item do menu, largura total, mesma grossura da pílula «Quero doar livros» do menu; esse último continua no fim, com o coração de hoje.
- Contraste medido: branco `#FFFFFF` sobre `#D35013` = 4,26:1 (luminância do laranja 0,196). Texto 19 px peso 800, acima de 18,66 px, tratado como texto grande (mínimo 3:1). A cor não muda. O implementador completa esta frase com o `font-size` e o `font-weight` lidos no navegador.

## 4. Fora deste contrato

Não editar `src/scripts/cabecalho.ts`, `cabecalho-estado.ts`, `Icone.astro` (o nome `livro-aberto` já existe), `.github/workflows`, wrangler, testes `cabecalho-cores-cq018.*`, `botoes-contraste.test.ts` e o spec protegido `tests/e2e/botao-estante-cq019.spec.ts`.
