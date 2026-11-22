# Contrato: componente Carrossel

Um componente. Três usos na home. Nenhuma dependência nova.

## Marcação

`src/components/Carrossel.astro`

Props: `rotulo: string`, `rotulos: string[]` (um por filho, na mesma ordem), `modo: "pagina" | "faixa"`.

```html
<section
  class="carrossel carrossel-pagina|carrossel-faixa {classe extra}"
  data-carrossel
  data-modo="pagina|faixa"
  aria-roledescription="carousel"
  aria-label={rotulo}
>
  <div class="carrossel-barra">
    <button type="button" data-carrossel-anterior hidden>Anterior</button>
    <button type="button" data-carrossel-proximo hidden>Próximo</button>
    <button type="button" data-carrossel-pausa hidden>Pausar movimentação</button>
  </div>
  <div class="carrossel-trilho" data-carrossel-trilho tabindex="0">
    <!-- cada filho direto embrulhado em div.carrossel-item data-carrossel-item -->
    <slot />
  </div>
  <div class="carrossel-pontos" role="group" aria-label="Posição na lista">
    <button type="button" data-carrossel-ponto={i} hidden>
      Mostrar {rotulos[i]}
    </button>
  </div>
</section>
```

O texto visível dos botões de ponto pode ser só o disco desenhado em CSS, desde que o nome acessível seja "Mostrar {rótulo}" (`aria-label` igual ao texto, ou o texto no botão e o disco no `::before`). Não usar `hidden` no nome acessível de um botão que o script vá mostrar.

`tabindex="0"` no trilho torna a região rolável focável. Não há `keydown` que chame `preventDefault` em Tab. Não há `aria-modal`.

O `<script>` do componente importa `src/scripts/carrossel.ts` sem `is:inline`.

## CSS do trilho (vale sem script)

- `.carrossel-trilho`: `display: flex`; `overflow-x: auto`; `scroll-snap-type: x mandatory`; `gap: 16px`; `overscroll-behavior-x: contain`; sem barra obrigatória de aparecer, mas a rolagem existe.
- `.carrossel-item`: `scroll-snap-align: start`; `scroll-snap-stop: always`; `flex: 0 0 auto`.
- Modo `pagina`: `.carrossel-item { flex-basis: 100%; }`
- Modo `faixa`, a partir de 1200 px: `flex: 0 0 30%`. Três cartões ocupam 90% mais dois vãos de 16 px, e o quarto aparece só uma fatia. Não usar a conta que fecha três cartões exatos: sem fatia, a pessoa não vê que a fileira anda, e a Opção 3 estática não tinha o quarto cartão.
- Modo `faixa`, de 768 a 1199 px: `flex: 0 0 46%` (dois cartões e uma fatia).
- Modo `faixa`, abaixo de 768 px: `flex: 0 0 85%` (um cartão e uma fatia).

Assim, quatro cães em 1440 px transbordam. Dois slides de cartaz transbordam em qualquer largura.

## Script

`src/scripts/carrossel.ts` percorre `[data-carrossel]`. Para cada um:

1. Conta `[data-carrossel-item]`.
2. `transborda = trilho.scrollWidth > trilho.clientWidth + 1`.
3. Se `itens < 2` ou não transborda: não remove `hidden`. Não cria timer. Termina esse carrossel.
4. Senão: remove `hidden` de Anterior, Próximo e dos pontos. Marca `aria-current="true"` no ponto 0 e `"false"` nos outros. Acrescenta a classe `carrossel-ativo` na seção.
5. `reduz = matchMedia("(prefers-reduced-motion: reduce)").matches`. Se `deveAutomatizar(...)` for verdadeiro, remove `hidden` de Pausar e arma `setInterval` de `INTERVALO_MS` (exportar a constante `5000` de `src/lib/carrossel.ts`).
6. O passo avança para o próximo item com `trilho.scrollTo({ left: item.offsetLeft, behavior })`. `behavior` é `"auto"` se reduz movimento, senão `"smooth"`. Do último, volta ao primeiro com `behavior: "auto"` (não percorre a fileira ao contrário). Anterior faz o simétrico.
7. Ponto chama `scrollTo` daquele item.
8. No `scroll` (pode ser `scrollend` se existir, senão `scroll` com um passo), o ponto ativo é o item cujo `offsetLeft` está mais perto de `scrollLeft`.
9. Pausa temporária: `mouseenter`, `focusin` e `pointerdown` no `section` limpam o intervalo. `mouseleave`, `focusout` e `pointerup` rearmam só se `deveAutomatizar` ainda for verdadeiro (pausa do usuário e reduced-motion continuam bloqueando). Rearmar não dispara na hora: o próximo passo é dali a 5 s.
10. Pausar movimentação: põe `pausaUsuario`, limpa o intervalo, troca o texto do botão para "Continuar movimentação" com `textContent`. Continuar faz o inverso e rearma. Não usar `innerHTML`.
11. `matchMedia(...).addEventListener("change")`: se passar a reduzir, limpa o intervalo, esconde Pausar (`hidden`) e os próximos `scrollTo` manuais usam `behavior: "auto"`. Se deixar de reduzir e o usuário não pausou, mostra Pausar e rearma.
12. Não mover `document.activeElement`. Não dar `focus()` no passo automático.

Três seções, três intervalos. Nada de variável global única.

## Sem JavaScript

Os botões ficam `hidden`. O trilho rola com o dedo ou o trackpad e encaixa. Os links dos cartões e do cartaz estão no HTML.

## Teclado

- Tab percorre Anterior, os links do trilho, Próximo, Pausar e os pontos, e segue para fora.
- Enter e Espaço nos botões (comportamento nativo de `button`) disparam o passo.
- Foco visível: ver `contracts/visual.md`.

## Relógio no teste

`page.clock.fastForward` dispara cada timer no máximo uma vez. O teste faz `await page.clock.install()` antes de `page.goto("/")`, espera a região, e chama `fastForward(5000)` uma vez para um único passo. O script precisa ter usado `setInterval` (ou `setTimeout`) de 5000, não um relógio próprio.
