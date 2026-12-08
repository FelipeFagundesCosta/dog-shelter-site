# Data Model: Cabeçalho Opção I

Não há entidade persistida nova. O Instagram continua a coluna `site_settings.instagram_url` (texto ou nulo). O que muda é o estado visual do cabeçalho público.

## Estado da barra (desktop, largura ≥ 1024 px, com JavaScript)

| Campo | Valores | Regra |
| --- | --- | --- |
| compacto | não / sim | Começa em sim só se `scrollY >= 80` na carga. Passa a sim quando `scrollY >= 80`. Volta a não quando `scrollY <= 24`. Entre 25 e 79, conserva o valor. |
| dropdown aberto | não / sim | Só pode estar sim com compacto sim. Qualquer transição para compacto não fecha o que já está fechado e põe aberto em não. Esc, clique fora, Tab para fora e clique num item põem aberto em não. |

Abaixo de 1024 px, ou sem a classe `js`, o estado efetivo é sempre topo: compacto não conta, dropdown não aparece.

## Item de navegação

| Campo | Regra |
| --- | --- |
| rótulo | Um de: A estante, Cães ajudados, Adoção, Transparência, Contato |
| destino | `/catalogo`, `/caes`, `/adocao`, `/transparencia`, `/contato`, na mesma ordem |
| página atual | `aria-current="page"` quando o caminho é o destino ou começa por ele seguido de `/`. A estante não marca `/doar`. |
| destaque permanente | Só A estante: ícone `livro-aberto`, cor `--laranja-tinta`, peso 800, borda inferior 3 px `--laranja` |
| realce da página atual | Fundo `--pessego` nos outros quatro, quando são a página atual. A estante não recebe esse fundo |

«Como doar» não é item.

## Ações de doar

| Onde | Rótulo visível | Destino | Apoio |
| --- | --- | --- | --- |
| Faixa, topo, ≥ 1024 | Doe via PIX | `/doar` | — |
| Faixa, topo, ≥ 1024 | Quero doar livros | `/doar-livros` | ícone coração, sem palavra extra |
| Barra compacta | Doar | — (é botão) | coração e chevron, `aria-hidden` |
| Painel Doar, item 1 | Doar via PIX | `/doar` | Qualquer valor ajuda |
| Painel Doar, item 2 | Doar livros | `/doar-livros` | Livros parados viram cuidado |
| Painel do celular | Doe via PIX | `/doar` | link de texto |
| Painel do celular | Quero doar livros | `/doar-livros` | botão laranja de largura total |

## Instagram

| Campo | Regra |
| --- | --- |
| presença | Só na faixa, só com `instagram_url` não nulo, só em largura ≥ 1024 e estado de topo |
| nome acessível | `Instagram @nome (abre em nova aba)` quando der para ler o nome; senão `Instagram (abre em nova aba)` |
| abertura | nova aba, `rel="noopener noreferrer"` |
| visível | só o ícone |

## Alturas reservadas

| Largura | Altura no fluxo (espaçador, com JS) | Barra visível compacta |
| --- | --- | --- |
| ≥ 1440 px | 146 px | 56 px |
| 1024–1439 px | 130 px | 52 px |
| < 1024 px | a altura natural do cabeçalho fechado (≤ 140 px) | não existe |
