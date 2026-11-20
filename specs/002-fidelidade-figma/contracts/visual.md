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
