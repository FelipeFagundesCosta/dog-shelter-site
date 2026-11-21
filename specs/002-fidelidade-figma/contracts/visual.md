# Contrato visual para o teste de fidelidade e para as páginas sem mockup

Fonte de medidas: `design/design-spec.md`. Este arquivo fixa seletores e a paleta que o teste automatizado compara. Não substitui a design-spec.

## Paleta permitida (hex minúsculo)

`#f9e9c8` `#fbf3e2` `#f2dcb5` `#0f2a48` `#16335c` `#284c7a` `#d35013` `#b8460f` `#a13c0d` `#f8ce99` `#eaa526` `#f7f7f2` `#ffffff` `#0b2046`

Capas, também permitidas: `#5e7a5a` `#8c3b2e` `#2e2e2e`

Transparente (`rgba(0, 0, 0, 0)` ou `transparent`) é permitido em fundo e borda. Qualquer outra cor computada em `color`, `background-color` ou `border-*-color` de elemento visível é falha.

Ignorar elemento com `display: none`, `visibility: hidden` ou fora da tela (pular conteúdo). Ignorar borda cuja largura computada é 0. Não avaliar `outline` (o foco usa a paleta, mas não está na lista de propriedades do teste).

Famílias permitidas no `font-family` computado de elemento que tenha texto próprio: a string precisa conter `Lilita One`, `Alegreya` ou `Nunito`.

## Rotas do teste de fidelidade

Larguras: 390×844, 768×1024, 1440×900.

`/`, `/catalogo`, `/contato`, `/doar`, `/doar-livros`, `/caes`, `/transparencia`, `/privacidade`, `/pagina-que-nao-existe`, `/admin/login`.

Em todas: sem rolagem horizontal (`documentElement.scrollWidth <= documentElement.clientWidth + 1`).

Menu, só em `/` :

- 390 px: `header button[aria-controls]` visível; `aria-expanded` inicial `false`; os links "A estante" não visíveis; clique torna `true` e o link visível; tecla Escape torna `false`.
- 1440 px: link "A estante" e link "Quero doar livros" visíveis; o botão de menu não visível.

## Páginas sem mockup (o que tem de aparecer)

- **Ficha do livro**: grade que vira coluna abaixo de 768 px. Capa com proporção perto de 1 / 1,35. Kicker com o gênero. Título Lilita. Autor em `--boina`. Tag de estado. Preço Lilita `--laranja`. Botão de reserva quando couber. Caixa "Como comprar" com três passos curtos (escolher, chamar no WhatsApp, retirar no ponto de coleta) usando os dados reais de contato quando existirem.
- **Cães**: `main` com fundo `--painel` na lista, kicker `--pessego`, h1 creme, grade de `CaoCard`. Ficha: foto ou placeholder, nome, história, bloco do custeio, `.btn-prim` "Ajude com PIX" para `/doar`, `.btn-fantasma` "Doe livros" para `/doar-livros`.
- **Como doar**: kicker "Doe livros", h1, cartões de passo, caixa marinho "A gente aceita" e caixa com borda "Não dá pra aceitar", bloco de coleta/horário, megafone.
- **PIX**: kicker "Apoie a causa", h1, cartão com o QR (o `img` e o `#payload-pix` de hoje), campo da chave, `#copiar-chave`, cartão `--painel` com `BarrasMes` do mês mais recente.
- **Contato**: kicker, h1 "CONTATO", um cartão por canal no padrão do rodapé (círculo, rótulo, valor). Vazio = "Ainda não informado" dentro do `main`.
- **Transparência**: um cartão por mês com total Lilita e barras. A frase "Os valores são lançados manualmente pela equipe a cada mês." permanece, para o teste atual. Lista vazia: "Ainda não há lançamentos publicados."
- **Privacidade**: coluna de no máximo 720 px, kicker, h1, os dois parágrafos atuais, link para contato.
- **404**: status HTTP 404, kicker, h1, o cão leitor com `loading="lazy"`, `.btn-prim` "Ver a estante", `.btn-fantasma` "Voltar ao início". Sem `fetchpriority="high"` (isso é só o hero da home).

## Admin (fora do teste de cor automatizado das rotas públicas, dentro do escopo visual)

O teste de fidelidade não faz login. O avaliador humano entra com a conta da suíte (`e2e-admin@test.local` / `senha-local-123`, a mesma de `tests/e2e/equipe.spec.ts`) e percorre `/admin`, `/admin/livros`, `/admin/livros/novo`, `/admin/caes`, `/admin/caes/novo`, `/admin/transparencia`, `/admin/equipe`, `/admin/configuracoes`, `/admin/historico`, `/admin/senha`.

Em todas: topo `--marinho`, botões com `border-radius` computado ≥ 999 px ou "9999px" típico de pílula (na prática `border-radius` grande, acima de 20 px em todos os lados), `font-family` contendo Nunito, fundo e texto na paleta. A Equipe não pode ter `button` sem classe `.btn`.

## Medidas CQ-004 (além da paleta)

Tolerância de 1 px nas caixas, salvo onde a tabela diz outra coisa. Cor computada em `rgb()`.

| Onde | Seletor | Esperado |
| --- | --- | --- |
| 1440 e 768, capa laranja ou laranja-escura | `.capa-poster.capa-idx-1 .capa-autor`, `.capa-poster.capa-idx-7 .capa-autor` | `font-size` 19px, `font-weight` 700, cor `rgb(249, 233, 200)`. Título irmão continua creme e não herda os 19 px |
| 1440, home | `.hero-painel img` | caixa 430×548 (±1). `fetchpriority` `high`. Sem `loading="lazy"` |
| 390, home e `/catalogo` | `.livro-card .capa-poster` | caixa 72×104 (±1), `padding` 8px, `overflow` `hidden`. `.capa-titulo` Lilita One, 12px, `uppercase`. `.capa-autor` não visível. `p.autor` visível |
| 390, 768 e 1440, ficha sem foto | `.ficha-capa.capa-poster .capa-titulo` | família contém `Lilita One`, `uppercase`, 30px, `line-height` 0,95, `font-weight` 400. Dourado (`.capa-idx-3`): cor `rgb(15, 42, 72)` |
| 768, páginas públicas | `.barra-nav` | `padding-left` e `padding-right` 40px, iguais ao `.miolo` |
| 1440, `/catalogo` | `.pagina-estante .livro-card` | largura 282 ± 1. Home `.grade-livros.home-quatro .livro-card` continua 282 |
| `/admin/login` | `head` | `meta[name=description]` = `Acesso da equipe ao painel do Cão Quixote.`; `og:title` = `Entrar — Painel Cão Quixote`; `og:description` igual à descrição; `robots` contém `noindex` |

## Medidas CQ-004

Seletores e valores computados. Tolerância de 1 px na caixa. Fonte: `plan.md`, seção "Correção CQ-004".

- 1440 px, `/`, `.hero-painel img`: largura 430, altura 548, `fetchpriority="high"`.
- 1440 e 768 px, autor em `.capa-poster.capa-idx-1` e `.capa-poster.capa-idx-7`: `font-size` 19px, `font-weight` 700, cor `rgb(249, 233, 200)`. Título dessas capas continua creme. O seed e2e só tem o índice 1 (`/catalogo/CQ-0002`).
- 390 px, `.grade-livros .livro-card .capa-poster`: 72×104, `padding` 8px, `overflow` `hidden`, `border-radius` 6px. `.capa-titulo` a 12px, família com "Lilita One", `text-transform` `uppercase`. `.capa-autor` não visível. `p.autor` visível.
- Ficha sem foto, `.ficha-capa.capa-poster .capa-titulo`: família com "Lilita One", `uppercase`, 30px, `line-height` 0,95, `font-weight` 400. Capa dourada: cor `rgb(15, 42, 72)`.
- 768 px, `.barra-nav` e o miolo da página: `padding-left` 40px. Abaixo de 768 px, 20px. De 1024 px em diante, a barra fica em 96px.
- 1440 px, `/catalogo` `.livro-card`: largura 282. `.grade-livros.home-quatro .livro-card` na home também 282. Vão da estante 31px. Filtro 260px.
- `/admin/login`: `meta[name=description]` com "Acesso da equipe ao painel do Cão Quixote."; `meta[property="og:title"]` com "Entrar — Painel Cão Quixote"; `meta[name=robots]` contém `noindex`.

## Medidas CQ-004 ciclo 2

Fonte: `plan.md`, seção "Correção CQ-004 ciclo 2". Tolerância de 1 px na caixa. O título de 12 px não muda.

| Onde | Seletor | Esperado |
| --- | --- | --- |
| 768–1199, home | `.megafone-box .marca-texto.grito` | `font-size` 24px, `font-weight` 400, cor `rgb(184, 70, 15)`, fundo `rgb(248, 206, 153)` |
| abaixo de 768, home | o mesmo | `font-size` 22px (desvio aceito 2; o axe pode marcar `serious`) |
| ≥1200, home | o mesmo | `font-size` 40px |
| 390, 768 e 1440, `/catalogo` | `.estante-cabecalho` | `padding-top` 48px, `padding-bottom` 32px; `padding-left` 20px / 40px / 96px |
| 1440, `/catalogo` | `.paginacao-circulos .atual` | `font-size` 16px, `font-weight` 800, 44×44 |
| 390, home e `/catalogo` | `.livro-card .capa-poster .capa-titulo` | continua 12px Lilita, creme. Axe `serious` em `.capa-idx-1`, `.capa-idx-2` e `.capa-idx-7` é o desvio aceito 6 e não reprova |

## Medidas CQ-006 — pílula de arquivo

Fonte: `plan.md`, seção "Correção CQ-006". Quatro rotas, três larguras (390×844, 768×1024, 1440×900). Seletor `label.arquivo-acao`. Tolerância de 1 px não se aplica à comparação de largura: a pílula do livro novo tem de ser estritamente mais estreita que `#titulo`.

| Onde | Esperado |
| --- | --- |
| as quatro rotas, nas três larguras | `text-transform` `none`; `innerText` trimado `Escolher arquivo`; `display` `inline-flex`; `margin-top` `0px`; Nunito; peso 800; `font-size` `16px`; fundo `rgb(15, 42, 72)`; texto `rgb(255, 255, 255)`; `border-radius` `999px`; borda de cima `2px solid rgb(15, 42, 72)` |
| `/admin/livros/novo`, nas três larguras | largura da pílula `<` largura de `#titulo` |
| rótulo `label[for]:not(.arquivo-acao)` | `text-transform` `uppercase`. Livro novo: `CAPA`. Edição de livro: `NOVA CAPA`. Cão novo: `FOTO`. Edição de cão: `NOVA FOTO` |
| input | um só; livro `id`/`name` `capa` e `accept` `image/jpeg,image/png,image/webp`; cão `foto` e `image/*`; caixa no máximo 2×2 px se o retângulo existir |
| 1440, `/admin/livros/novo`, foco visível em `#capa` | outline da pílula `3px solid rgb(15, 42, 72)`, offset `2px` |

Rotas da suíte: `/admin/livros/novo`, `/admin/livros/e2e-l1`, `/admin/caes/novo`, `/admin/caes/c1`. Na conferência com `dev:local`, a edição do livro é o primeiro «Editar» de `/admin/livros` (o id do seed de exemplo é aleatório) e a do cão é `/admin/caes/ex-c1`.
