# Data model: Setas e loop contínuo

Não há tabela, coluna nem seed novo. O estado mora no DOM da home, por região.

## Região

| Campo | Origem | Regra |
| --- | --- | --- |
| `data-carrossel` | `Carrossel.astro` | Uma por região |
| `data-modo` | `pagina` no cartaz, `faixa` nas fileiras | Cartaz é sempre 1 vaga |
| `data-vagas` | `um` \| `estante` \| `caes` | Escolhe a função de vagas |
| `data-intervalo` | 9000 no cartaz, 7500 nas fileiras | CQ-015 (+50%) |
| `aria-label` | prop `rotulo` | "Destaque para adoção", "Cães ajudados", "Livros na estante" |
| Itens reais | filhos `[data-carrossel-item]` sem `data-clone` | Ordem do servidor, não reordenar |

## Item real

Cartaz, cartão de cão ou cartão de livro, como a home já renderiza. Identificador (`id` do cão, `href` do livro) fica só no original. A cópia não leva `id`.

Ordem que os testes podem assumir com o seed de e2e:

- Cartaz: Rex (exemplo), Nina (exemplo).
- Cães: Rex (exemplo), Nina (exemplo), Thor (exemplo), Luna (exemplo).
- Estante (`numero DESC`, só `disponivel`): Vidas Secas (exemplo), Um título comprido de propósito para alinhar a fileira (exemplo), Quixote, Dom Casmurro.

## Posição

Índice lógico `i` em `0 .. N-1`, N = quantidade de itens reais. Passo soma `+1` ou `-1` em módulo. Ponto ativo = `i`. Primeiro cartão visível = item `i`.

A janela visível é `vagas` cartões a partir de `i`, continuando do início da lista quando passa do fim.

## Cópia de passagem

Só existe se `N > vagas`. São `vagas` clones no começo (os últimos reais) e `vagas` no fim (os primeiros reais).

| Atributo | Valor |
| --- | --- |
| `data-clone` | `1` |
| `aria-hidden` | `true` |
| `inert` | presente |
| `id` | nenhum, nem nos descendentes |
| ponto | não |
| tab | fora (o `inert` tira o foco) |

## Fase

`data-fase` no trilho: `assentado` ou `animando`. O reposicionamento silencioso ocorre na saída de `animando`, com a classe de transição já removida.

## Quando não gira

`N <= vagas`: sem clones, sem setas, sem pontos, `--deslocamento: 0px`, sem `setTimeout`. Cartões na largura normal de uma vaga, alinhados ao começo.

## O que não muda

`ordenarCaesHome`, `trechoHistoria`, `rotuloVerAdocao`, `SQL_ESTANTE_HOME` (`LIMIT 8`), `SQL_CAES_HOME`, a marca `disponivel_para_adocao` e quem entra no cartaz.
