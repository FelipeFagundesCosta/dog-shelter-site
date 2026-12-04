# Contrato: carrossel refinado

Substitui, para controles, barra, snap e timer, o contrato `specs/008-destaque-carrossel/contracts/carrossel.md`. Quem entra no cartaz continua o da CQ-011.

Nenhuma dependência nova. Sem `innerHTML`. Sem `element.style`. Sem atributo `style`.

## Marcação

`src/components/Carrossel.astro`

A barra `.carrossel-barra` sai do HTML. Não ficam botões com `hidden`. Não ficam `data-carrossel-anterior`, `data-carrossel-proximo` nem `data-carrossel-pausa`.

```html
<section
  class="carrossel carrossel-pagina|carrossel-faixa {classe extra}"
  data-carrossel
  data-modo="pagina|faixa"
  data-intervalo="6000|5000"
  aria-roledescription="carousel"
  aria-label={rotulo}
>
  <div class="carrossel-trilho" data-carrossel-trilho tabindex="0">
    <slot />
  </div>
  <div class="carrossel-pontos" data-carrossel-pontos role="group" aria-label="Páginas"></div>
</section>
```

- Modo `pagina` (cartaz): se `rotulos.length >= 2`, o servidor desenha um botão por rótulo, dentro de `.carrossel-pontos`, com `data-carrossel-ponto={i}`, `aria-label={"Mostrar " + rotulo}`, classe `carrossel-ponto`, e um `span.carrossel-ponto-disco` com `aria-hidden="true"`. Se houver menos de 2, não desenha botão nenhum (nem com `hidden`).
- Modo `faixa`: o servidor deixa `.carrossel-pontos` vazio. O script cria um botão por folha, só quando há 2 ou mais folhas, com `aria-label="Página {n} de {total}"` (n e total começam em 1), `type="button"`, classe `carrossel-ponto`, disco `aria-hidden`. Criar com `document.createElement` e `textContent`/`setAttribute`. Não usar os títulos dos livros como nome do ponto.
- `data-intervalo` vem de `INTERVALO_DESTAQUE_MS` (pagina) ou `INTERVALO_FAIXA_MS` (faixa), importados de `src/lib/carrossel.ts`.
- O `<script>` do componente continua importando `src/scripts/carrossel.ts` sem `is:inline`.

## CSS do trilho (vale sem script)

Em `src/styles/global.css`, substituir as três regras de `.carrossel-faixa .carrossel-item` (30% / 46% / 85%).

```css
.carrossel-trilho {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  gap: 16px;
  overscroll-behavior-x: contain;
  align-items: stretch;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.carrossel-trilho::-webkit-scrollbar {
  display: none;
  height: 0;
  width: 0;
}
.carrossel-item {
  scroll-snap-align: start;
  scroll-snap-stop: always;
  flex: 0 0 auto;
  min-width: 0;
}
.carrossel-pagina .carrossel-item {
  flex: 0 0 100%;
}
.carrossel-faixa .carrossel-item {
  flex: 0 0 100%;
}
@media (min-width: 768px) {
  .carrossel-faixa .carrossel-item {
    flex: 0 0 calc((100% - 16px) / 2);
  }
}
@media (min-width: 1200px) {
  .carrossel-faixa .carrossel-item {
    flex: 0 0 calc((100% - 32px) / 3);
  }
}
```

Com o script, a faixa ganha a classe `carrossel-agrupado` no trilho:

```css
.carrossel-agrupado {
  gap: 0;
}
.carrossel-folha {
  flex: 0 0 100%;
  min-width: 0;
  display: grid;
  gap: 16px;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  box-sizing: border-box;
}
.carrossel-folha[data-cols="1"] { grid-template-columns: minmax(0, 1fr); }
.carrossel-folha[data-cols="2"] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.carrossel-folha[data-cols="3"] { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.carrossel-folha .carrossel-item {
  flex: none;
  width: auto;
  min-width: 0;
  scroll-snap-align: none;
}
```

Apagar o CSS de `.carrossel-barra` e dos botões anterior/próximo. Manter `.carrossel-pontos`, `.carrossel-ponto` (44×44) e os discos. No painel, disco inativo `--creme` e ativo `--dourado`. Na faixa clara, disco inativo `--marinho` e ativo `--laranja-tinta`. Foco visível: anel 3 px `--pessego` no painel, como já está.

O cartão de livro abaixo de 768 px continua em `flex-direction: row` dentro de `.carrossel-estante .livro-card`. Não alterar esse miolo. `.cao-card` não ganha margem horizontal.

## Script

`src/scripts/carrossel.ts` percorre `[data-carrossel]`.

1. Achar o trilho `[data-carrossel-trilho]`. Se não houver, sair.
2. Modo `faixa`: chamar `agrupar()`. Mover cada `[data-carrossel-item]` para dentro de uma `div.carrossel-folha` (não clonar). O tamanho do grupo é `porPagina(window.innerWidth)`. `data-cols` da folha é a quantidade de filhos dela (`"1"`, `"2"` ou `"3"`). Acrescentar `carrossel-agrupado` no trilho. Guardar as folhas como as páginas. Em `change` das media queries `(min-width: 768px)` e `(min-width: 1200px)`, desfazer as folhas (devolver os itens ao trilho, remover as folhas) e agrupar de novo. Não duplicar listeners a cada reagrupamento: registrar os listeners de mídia uma vez.
3. Modo `pagina`: as páginas são os `[data-carrossel-item]`. Não criar folha.
4. `paginas = folhas ou itens`. Se `paginas < 2`, não criar pontos e não armar timer. Terminar esse carrossel. O cartaz com um só cão já veio sem botões.
5. Faixa: esvaziar `[data-carrossel-pontos]` só de botões que o próprio script tenha criado numa passagem anterior (no reagrupamento), e criar um botão por página. Cartaz: os botões já vieram no HTML. Marcar `aria-current="true"` na página 0 e `"false"` nas outras. Classe `carrossel-ativo` na seção.
6. Ler `intervalo = Number(secao.dataset.intervalo)`. Se não for finito ou for `< 1`, usar 5000 na faixa e 6000 no cartaz.
7. `reduz = matchMedia("(prefers-reduced-motion: reduce)").matches`. Se `deveAutomatizar({ itens: paginas, transborda: paginas > 1, reduzMovimento: reduz, pausaUsuario: false })`, armar `setInterval(passo, intervalo)`.
8. `passo` faz `scrollTo` da próxima página (`offsetLeft` da folha ou do item). `behavior` é `"smooth"` se não houver menos movimento e não for a volta da última para a primeira. A volta e o menos movimento usam `"auto"`.
9. Ponto: `click` leva à página daquele índice. Não usar `innerHTML`.
10. `keydown` no trilho: `ArrowRight` avança uma página, `ArrowLeft` volta uma, ambos com `preventDefault`. Não interceptar Tab, Enter nem Espaço. Não chamar `focus()` no passo automático.
11. Pausa: no `pointerdown` dentro da seção, marcar ponteiro abaixado e limpar o intervalo. No `pointerup` e no `pointercancel` (também em `window`, para o caso de soltar fora), desmarcar. `mouseenter`, `mouseleave`, `focusin` e `focusout` reavaliam. Rearmar só quando os três forem falsos: seção não casa `:hover`, não casa `:focus-within`, ponteiro não está abaixado. No `focusout`, se `relatedTarget` ainda está dentro da seção, não rearmar. Rearmar não dispara o passo na hora.
12. `matchMedia("(prefers-reduced-motion: reduce)")` `change`: se passar a reduzir, limpar o intervalo. Se deixar de reduzir e a região não estiver segurando, rearmar. Trocas manuais usam `behavior: "auto"` enquanto reduzir.
13. No `scroll` do trilho, o ponto ativo é `indicePagina(scrollLeft, clientWidth)`, limitado à última página.
14. Três seções, três intervalos. Segurar uma não limpa o timer da outra.

`pausaUsuario` passado a `deveAutomatizar` é verdadeiro enquanto hover, foco ou ponteiro abaixado estiver valendo.

## Sem JavaScript

Não há folhas, não há pontos da faixa, os pontos do cartaz ficam `hidden`. O trilho rola e encaixa pelo CSS. A barra de rolagem não aparece (`scrollbar-width: none`). Em repouso, a janela mostra 1, 2 ou 3 cartões inteiros, conforme a largura. Os links seguem no HTML.

## Teclado

- Tab percorre os links do trilho e os pontos, e segue para fora. Não há `aria-modal`.
- Com o trilho focado, seta direita e seta esquerda mudam uma página.
- Enter e Espaço nos pontos disparam o clique nativo do `button`.
- O avanço sozinho não move `document.activeElement`.

## Relógio no teste

`page.clock.install()` antes de `page.goto("/")`. `fastForward(5000)` dispara a fileira uma página e não dispara o cartaz (intervalo 6000). `fastForward(6000)` dispara o cartaz uma vez e também a fileira, porque 5000 cabe dentro de 6000. O teste do cartaz afirma o nome; não afirma que a fileira ficou parada nesse salto. O teste da fileira usa `fastForward(5000)` e afirma que o nome do cartaz não mudou.

Hover: com o ponteiro na região, `fastForward` do intervalo dela não muda `scrollLeft` nem o nome visível. O mesmo para o foco dentro da região (`focus()` no trilho ou num link de dentro).
