# Contrato: home e `/adocao`

## O que a home deixa de ter

- Não existe `h2` "Disponíveis para adoção".
- Não existe o botão "Ver todos" dessa seção.
- Não existe a dupla `.desktop-caes` / `.mobile-caes` nem a `<nav class="pontos-caes">`.
- O `<style>` no fim de `src/pages/index.astro` que esconde uma ou outra sai junto. O CSS novo fica em `src/styles/global.css`.

## O que a home passa a ter, nesta ordem, dentro de `section.secao-painel`

1. Kicker "Ajuda direta" e `h2` "Cães que estamos ajudando" (já existem).
2. Se `destaques.length > 0`, um `Carrossel` `modo="pagina"` `rotulo="Destaque para adoção"`. Cada slide é um `article.destaque-adocao` com o cão da lista filtrada.
3. Se `listaCaes.length > 0`, um `p.sub-caes` com o texto "Todos os cães ajudados" e um `Carrossel` `modo="faixa"` `rotulo="Cães ajudados"` com classe `carrossel-caes`. Cada filho é um `CaoCard` com `disponivel_para_adocao` repassado. Um único `id` por slug (`cao-{slug}`), não dois.

`destaques` é `ordenarCaesHome(listaCaes).filter(c => c.disponivel_para_adocao === 1)`. `listaCaes` já ordenada é a fileira. Uma consulta só: `SQL_CAES_HOME`.

## Miolo de cada slide do cartaz

- Foto: se houver `foto_chave`, `img` com `alt={`Foto de ${nome}`}`, `width="396"` `height="250"`. Senão, o mesmo bloco `.foto-placeholder` do `CaoCard` (ícone `paw` e o texto "foto do cão"). Sem ilustração nova.
- `span.destaque-fita` com o texto "Procura um lar".
- `p.destaque-kicker` com o texto "Destaque para adoção".
- `h3` com o nome.
- `p` com `trechoHistoria(historia)`.
- `a.btn.btn-prim` "Quero conhecer {nome}" para `/caes/{slug}`.
- `a.btn.btn-fantasma` com `rotuloVerAdocao(destaques.length)` para `/adocao`.

Não colocar `.tag-adocao` no cartaz. Não colocar chips. Não colocar `custeado` no cartaz.

## Estante

`section.secao-papel` mantém o kicker "Livros disponíveis", o `h2` "Na estante agora" e o `a.btn.btn-marinho` "Ver estante completa" para `/catalogo`, nessa ordem, e no lugar da `div.grade-livros.home-quatro` entra um `Carrossel` `modo="faixa"` `rotulo="Livros na estante"` com classe `carrossel-estante`. Os `LivroCard` continuam com as mesmas props de hoje (código, título, autor, conservação, preço, status, capa, reserva). Não passar `variante="linha"`: a linha do mobile vem do CSS, como hoje.

`SQL_ESTANTE_HOME` com `LIMIT 8`.

## `/adocao` e o resto

Não editar `src/pages/adocao.astro`, `src/pages/caes/`, o menu, os indicadores, a transparência, o admin, `src/middleware.ts`, workflows ou `wrangler.jsonc`.

`SQL_CAES_ADOCAO` e `SQL_ANIMAIS` / `SQL_ANIMAIS_ADOCAO` ficam com o texto atual. O teste unitário que exige `LIMIT 3` em `SQL_CAES_ADOCAO_HOME` passa a exigir que essa exportação não exista e que `SQL_CAES_HOME` não tenha `LIMIT`. O `WHERE` de `SQL_CAES_HOME` continua sem `disponivel_para_adocao = 1`. O `SELECT` continua trazendo a coluna.

## Teste que muda de sentido

`tests/e2e/adocao-pagina.spec.ts`, teste "home seção disponíveis para adoção": a home não mostra o `h2` "Disponíveis para adoção". O painel continua. Rex e Nina aparecem no cartaz ou na fileira do painel; Thor aparece na fileira sem ser o único ocupante do cartaz. "Ver todos" dessa seção não existe. O `h1` de `/adocao` continua "Disponíveis para adoção".

O teste "aviso vazio com CI" continua zerando a marca no D1 de e2e. Na home, o `h2` "Disponíveis para adoção" segue ausente (agora sempre). Além disso, o cartaz não está na página e a fileira do painel ainda mostra Rex. `/adocao` segue com o aviso e "Falar com o sebo" para `/contato`. O `finally` que religa a marca de c1, c2 e c3 permanece.
