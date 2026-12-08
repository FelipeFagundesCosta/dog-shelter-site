# Data Model: Botão «Ir para a estante»

Não há entidade persistida. O cabeçalho só deriva o estado da URL e da largura.

## Item de menu

| Campo | Valores |
| --- | --- |
| Rótulo | «Ir para a estante», «Cães ajudados», «Adoção», «Transparência», «Contato», «Doe via PIX», «Quero doar livros» |
| Destino | `/catalogo`, `/caes`, `/adocao`, `/transparencia`, `/contato`, `/doar`, `/doar-livros` |
| Papel | `botao-estante` ou `link-texto` ou `so-celular` |
| Página atual | sim quando a URL é o destino ou começa com `{destino}/` |

Ordem no computador (≥ 1024 px), uma linha: marca | quatro links de texto no centro | «Ir para a estante» e, se a barra estiver rolada, «Doar» à direita dele.

Ordem no menu aberto (< 1024 px): «Ir para a estante», quatro links, «Doe via PIX», «Quero doar livros».

«A estante» não é mais um item.

## Botão «Ir para a estante»

| Campo | Computador (≥ 1024) | Celular (< 1024) |
| --- | --- | --- |
| Fundo em repouso | `#D35013` em qualquer página, inclusive a estante | o mesmo |
| Fundo com ponteiro | `#B8460F`, igual a «Quero doar livros» | o mesmo token `--laranja-escuro` da pílula do celular |
| Texto | branco, 19 px, peso 800 | branco, 19 px, peso 800 |
| Altura | 36 px | a da pílula «Quero doar livros» do menu (padding 15 px 26 px, largura total) |
| Ícone | `livro-aberto`, 16 px, branco, depois do texto, vão de 6 px | igual, 16 px; o coração do outro botão continua 18 px |
| Página atual | risco de 2 px `#0F2A48` 2 px abaixo da pílula; fundo não muda | o mesmo risco |

## Indicador de página atual

Aplica-se ao botão em `/catalogo` e `/catalogo/{código}`, e ao link de texto cuja rota está aberta (incluindo subpáginas, como já faz `ativo()`).

| Peça | Valor |
| --- | --- |
| Anúncio | `aria-current="page"` só no item atual |
| Risco | 2 px, cor `#0F2A48` |
| Links de texto | sublinhado sob as palavras, afastamento de 4 px, sem fundo pêssego |
| Botão | faixa sob a pílula, vão de 2 px, sem aumentar a altura da barra |
| Proibido | fundo `#F8CE99` no item atual; sublinhado laranja; laranja `#A13C0D` como estado atual |

## Barra

| Largura | Topo | Rolada (JS, scroll ≥ 80, expande ≤ 24) |
| --- | --- | --- |
| 1440 | 146 px (±2), margem lateral 64 px | 56 px, nome da marca visível, botão à esquerda de «Doar» |
| 1024–1439 | 130 px (±2), margem lateral 32 px, podendo cair até 16 px se a linha não couber | 52 px, só a imagem da marca |
| < 1024 | barra que rola com a página; menu fechado ≤ 140 px de altura, como hoje | não compacta |

O topo da barra rolada fica entre 0 e 1 px. Sem rolagem horizontal. `overflow-x` de `html` e `body` continua `visible`.
