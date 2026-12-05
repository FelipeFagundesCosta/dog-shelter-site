# Contrato: páginas públicas

Medidas para o implementador e para o e2e. Tokens já existentes em `src/styles/global.css` (`--laranja` `#d35013`, `--branco` `#ffffff`, `--marinho` `#0f2a48`, `--creme` `#f9e9c8`).

## Cabeçalho

De 1024 px em diante, `.site-cabecalho`:

- `position: sticky`
- `top: 0`
- `z-index: 30` (o skip `.pular:focus` continua em 1000)

Abaixo de 1024 px, sem sticky.

Na mesma media de 1024 px, `html { scroll-padding-top: 15rem; }`.

Markup do menu, dentro de `#menu-principal`, depois dos links de texto e no lugar do CTA solto:

```html
<span class="nav-acoes">
  <a class="btn btn-prim nav-cta nav-pix" href="/doar">Doe via PIX</a>
  <a class="btn btn-prim nav-cta" href="/doar-livros">Quero doar livros …</a>
</span>
```

O segundo link conserva o ícone de coração que já tem.

CSS obrigatório:

- De 1024 px em diante, `.nav-acoes` é `inline-flex`, `align-items: center`, `gap: 12px`, `margin-left: auto`, `flex: 0 0 auto`.
- `#menu-principal` nessa media ganha `flex-wrap: wrap` e `row-gap: 12px`. Não remover `margin-left: 44px` nem o `gap` que o teste de faixa exige. Se a linha estourar entre 1024 e 1199 px, o gap entre os links de texto pode cair até 16 px. Os botões não encolhem.
- `#menu-principal a.nav-cta` deixa de ter `margin-left: auto`. Os dois botões ficam juntos dentro de `.nav-acoes`.
- Abaixo de 1024 px, `.nav-acoes { display: contents; }` e `#menu-principal a.nav-pix { display: none; }`. Essa regra de `display: none` vem depois da regra que põe `display: inline-flex` em `.nav-cta`, para ganhar no empate de especificidade.
- `.nav-pix-mobile` permanece como está (escondido de 1024 px em diante, visível no menu aberto abaixo disso).

`.faixa-topo-extra` não contém mais o link do Pix. O Instagram, quando `instagram_url` existe, continua lá. A regra `.faixa-topo-extra a { display: inline-flex; align-items: center; gap: 8px; }` dentro de `@media (min-width: 1024px)` permanece, para `tests/unit/faixa-nav.test.ts`.

Não criar rolagem horizontal da página em 390, 768, 1024 e 1440. `overflow-x: clip` em `html` não serve de desculpa: o e2e mede `scrollWidth` e `clientWidth`.

Não editar `src/scripts/menu.ts`, `src/scripts/carrossel.ts`, nem as regras `.carrossel-seta:focus-visible` e `.secao-painel .carrossel-seta:focus-visible`.

## E2E do cabeçalho (`tests/e2e/cq016-publico.spec.ts`)

Em `/`, viewports 1440×900 e 1024×800:

1. `window.scrollTo(0, 800)`. O `boundingBox` de `.site-cabecalho` tem `y` ≤ 1 e altura > 40.
2. `.faixa-topo-extra` tem zero links com nome acessível "Doe via PIX".
3. `#menu-principal` tem um link "Doe via PIX" visível, `href="/doar"`, classe `btn-prim`. O fundo computado é `rgb(211, 80, 19)` e a cor do texto é `rgb(255, 255, 255)`, iguais aos de "Quero doar livros".
4. A direita do Pix é ≤ a esquerda de "Quero doar livros", e a esquerda do segundo menos a direita do primeiro é ≤ 32.
5. `document.documentElement.scrollWidth` ≤ `clientWidth` + 1.

Em 390×844, menu aberto (`aria-expanded` true): exatamente um link visível "Doe via PIX", `href="/doar"`. O link `.nav-pix` não está visível.

Skip, em 1440, na home: focar `.pular`, pressionar Enter, e o topo de `#conteudo` fica ≥ a base de `.site-cabecalho` menos 1 px.

`tests/e2e/design-fidelity.spec.ts` ("home 1440 hero e PIX") continua exigindo pelo menos três "Doe via PIX" visíveis com `href="/doar"`. No desktop isso passa com o botão do menu, o da seção "Para onde vai cada real" e o do rodapé. Não apagar esses dois últimos.

## Bordas de `/doar-livros`

Em `:root`, `--borda-card: 2px`.

```css
.pagina-doar-livros .passo-card,
.pagina-doar-livros .caixa-aceita,
.pagina-doar-livros .caixa-recusa,
.pagina-doar-livros .cartao,
.pagina-doar-livros .megafone-box {
  border-style: solid;
  border-color: var(--marinho);
  border-width: var(--borda-card);
}
```

Não alterar `border-radius` nem `background` dessas classes no nível global. Não alterar `.megafone-box` fora de `.pagina-doar-livros`.

E2E no mesmo arquivo, rota `/doar-livros`, viewports 1440, 1024 e 390. Para cada um destes locators, `count() >= 1` e `border-top-width` computado igual a `2px`:

- `.pagina-doar-livros .passo-card`
- `.pagina-doar-livros .caixa-aceita`
- `.pagina-doar-livros .caixa-recusa`
- `.pagina-doar-livros .cartao`
- `.pagina-doar-livros .megafone-box`

Os cinco valores são iguais entre si. `getComputedStyle(documentElement).getPropertyValue("--borda-card").trim()` é `2px`.

Na home, em 1440, `.megafone-box` (fora de `.pagina-doar-livros`) continua com `border-top-width` `3px`.

## Folga de `/transparencia`

Em `src/pages/transparencia.astro`, o `div.miolo` perde o `style` inline e ganha a classe `pagina-padrao` (já definida como `padding-block: 48px`). O kicker continua o primeiro conteúdo, texto "Prestação de contas".

E2E, rolagem zero, viewports 1440, 1024 e 390. Função: `kicker.y - (header.y + header.height)` com `.site-cabecalho` e o primeiro `.kicker`. O número em `/transparencia` e o número em `/doar-livros` diferem no máximo 1 px.

## Emenda a colar no fim de `design/design-spec.md`

```markdown
## Emenda 2026-12-03 — menu, Pix e borda de Como doar

Esta emenda prevalece sobre o cartaz em `design/referencias/` e em `figma-fonte/` só nos pontos abaixo. PNG, `figma-fonte/` e `design/frontend.json` não mudam. As emendas anteriores continuam valendo, inclusive o vão de cerca de 56 px entre a marca e "A estante" e o botão "Quero doar livros" que não encolhe.

- De 1024 px em diante o cabeçalho gruda no topo (`sticky`). Abaixo disso ele rola com a página.
- "Doe via PIX" sai da faixa azul. De 1024 px em diante é um botão primário imediatamente à esquerda de "Quero doar livros", os dois no mesmo estilo, os dois para a direita do menu. Abaixo de 1024 px continua um único link no menu aberto. O Instagram permanece na faixa quando existe. O rodapé e a seção "Para onde vai cada real" não mudam.
- Se os dois botões não couberem na mesma linha dos links, o par desce junto para a linha seguinte do cabeçalho. A página não ganha rolagem horizontal.
- Em `/doar-livros` apenas, passos, "A gente aceita", "Não dá pra aceitar", Entrega e megafone usam a mesma borda marinho de 2 px (`--borda-card`). Raio e cores de preenchimento não mudam. O megafone da home continua com a borda de 3 px no desktop.
```
