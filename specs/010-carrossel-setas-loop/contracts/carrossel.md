# Contract: motor do carrossel

Arquivos: `src/lib/carrossel.ts`, `src/scripts/carrossel.ts`, `src/components/Carrossel.astro`, `src/pages/index.astro`, `src/styles/global.css`.

## Funções puras (`src/lib/carrossel.ts`)

Manter `INTERVALO_FAIXA_MS` (5000), `INTERVALO_DESTAQUE_MS` (6000), `INTERVALO_MS`, `ordenarCaesHome`, `trechoHistoria`, `rotuloVerAdocao`, `deveAutomatizar`, `porPagina` (passa a ser a vaga dos cães; os limiares 768 e 1200 não mudam).

Substituir o uso de `paginas` e `indicePagina`. Se nada mais importar, apagar as duas e os testes delas.

```ts
export function vagasEstante(largura: number): number {
  if (largura < 768) return 1;
  if (largura < 1024) return 2;
  return 3;
}

export function vagasCaes(largura: number): number {
  return porPagina(largura);
}

export function deveGirar(total: number, vagas: number): boolean {
  return vagas > 0 && total > vagas;
}

export function indiceModulo(indice: number, total: number): number {
  if (total <= 0) return 0;
  return ((indice % total) + total) % total;
}

/** Delta com sinal. Empate de distância fica positivo (para a frente). */
export function arcoCurto(atual: number, destino: number, total: number): number {
  if (total <= 0) return 0;
  const direto = indiceModulo(destino - atual, total);
  if (direto === 0) return 0;
  const inverso = direto - total;
  if (Math.abs(inverso) < direto) return inverso;
  return direto;
}

export function passoPx(larguraTrilho: number, vagas: number, gap: number): number {
  if (vagas <= 1 || larguraTrilho <= 0) return Math.max(0, larguraTrilho);
  const card = (larguraTrilho - gap * (vagas - 1)) / vagas;
  return card + gap;
}

/** Offset de repouso com `vagas` clones já prependidos. Negativo: Próximo diminui. */
export function deslocamentoRepouso(indice: number, vagas: number, passo: number): number {
  return -((vagas + indice) * passo);
}
```

`gap` é 16 na faixa e 0 no cartaz.

Exemplo com 4 livros, 3 vagas, passo 100:

| i | repouso | depois de Próximo, no fim da animação, antes do snap |
| --- | --- | --- |
| 0 | -300 | -400, que já é o repouso de 1 |
| 3 | -600 | -700; o snap sem transição escreve -300 (repouso de 0) |

Anterior em `i = 0` anima de -300 para -200 e o snap escreve -600.

## Markup (`Carrossel.astro`)

```html
<section
  class="carrossel carrossel-pagina|carrossel-faixa {classe}"
  data-carrossel
  data-modo="pagina|faixa"
  data-vagas="um|estante|caes"
  data-intervalo={ms}
  aria-roledescription="carousel"
  aria-label={rotulo}
>
  <div class="carrossel-palco">
    <div class="carrossel-trilho" data-carrossel-trilho data-fase="assentado" tabindex="0">
      <slot />
    </div>
  </div>
  <div
    class="carrossel-pontos"
    data-carrossel-pontos
    data-rotulo-pontos={rotuloPontos}
    role="group"
    hidden
  ></div>
</section>
```

Não renderizar setas nem pontos no servidor. O script cria os dois só quando `deveGirar`. `index.astro` passa:

| Região | classe | modo | vagas | rotulo | rotuloPontos |
| --- | --- | --- | --- | --- | --- |
| Estante | `carrossel-estante` | faixa | estante | Livros na estante | Posições da estante |
| Cartaz | `carrossel-destaque` | pagina | um | Destaque para adoção | Cães em destaque |
| Cães | `carrossel-caes` | faixa | caes | Cães ajudados | Posições dos cães |

O `<script>` continua importando `src/scripts/carrossel.ts` (módulo, sem `is:inline`).

## Script

Um init por `[data-carrossel]`, idempotente (`dataset.carrosselPronto`).

1. Itens reais = `[data-carrossel-item]` que não são clone. Ler vagas de `matchMedia` (`vagasEstante(window.innerWidth)` ou `vagasCaes` ou 1).
2. Se não gira: remover clones e setas, esvaziar pontos, `hidden` no grupo, `--deslocamento: 0px`, não armar timer. Parar.
3. Se gira: remover clones velhos. Clonar os últimos `vagas` e inserir no começo; clonar os primeiros `vagas` e inserir no fim. Em cada clone e descendentes: tirar `id`, pôr `data-clone="1"`, `aria-hidden="true"`, `inert`. Não usar `innerHTML`.
4. Setas, se ainda não existem, como filhos do palco: Anterior antes do trilho, Próximo depois. `type="button"`, `aria-label` exato, `data-carrossel-anterior` / `data-carrossel-proximo`. Nunca `disabled`. Chevron é `span` com `aria-hidden="true"`.
5. Pontos: um `button type="button"` por item real, `data-carrossel-ponto`, `aria-label` `Mostrar ${nome}` no cartaz e `Mostrar a partir de ${nome}` nas faixas. Nome = `rotulos` já conhecidos ou o texto do título real (`.titulo-livro` / `h3`), nessa ordem de preferência: o array `rotulos` serializado em `data-rotulos` no section (JSON em atributo, sem HTML). O grupo perde `hidden` e ganha `aria-label` de `data-rotulo-pontos`.
6. `aria-current="true"` só no ponto do índice lógico. Os outros ficam sem o atributo.
7. Repouso inicial, no mesmo turno síncrono em que os clones entram: `data-fase="assentado"`, sem classe de animação, `setProperty("--deslocamento", deslocamentoRepouso(0, vagas, passo) + "px")`. `passo = passoPx(trilho.clientWidth, vagas, gap)`.
8. `ir(delta)`: se `data-fase` é `animando`, tirar a classe, escrever o repouso do índice atual e forçar reflow. Destino = `indiceModulo(indice + delta, N)`. Offset animado = `deslocamentoRepouso(indice, vagas, passo) - delta * passo`. Atualizar `indice` para o destino e o ponto. Se `prefers-reduced-motion: reduce`, escrever direto o repouso do destino, sem classe. Senão: `data-fase="animando"`, adicionar `carrossel-animando`, ler `offsetWidth`, aí `setProperty` o offset animado.
9. `transitionend` só se `event.target === trilho` e `propertyName === "transform"`. Tirar a classe, escrever o repouso do índice (módulo), reflow, `data-fase="assentado"`.
10. Ponto: `ir(arcoCurto(indice, n, N))`.
11. Teclado no trilho: se `event.target === trilho`, `ArrowRight` → `ir(1)`, `ArrowLeft` → `ir(-1)`, `preventDefault`.
12. Ponteiro no trilho: `touch-action: pan-y` no CSS. Se `|dx| >= 40` e `|dx| > |dy|`, `ir` de um passo (dx negativo é Próximo) e `preventDefault` no click seguinte. Abaixo de 10 px, o clique no link segue.
13. Timer: `setTimeout` de `data-intervalo`, não `setInterval` e não `requestAnimationFrame`. Não arma se `!deveAutomatizar({ itens: N, transborda: true, reduzMovimento, pausaUsuario })`. Pausa se `:hover`, `:focus-within` ou ponteiro abaixado na section. Ao sair e depois de `ir`, o prazo recomeça inteiro. `matchMedia("(prefers-reduced-motion: reduce)")` desarma e tira a animação.
14. `ResizeObserver` no trilho e `change` nos media queries recomputam vagas, clones e passo, mantêm o índice em módulo, sem animar.

Proibido: `innerHTML`, `style.cssText`, `setAttribute("style")`, atributo `style`, SVG em `data:`, biblioteca de carrossel.

## CSS do trilho

Apagar o uso de `.carrossel-folha`, `.carrossel-agrupado` e `scroll-snap` no carrossel da home. O trilho:

```css
.carrossel-palco { position: relative; }
.carrossel-trilho {
  display: flex;
  overflow: hidden;
  gap: 16px;
  scrollbar-width: none;
  transform: translateX(var(--deslocamento, 0px));
}
.carrossel-pagina .carrossel-trilho { gap: 0; }
.carrossel-trilho.carrossel-animando { transition: transform 400ms ease; }
@media (prefers-reduced-motion: reduce) {
  .carrossel-trilho.carrossel-animando { transition: none; }
}
```

Base dos itens (a conta é a mesma de `passoPx`):

- Estante: `100%` abaixo de 768; `calc((100% - 16px) / 2)` de 768 a 1023; `calc((100% - 32px) / 3)` a partir de 1024. Seletor `.carrossel-estante .carrossel-item`.
- Cães: `100%` abaixo de 768; `calc((100% - 16px) / 2)` de 768 a 1199; `calc((100% - 32px) / 3)` a partir de 1200. Seletor `.carrossel-caes .carrossel-item`.
- Cartaz: `.carrossel-pagina .carrossel-item { flex: 0 0 100%; }`.

`flex: 0 0 <base>; min-width: 0; scroll-snap-align: none`.

Sem script, isso já mostra a primeira janela inteira e corta o resto. Sem barra.
