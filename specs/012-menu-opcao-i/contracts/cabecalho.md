# Contrato: cabeçalho público Opção I

Fonte visual: `medidas.json` e `opcao-I.html` em `/home/felipe/Documents/WebDev/.orquestracao/pipeline/entrada/CQ-017-refs/`. Tipografia do site (Lilita One, Nunito, Alegreya), não a fonte de fallback do render.

Quem mede o grude e a altura visível usa `.site-cabecalho`, não o espaçador.

## 1. Markup (`src/components/Cabecalho.astro`)

```html
<div class="cabecalho-espaco">
  <header class="site-cabecalho">
    <div class="faixa-topo">
      <span class="texto-curto">Todo livro vendido vira cuidado animal.</span>
      <span class="texto-longo">Todo livro vendido vira cuidado para um animal comunitário.</span>
      <div class="faixa-acoes">
        <!-- só se settings.instagram_url -->
        <a class="faixa-insta" href="..." target="_blank" rel="noopener noreferrer" aria-label="...">
          <Icone nome="insta" tamanho={16} cor="var(--pessego)" />
        </a>
        <a class="btn-faixa-pix" href="/doar">Doe via PIX</a>
        <a class="btn-faixa-livros" href="/doar-livros">
          Quero doar livros <Icone nome="heart" tamanho={16} cor="var(--branco)" />
        </a>
      </div>
    </div>
    <div class="barra-nav">
      <a class="marca" href="/">
        <img src="/brand/logo.webp" alt="" width="56" height="56" />
        <span class="marca-texto">
          <span class="marca-nome">Cão Quixote</span>
          <span class="marca-sub">Sebo solidário</span>
        </span>
      </a>
      <button type="button" id="botao-menu" aria-controls="menu-principal" aria-expanded="false" aria-label="Abrir menu">
        <!-- ícones menu / x como hoje -->
      </button>
      <nav id="menu-principal" aria-label="Principal">
        <a class="nav-estante" href="/catalogo">
          <Icone nome="livro-aberto" tamanho={17} cor="var(--laranja)" />
          A estante
        </a>
        <!-- Cães ajudados, Adoção, Transparência, Contato, sem classe nav-estante -->
        <a class="nav-pix-mobile" href="/doar">Doe via PIX</a>
        <a class="btn btn-prim nav-cta nav-livros-mobile" href="/doar-livros">
          Quero doar livros <Icone nome="heart" tamanho={18} cor="var(--branco)" />
        </a>
      </nav>
      <div class="doar-ancora">
        <button type="button" id="botao-doar" aria-expanded="false" aria-controls="painel-doar" aria-haspopup="true">
          Doar
          <Icone nome="heart" tamanho={16} cor="var(--branco)" />
          <Icone nome="chevron" tamanho={16} cor="var(--branco)" />
        </button>
        <div id="painel-doar" hidden>
          <a href="/doar">
            <span class="doar-titulo">Doar via PIX</span>
            <span class="doar-apoio">Qualquer valor ajuda</span>
          </a>
          <a href="/doar-livros">
            <span class="doar-titulo">Doar livros</span>
            <Icone nome="heart" tamanho={16} cor="var(--laranja)" />
            <span class="doar-apoio">Livros parados viram cuidado</span>
          </a>
        </div>
      </div>
    </div>
    <hr class="fio" />
  </header>
</div>
```

O coração de «Doar livros» fica ao lado do título, `aria-hidden` pelo `Icone`. O nome acessível do link é «Doar livros».

`aria-current="page"` na função `ativo` que já existe. Não marcar `/doar` como A estante nem como doar-livros.

Scripts, nesta ordem, no fim do componente:

1. `import "../scripts/menu.ts"`
2. `import "../scripts/cabecalho.ts"`

## 2. Ícones (`src/components/Icone.astro`)

Acrescentar, sem mudar `book`, `heart`, `insta`:

- `livro-aberto`: `<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>`
- `chevron`: `<path d="m6 9 6 6 6-6"/>`

O traço do componente continua 2.

## 3. Rótulo do Instagram (`src/lib/instagram-rotulo.ts`)

`rotuloInstagram(url: string): string`

- trim.
- Se começa com `@`, o arroba é esse texto.
- Se parece URL (`http` ou contém `instagram.com`), o arroba é `@` + primeiro segmento do caminho, se houver.
- Se é um nome só (sem espaço e sem `://`), o arroba é `@` + o nome.
- Com arroba: `Instagram ${arroba} (abre em nova aba)`.
- Sem arroba legível: `Instagram (abre em nova aba)`.

O `href` continua a função que já está no componente: `@nome` vira `https://instagram.com/nome`; `http` permanece; o resto vira `https://instagram.com/` + texto.

Não há texto visível além do SVG.

## 4. Estado puro (`src/scripts/cabecalho-estado.ts`)

```ts
export const LIMIAR_COMPACTA = 80;
export const LIMIAR_EXPANDE = 24;

export function proximoCompacto(compacto: boolean, scrollY: number): boolean {
  if (!compacto && scrollY >= LIMIAR_COMPACTA) return true;
  if (compacto && scrollY <= LIMIAR_EXPANDE) return false;
  return compacto;
}
```

## 5. Script de DOM (`src/scripts/cabecalho.ts`)

- Adiciona `js` em `document.documentElement` (idempotente com `menu.ts`).
- Só aplica `compacto` em `.site-cabecalho` quando `matchMedia("(min-width: 1024px)")` casa. Fora disso, tira `compacto` e fecha o painel.
- `scroll` passive. Não ler `offsetHeight`, `getBoundingClientRect` nem `scrollHeight` nesse handler.
- Na carga, se a media casa e `scrollY >= 80`, liga `compacto` já.
- Ao desligar `compacto`, fecha o painel (`hidden`, `aria-expanded="false"`).
- Botão: clique alterna. Enter e Espaço são o clique nativo de `<button>`.
- Esc com painel aberto: fecha e `focus()` no `#botao-doar`.
- `pointerdown` no document: se o alvo não está no `#botao-doar` nem no `#painel-doar`, fecha.
- `focusout` do painel: se `relatedTarget` não está no painel nem é o botão, fecha.
- Clique num link do painel: fecha (a navegação segue).
- `change` da media query: abaixo de 1024, limpa `compacto` e fecha o painel.

## 6. CSS (`src/styles/global.css`)

Não acrescentar `overflow-x` em `html` nem `body`. Não editar regras de `.carrossel-seta` nem o bloco `.secao-painel .carrossel :focus-visible`. Não editar `.admin-topo-marinho`.

### Foco na faixa

`.faixa-topo :focus-visible { outline-color: var(--pessego); }`

O contorno global de 3 px marinho fica invisível no marinho.

### Espaçador e posição

Sem `js`, de 1024 px em diante: `.site-cabecalho { position: sticky; top: 0; z-index: 30; }`. `.cabecalho-espaco` não tem altura forçada. `#botao-doar` e `#painel-doar` não aparecem.

Com `html.js` e `min-width: 1024px`:

- `.cabecalho-espaco { height: 130px; }`
- `.site-cabecalho { position: absolute; inset: 0 auto auto 0; width: 100%; height: 130px; z-index: 30; }`
- `.site-cabecalho.compacto { position: fixed; top: 0; left: 0; right: 0; height: 52px; box-shadow: 0 8px 16px rgba(15, 42, 72, 0.25); }`

Com `html.js` e `min-width: 1440px`:

- espaçador e cabeçalho no topo: altura 146 px
- compacto: altura 56 px

Abaixo de 1024 px, `.cabecalho-espaco` e `.site-cabecalho` voltam a altura automática e posição estática, mesmo com `.compacto`. O botão Doar e o painel não aparecem.

Transição, só com `js`, em `.site-cabecalho`, `.faixa-topo` e `.marca img`: `200ms ease` em altura, opacidade e transform. O espaçador não transiciona.

`@media (prefers-reduced-motion: reduce)` em bloco novo (não dentro do bloco do carrossel): esses três ficam com `transition: none`.

`scroll-padding-top` de `html`: 52 px a partir de 1024 px, 56 px a partir de 1440 px. Apagar o `15rem`.

### Faixa (topo)

Altura 52 px, `display: flex`, `align-items: center`, `justify-content: space-between`, fundo `--marinho`, texto `--creme`, Nunito 700 14 px. Padding 8 px 32 px de 1024 a 1439, 8 px 64 px a partir de 1440. Abaixo de 1024: texto curto visível, texto longo escondido, faixa centralizada, `.faixa-acoes { display: none }`. De 1024 em diante: o inverso do texto, `.faixa-acoes` em flex, `align-items: center`, `gap: 10px`.

`.site-cabecalho.compacto .faixa-topo { display: none; }` a partir de 1024 px.

### Botões da faixa

Os dois: `box-sizing: border-box`, altura 36 px, padding `6px 16px`, raio 999 px, Nunito 800, `inline-flex`, `align-items: center`, `white-space: nowrap`, `text-decoration: none`, `line-height: 20px`.

- `.btn-faixa-pix`: fundo transparente, borda 2 px `--pessego`, texto `--pessego`, fonte 14 px. Hover: fundo `--painel`.
- `.btn-faixa-livros`: fundo e borda 2 px `--laranja`, texto `--branco`, fonte 19 px, gap 6 px com o ícone. Hover: fundo e borda `--laranja-escuro`, texto continua `--branco`.

### Menu creme

`.barra-nav` a partir de 1024 px: `display: grid`, `grid-template-columns: 1fr auto 1fr`, `align-items: center`, `column-gap: 24px`. Marca `justify-self: start`. `#menu-principal` `justify-self: center`. `.doar-ancora` `justify-self: end`. Sem `margin-left: 44px` em `#menu-principal`.

Padding da `.barra-nav`: 14 px 32 px de 1024 a 1439 no topo (a caixa do menu dá 76 px com o logo de 48 px), 18 px 64 px a partir de 1440 (92 px com o logo de 56 px). No compacto o padding vertical é 7 px e a altura total do header (menu + fio de 2 px) é a da barra (52 ou 56). Travar a altura do header em px, para o sublinhado de 3 px não esticar a medida.

Fio: 2 px `--marinho`, margem 0, de ponta a ponta, dentro do header.

### Marca

| Estado | img | nome | subtítulo |
| --- | --- | --- | --- |
| Topo ≥ 1440 | 56 px | Lilita 26 px, lh 1, maiúsculas, marinho | Nunito 800 11 px, ls 0.18em, maiúsculas, `--laranja-tinta` |
| Topo 1024–1439 | 48 px | 22 px | 10 px, mesma cor |
| Compacto ≥ 1440 | 40 px | 20 px | `display: none` |
| Compacto 1024–1439 | 36 px | clip visual (continua no accessibility tree; não usar `display: none`) | `display: none` |
| &lt; 1024 | 44 px (como hoje) | 20 px | 9 px |

Gap marca/texto 12 px no topo e 10 px no compacto de 1440. No compacto de 1024 a imagem fica sozinha na vista.

### Links

`#menu-principal` no desktop: `display: flex`, `align-items: center`, sem borda nos links. Gap: 22 px (1024 topo), 34 px (≥ 1440 topo), 16 px (1024 compacto), 28 px (≥ 1440 compacto). Se a linha estourar, o gap pode cair até 12 px. Não criar rolagem horizontal.

`.nav-estante`: `inline-flex`, `align-items: center`, `gap: 7px`, `white-space: nowrap`, Nunito 800, cor `--laranja-tinta`, `border-bottom: 3px solid var(--laranja)`, `padding-bottom: 3px`, fundo transparente mesmo com `aria-current="page"`. Fonte: 16 px no topo de 1024, 18 px no topo de 1440, 15 px no compacto de 1024, 16 px no compacto de 1440. Ícone 17 px no topo de 1440 e 15 px nos outros estados desktop (atributo ou classe; o tamanho pode ser 15 px em todos se 17 px estourar a linha — preferir 17 / 15 como o mockup).

Os outros links desktop: Nunito 700, cor `--marinho`, sem borda. Fonte: 15 px topo 1024, 16 px topo 1440, 14 px compacto 1024, 15 px compacto 1440.

`aria-current="page"` nos que não são `.nav-estante`, só desktop: fundo `--pessego`, cor `--marinho`, peso 800, padding 2 px 6 px, raio 3 px. A regra de `.nav-estante` vem depois e ganha no empate, para o pêssego não pintar A estante.

### Doar

`#botao-doar`: escondido por padrão. Visível só em `html.js .site-cabecalho.compacto` a partir de 1024 px. Mesma caixa dos botões da faixa (36 px, padding 6 px 16 px, Nunito 800 19 px, branco sobre `--laranja`, raio 999, gap 6 px). Hover `--laranja-escuro` com texto branco.

`.doar-ancora { position: relative; }`

`#painel-doar`: `position: absolute`, `top: calc(100% + 8px)`, `right: 0`, `width: 310px`, `z-index: 5`, fundo `--creme`, borda 2 px `--marinho`, raio 16 px, sombra `0 10px 24px rgba(15, 42, 72, 0.28)`, padding 8 px. Cada link: padding 12 px 14 px, raio 10 px, `display: block`, `text-decoration: none`. Do segundo em diante, `border-top: 1px solid rgba(15, 42, 72, 0.2)`. Título Nunito 800 16 px `--marinho`. Apoio Nunito 400 13.5 px `--boina`, sem opacity. Hover do item: fundo `--papel`.

### Celular (&lt; 1024)

Manter `#botao-menu` 44×44, borda marinho 1.5 px, raio 12. `#menu-principal:not(.aberto) { display: none }` (a regra atual). `.nav-pix-mobile` visível no painel, escondido de 1024 em diante. `.nav-livros-mobile` largura total, margem superior 8 px, fonte 19 px, padding 15 px 26 px, branco sobre `--laranja`. Não usar a classe `nav-pix` (a regra antiga que esconde `.nav-pix` no celular não pode esconder o Pix do painel).

`.nav-estante` no celular: cor, peso, ícone e sublinhado laranja; a separação dos outros links continua o fio de 1 px. Não duplicar dois fios.

Cabeçalho fechado ≤ 140 px.

## 7. Testes

### Novos unitários

`tests/unit/cabecalho-estado.test.ts`: a tabela do `data-model.md`. Incluir 79 → continua falso, 80 → verdadeiro, compacto com 25 → continua verdadeiro, compacto com 24 → falso.

`tests/unit/instagram-rotulo.test.ts`:

- `@caoquixote.exemplo` → `Instagram @caoquixote.exemplo (abre em nova aba)`
- `https://instagram.com/caoquixote.exemplo` → o mesmo com esse arroba
- `caoquixote` → `Instagram @caoquixote (abre em nova aba)`
- `https://example.com/` → `Instagram (abre em nova aba)`

### Novo e2e `tests/e2e/cabecalho-opcao-i.spec.ts`

Viewport antes de `goto`. Não encadear resize e clique no mesmo instante.

1. Home 1440, scroll 0: `.site-cabecalho` altura entre 144 e 148. Faixa visível com a frase longa. `.btn-faixa-pix` visível, href `/doar`, borda pêssego, fundo transparente, texto pêssego, altura 36 ± 1. `.btn-faixa-livros` href `/doar-livros`, fundo `rgb(211, 80, 19)`, texto branco, fonte 19 px, altura 36 ± 1. Sem link «Como doar» no `header`. O `main` da home ainda tem um «Como doar». Links visíveis do `#menu-principal`, nesta ordem: A estante, Cães ajudados, Adoção, Transparência, Contato. Cor de A estante `rgb(161, 60, 13)`. Borda inferior `rgb(211, 80, 19)`. `#botao-doar` não visível. Sem link de Instagram no header (seed e2e nulo). `overflow-x` computado de `html` e `body` é `visible`. `scrollWidth <= clientWidth + 1`.
2. O mesmo em 1024×800, altura do header entre 128 e 132.
3. `/catalogo` em 1440: A estante tem `aria-current="page"` e fundo transparente. `/caes`: Cães ajudados tem `aria-current="page"` e fundo `rgb(248, 206, 153)`; A estante não tem `aria-current` e não tem fundo pêssego.
4. 1440, `scrollTo(0, 120)`: header `y` entre 0 e 1, altura entre 53 e 59, faixa não visível, `#botao-doar` visível, texto Doar. `scrollTo(0, 40)`: continua compacto. `scrollTo(0, 10)`: compacto sai, faixa volta, altura de topo.
5. Dropdown em 1440 depois de `scrollTo(0, 120)`: `aria-expanded` false, `aria-controls="painel-doar"`, `aria-haspopup="true"`. Clique abre (`true`, painel visível). Textos «Qualquer valor ajuda» e «Livros parados viram cuidado». href `/doar` e `/doar-livros`. Esc fecha e o foco é `#botao-doar`. Clique abre de novo; clique em `body` (fora) fecha. Enter no botão focado abre. Tab até sair do painel fecha.
6. CLS: no scroll 0, guardar `rect.top + scrollY` do `main h1` (ou do primeiro filho de `#conteudo` se não houver h1). Depois de `scrollTo(0, 120)`, o mesmo número difere no máximo 1. `(topDepois - topAntes) + (scrollDepois - scrollAntes)` absoluto ≤ 1.
7. `emulateMedia({ reducedMotion: "reduce" })` antes do goto. Depois de rolar, `getComputedStyle` de `.site-cabecalho`, `.faixa-topo` e `.marca img` tem `transition-duration` `0s` (ou lista só de `0s`).
8. Contexto com `javaScriptEnabled: false`, 1440, home: «Doe via PIX» e «Quero doar livros» visíveis, `#botao-doar` ausente ou não visível, A estante visível.
9. 390×844: header fechado altura ≤ 140. `#botao-menu` abre, Esc fecha e devolve o foco. Painel sem «Como doar», com os cinco links, «Doe via PIX» e «Quero doar livros». `scrollTo(0, 500)`: `boundingBox` do header tem `y < 0`. Sem rolagem horizontal. Repetir a checagem de rolagem horizontal em 1024 e 1440.
10. `page.goto("/doar-livros")` status 200.

### Atualizar, sem apagar o que não é menu

- `tests/e2e/cabecalho.spec.ts`: o vão 48–72 px e o CTA à direita de Contato na mesma linha deixam de ser o desenho. No topo de 1440, o centro horizontal de `#menu-principal` fica a no máximo 24 px do centro da viewport. «Quero doar livros» está na faixa (y menor que o de Contato). Manter o teste do hambúrguer em 390, inclusive altura ≤ 140 e Esc.
- `tests/e2e/cq016-publico.spec.ts`: o teste que rola 800 px continua exigindo `.site-cabecalho` com `y` entre 0 e 1. A altura passa a ser a barra (56 ± 3 em 1440, 52 ± 3 em 1024), não «Pix btn-prim ao lado de Quero doar livros». Faixa sem «Doe via PIX» visível nesse estado (a faixa nem está visível). O Pix visível do header, depois de abrir `#botao-doar`, tem href `/doar`. Não afrouxar `y`. Não mudar os testes de borda, megafone 3 px, folga do kicker nem «sem rolagem horizontal».
- `tests/e2e/design-fidelity.spec.ts` no teste «home fidelidade 1440»: o link «Quero doar livros» continua branco, fundo `rgb(211, 80, 19)`, fonte 19 px. O padding deixa de ser `15px 26px` e passa a ser `6px 16px`. Não mudar o teste «home CTA menu mobile 390» (19 px, branco, `rgb(211, 80, 19)`). Não mudar «home 1440 hero e PIX» (pelo menos três «Doe via PIX» com href `/doar` no topo, sem rolar: faixa + seção + rodapé).
- `tests/unit/faixa-nav.test.ts`: deixar de exigir `margin-left: 44px` e o `inline-flex` antigo de `.faixa-topo-extra a`. Exigir, no CSS de desktop, `grid-template-columns: 1fr auto 1fr` em `.barra-nav` e a ausência de `margin-left: 44px` em `#menu-principal`.
- `tests/unit/botoes-contraste.test.ts`: a regra `#menu-principal a.nav-cta:any-link` com `--branco` permanece (botão do celular). Acrescentar que `.btn-faixa-livros` e `#botao-doar` declaram `color: var(--branco)` e que o hover deles também é branco.

`tests/e2e/botoes-contraste.spec.ts` olha o fantasma «Como doar» dentro de `main`. Não mudar.

`tests/e2e/admin-sair.spec.ts` espera `.site-cabecalho` na home depois de Sair. Continua válido. Não editar `admin-ux.spec.ts` nem `doar-pix.spec.ts` se não falharem.

## 8. Design

Em `design/design-spec.md`, emenda **2026-12-08 — cabeçalho Opção I**. Ela prevalece sobre o bloco «Navegação» da seção 2, sobre a frase do vão de 56 px e sobre os dois primeiros pontos da emenda 2026-12-03 (sticky único e Pix ao lado de Quero doar livros). Não prevalece sobre as bordas de `/doar-livros`. Não trocar PNG, `figma-fonte/` nem `frontend.json`.

A emenda resume: cinco links, sem «Como doar» no menu; faixa com os dois botões no topo; barra fina ao rolar; alturas 146 / 130 / 56 / 52; letras de A estante e do subtítulo em `--laranja-tinta`; recuo do cabeçalho 64 / 32 sem mudar `.miolo`.

## 9. Não fazer

- Não editar `.github/workflows`, wrangler, `.dev.vars`, bindings, `scripts/seed-e2e.sql`.
- Não imprimir senha, e-mail de bypass nem `.dev.vars`.
- Não mudar hero, carrossel, rodapé, páginas internas, admin.
- Não dar push, não abrir PR, não commitar na `main`.
- Commits pequenos em português, Conventional Commits, só na branch `012-menu-opcao-i`.
