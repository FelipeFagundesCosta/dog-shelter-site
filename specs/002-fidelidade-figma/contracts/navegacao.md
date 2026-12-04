# Contrato: navegação e casca

## Endereços

Emenda 2026-11-21 (`006-adocao`): a linha Adoção entrou. Os endereços antigos não mudam. `/adocao` marca Adoção. `/caes` e `/caes/<slug>` continuam marcando Cães ajudados.

| Rótulo visível | href |
| --- | --- |
| A estante | `/catalogo` |
| Como doar | `/doar-livros` |
| Cães ajudados | `/caes` |
| Adoção | `/adocao` |
| Transparência | `/transparencia` |
| Contato | `/contato` |
| Quero doar livros | `/doar-livros` |
| Doe via PIX | `/doar` |
| Ver a estante / Ver estante completa | `/catalogo` |
| Privacidade | `/privacidade` |
| marca | `/` |

## Faixa do topo

- Fundo `--marinho`. Padding 10 px 96 px no desktop, lateral 20 px abaixo de 768 px.
- Texto desktop, Nunito 700 14 px `--creme`: "Todo livro vendido vira cuidado para um animal comunitário."
- Texto abaixo de 1024 px, 12 px, centralizado: "Todo livro vendido vira cuidado animal."
- Em ≥1024 px, à direita: link "Doe via PIX" (`/doar`) em `--pessego`, Nunito 700 14 px, e, só se `instagram_url` existir, ícone Instagram mais o valor cadastrado (também `--pessego`, também com "sai do site" no nome acessível se for link externo).
- Abaixo de 1024 px a faixa não contém o link do PIX nem pode quebrar em duas linhas.

## Barra e menu

- Padding 20×96 no desktop; abaixo de 768 px, 12×20. Fundo da página (`--creme`), não o marinho da faixa.
- Logo `/brand/logo.webp` 64×64 (44×44 abaixo de 1024 px), raio 50%. "CÃO QUIXOTE" Lilita 26 (20 no estreito). "SEBO SOLIDÁRIO" Nunito 800 11 px, letter-spacing 0,18 em, `--laranja-tinta` (9 px no estreito).
- Links Nunito 700 16 px `--marinho`, gap 32, sem sublinhado. Ativo: marca-texto e Nunito 800.
- CTA "Quero doar livros" é `.btn-prim` com ícone coração. No menu aberto, largura total.
- Botão `#botao-menu`: 44×44, borda 1,5 px `--marinho`, raio 12, fundo `--creme-claro`, só abaixo de 1024 px. `aria-controls="menu-principal"`. `aria-expanded` começa `false`. `aria-label` "Abrir menu" ou "Fechar menu".
- Painel aberto: fundo `--creme`, links Nunito 700 18 px, separados por fio 1 px `--marinho`, mais "Doe via PIX", mais o CTA.
- Cabeçalho fechado (faixa + barra) abaixo de 1024 px: altura computada ≤ 140 px.
- Abaixo de 1024 px, `#menu-principal` sem a classe `aberto` fica `display: none` na folha principal, na primeira pintura, sem esperar a classe `js`. Sem JavaScript, `public/menu-sem-js.css` (ligada só por `<noscript><link rel="stylesheet">`) devolve `display: flex`. A classe `aberto` continua abrindo o menu.
- Fio de 2 px `--marinho` na base do cabeçalho, de ponta a ponta.

## Rodapé

- Fundo `--marinho`, padding 72×96×40 (40×20×28 abaixo de 768).
- Logo 72, "CÃO QUIXOTE" Lilita 32 `--creme`, texto osso 17: "Sebo solidário: livros doados viram alimentação, castração e cuidados para animais comunitários."
- Título "CONTATO" Lilita 26 `--pessego`. Cada item presente: círculo 40 px `--painel`, ícone `--pessego` 20 px, rótulo Nunito 800 12 px maiúsculas `--pessego`, valor Alegreya 18 `--creme`.
- Fio 1 px `--boina`. Copyright Nunito 13 `--pessego` com link Privacidade na mesma cor.
- Sempre há um link "Doe via PIX" para `/doar`, Nunito 700 `--pessego`, na linha de copyright ou logo acima dela.
- Item de contato ausente não é renderizado e não usa a frase "Ainda não informado".
- Exceção só em `/catalogo`: faixa compacta, padding 28 px 96 px (lateral 20 px abaixo de 768), uma linha, Nunito 13 px `--pessego`. À esquerda o copyright; à direita os contatos que existirem no cadastro (sem telefone inventado) e o link "Doe via PIX". Sem a grade de logo + duas colunas. Nas outras rotas o rodapé completo permanece.

## Teclado

Ordem de tabulação com o menu aberto: botão, links na ordem visual, CTA. Esc fecha e devolve o foco ao botão. Foco visível 3 px.
