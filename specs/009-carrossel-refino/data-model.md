# Data Model: Refino do carrossel

Não há coluna nova, tabela nova nem migração. Os registros de cão e de livro não mudam. Esta página descreve a conta que o script e os testes compartilham.

## Limiares de página

A largura é a da janela (`window.innerWidth` no navegador; o número passado no teste).

| Largura em px | Cartões por página |
| --- | --- |
| menor que 768 | 1 |
| de 768 a 1199 | 2 |
| 1200 ou mais | 3 |

Função pura `porPagina(largura: number): number` em `src/lib/carrossel.ts`. Exemplos que o teste unitário trava: `390 → 1`, `767 → 1`, `768 → 2`, `1024 → 2`, `1199 → 2`, `1200 → 3`, `1440 → 3`.

O script no navegador chama `porPagina(window.innerWidth)`. Não usar `clientWidth` do trilho: a barra do sistema, se existisse, mudaria a conta e a media query do CSS não mudaria.

## Página

- **Entrada**: quantidade de cartões e o resultado de `porPagina`.
- **Conta**: `paginas(total, porPagina) = total === 0 ? 0 : Math.ceil(total / porPagina)`.
- **Exemplos**: `(0, 3) → 0`, `(1, 3) → 1`, `(3, 3) → 1`, `(4, 3) → 2`, `(8, 3) → 3`, `(8, 2) → 4`, `(8, 1) → 8`.
- Uma página com menos cartões do que `porPagina` ainda é uma página. O `data-cols` dela é a quantidade de filhos, não o teto.

## Posição

`indicePagina(scrollLeft, clientWidth)` devolve o inteiro mais próximo de `scrollLeft / clientWidth`, limitado a `>= 0`. Com `clientWidth <= 0`, devolve `0`.

Exemplos: `(0, 1000) → 0`, `(400, 1000) → 0`, `(500, 1000) → 1`, `(1000, 1000) → 1`, `(1490, 1000) → 1`, `(1500, 1000) → 2`.

## Intervalos

| Constante | Valor | Quem usa |
| --- | --- | --- |
| `INTERVALO_FAIXA_MS` | `5000` | fileira de cães e estante |
| `INTERVALO_MS` | `5000` | o mesmo número, nome antigo |
| `INTERVALO_DESTAQUE_MS` | `6000` | cartaz (`modo="pagina"`) |

## O que não muda

- `ordenarCaesHome`, `trechoHistoria`, `rotuloVerAdocao` e a assinatura de `deveAutomatizar` continuam. `pausaUsuario: true` agora significa "ponteiro, foco ou toque está segurando", não um botão de pausa.
- `deveAutomatizar` segue falso com menos de 2 itens, sem transbordo, com menos movimento ou com `pausaUsuario`. O script passa `itens` = quantidade de páginas (folhas, ou cartazes) e `transborda` = essa quantidade é maior que 1.
- Cão do cartaz: publicado e `disponivel_para_adocao === 1`. Zero resultados: o cartaz não existe no HTML.
