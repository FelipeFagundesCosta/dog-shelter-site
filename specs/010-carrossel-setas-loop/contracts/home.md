# Contract: home e testes que já existem

## Seletores estáveis

| Região | Section | Trilho | Card |
| --- | --- | --- | --- |
| Cartaz | `.carrossel-destaque` | `.carrossel-destaque .carrossel-trilho` | `.destaque-adocao` |
| Cães | `.carrossel-caes` | `.carrossel-caes .carrossel-trilho` | `.cao-card` |
| Estante | `.carrossel-estante` | `.carrossel-estante .carrossel-trilho` | `.livro-card` |

Setas: `[data-carrossel-anterior]` e `[data-carrossel-proximo]` dentro da section. Pontos: `[data-carrossel-ponto]`. Cópia: `[data-clone="1"]`. Fase: `data-fase` no trilho.

Ler o deslocamento com `new DOMMatrix(getComputedStyle(trilho).transform).m41`. Não usar `scrollLeft` como posição: com `overflow: hidden` ele fica 0 e um teste antigo passaria mentindo.

## Primeiro item visível

Entre os cards cuja caixa está inteira no trilho (tolerância 1 px), o de menor `left`. Cartão cortado = intersecta o trilho e não está inteiro dentro. Em repouso a contagem de inteiros é a vaga da região e a de cortados é 0. Ignorar card com largura 0.

## Seed de e2e (não alterar o SQL)

Livros disponíveis na home, nesta ordem: Vidas Secas (exemplo), Um título comprido de propósito para alinhar a fileira (exemplo), Quixote, Dom Casmurro.

Cães publicados: Rex (exemplo), Nina (exemplo), Thor (exemplo), Luna (exemplo). Cartaz: Rex, depois Nina.

Com 4 livros e 3 vagas, a posição em que o primeiro visível é Dom Casmurro ainda mostra três livros (Dom Casmurro, Vidas Secas e o título comprido).

## Testes a reescrever em `tests/e2e/carrossel-home.spec.ts`

| Teste atual | Passa a |
| --- | --- |
| `layout alinhado sem barra nem controles antigos` | Pausar e Continuar continuam com contagem 0. Anterior e Próximo têm contagem 3 na página (as três regiões giram no seed). Vagas da estante e dos cães separadas: em 1024, cães 2 e estante 3; em 1440, os dois 3; em 768, os dois 2; em 390, os dois 1. Alinhamento cartaz × união dos cães inteiros permanece ± 1 px. Barra do trilho ≤ 1 e `scrollbarWidth` `none`. |
| `estante página 2 em 1440 encosta nas bordas` | Não procura "Página 1 de 2". Há 4 pontos "Mostrar a partir de …". Três livros inteiros encostam nas duas bordas do trilho, também depois de três Próximo (janela que começa no último). |
| `seta direita na fileira de cães avança uma página` | Com o trilho focado, ArrowRight muda só o primeiro cão (Rex → Nina em 1440) e continuam 3 cartões inteiros. Não compara `scrollLeft` com `clientWidth`. |
| `fallback sem JavaScript na fileira de cães` | `overflow-x` é `hidden`. Não exige `scroll-snap`. Sem `[data-carrossel-proximo]`. Sem card cortado. O link Quero conhecer Rex continua visível. `scrollWidth` da página ≤ `clientWidth + 1`. |
| `avancarRelogioComDeslize` e `avanço automático desliza` | O relógio continua instalado antes do `goto`. O efeito observado é o primeiro item visível, não `scrollLeft`. 7500 ms andam a fileira; 9000 ms trocam o cartaz. |
| `só c1 publicado esconde pontos na fileira` | Também sem Anterior/Próximo nessa fileira. A estante, se ainda girar, conserva as suas. |
| `cartaz único adotável sem pontos Mostrar` | Também sem setas no `.carrossel-destaque`. A fileira de cães published que sobrar segue a regra dela. |

Não apagar o arquivo. Não apagar a asserção de Pausar / Continuar / `[data-carrossel-pausa]`.

## Arquivo novo `tests/e2e/carrossel-loop.spec.ts`

Cobre o que o layout não cobre:

1. Clique em Próximo e em Anterior na estante e no cartaz, um item por vez, setas sem `disabled`.
2. Amostra de `m41` com `data-fase="animando"` na volta do último ao primeiro e do primeiro ao último, por clique. Deltas com o mesmo sinal, soma perto de um `passo` (± 4 px), nenhum salto maior que um passo durante `animando`. Depois de `assentado`, títulos e ponto batem, e os títulos visíveis não mudam entre o último quadro `animando` e o primeiro `assentado`.
3. O mesmo critério na troca sozinha: instalar o relógio, `fastForward` do intervalo, `resume` se precisar para a transição CSS correr, amostrar só `animando`.
4. Arrastar horizontal ≥ 40 px na estante anda um livro. Arrastar de 8 px não anda e o link do livro continua clicável.
5. `emulateMedia({ reducedMotion: "reduce" })`: Próximo troca o título sem classe `carrossel-animando` e sem amostras em sentido contrário; não há troca sozinha após `fastForward`.
6. `[data-clone="1"]` tem `aria-hidden="true"` e `inert`, não contém `id`, e um Tab a partir do trilho nunca foca descendente de clone.
7. Hover na estante segura `fastForward(7500)`. Foco dentro também. Não existe Pausar movimentação.

Pode usar `page.clock`. A amostra do clique não deve depender de o relógio estar instalado antes do gesto.

## Unidade (`tests/unit/carrossel.test.ts`)

Acrescentar casos para `vagasEstante`, `vagasCaes`, `deveGirar`, `indiceModulo`, `arcoCurto` (incluindo o empate 0→2 com total 4, que vale +2), `passoPx` e `deslocamentoRepouso` (o exemplo 4 itens / 3 vagas / passo 100 da contract). Manter os testes de ordem, trecho, rótulo, intervalos e `deveAutomatizar`. Trocar a tabela de `porPagina` só se o nome ou o limiar mudar; os números dos cães continuam iguais, inclusive 1024 → 2.
