# Quickstart: conferir a fidelidade visual

Pré-requisito: checkout em `002-fidelidade-figma`, `node_modules` já instalado (não adicionar pacote). Node 20.19 ou mais novo.

## Portões

Na raiz do repositório:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

`test:e2e` sobe o Wrangler sozinho (porta 4321), aplica a suíte Playwright, inclusive `tests/e2e/design-fidelity.spec.ts`, e em seguida o Lighthouse de `/`, `/catalogo` e `/contato`. Cada categoria precisa ficar ≥ 0,90. Não reutilizar um `npm run dev` já aberto na mesma porta enquanto o Playwright sobe o servidor com `CI=1`.

## Olho na home de exemplo (não é a suíte)

Outro terminal, estado local de desenvolvimento (seed de exemplo, não o e2e):

```bash
npm run dev:local
```

Abrir `http://127.0.0.1:4321/` e conferir, contra `design/referencias/A-desktop-home.png`, `A-detalhe-hero.png` e `A-mobile-home.png`:

- Ordem: faixa, navegação, hero, quatro números, estante, como doar, cães, transparência, megafone, rodapé.
- Com o seed de exemplo intacto: 1 livro vendido, R$ 21,00 arrecadados, 3 animais ajudados, 2 animais para adoção (Mel e Thor). Emenda 2026-11-21 (`006-adocao`): o terceiro rótulo não é mais "animais atendidos", e o quarto número deixou de ser 1. Não se confere "castrações pagas".
- Quatro livros disponíveis mais recentes: Cinco Minutos, Memórias de um Sargento de Milícias, A Moreninha, Senhora (todos com "(exemplo)" no nome).
- Três cães: Mel, Thor, Luna. Sem valor em reais inventado.
- Transparência de novembro de 2025, total R$ 680,00, barras 29 / 47 / 8 / 4 / 12 por cento.
- Nenhum "412", "3.480" ou "37" na página.

Estante: `design/referencias/A-desktop-catalogo.png`. Busca `quixote` ainda acha Dom Quixote.

## Menu

DevTools em 390 px de largura: cabeçalho fechado com altura ≤ 140 px, botão com `aria-expanded="false"`. Clique abre. Esc fecha. Em 1440 px o botão não aparece e os cinco links aparecem.

## Auditoria do pipeline

Com `npm run dev:local` no ar:

```bash
node /home/felipe/Documents/WebDev/.orquestracao/pipeline/frontend/auditar-front.mjs --repo . --out /tmp/auditoria
```

## CQ-004 — sete medidas residuais

Com `npm run dev:local` (seed de exemplo) e o Chromium:

1. Em 1440 e 768, autor de `.capa-idx-1` e `.capa-idx-7` a 19 px, peso 700, creme. Axe sem `serious`/`critical` de `color-contrast` em `/` e `/catalogo`. O grito do megafone em 390 pode continuar `serious`: é o desvio aceito 2.
2. Em 1440, `.hero-painel img` mede 430×548. Em 390 a imagem termina dentro do painel.
3. Em 390, capa da linha 72×104, padding 8, título Lilita 12 px em caixa-alta, autor da capa invisível e sem vazar.
4. Em `/catalogo/CQ-0015` (sem foto), título da capa em Lilita 30 px, caixa-alta, entrelinha 0,95, texto marinho na capa dourada.
5. Em 768, `.barra-nav` e o miolo com `padding-left` 40 px.
6. Em 1440, cartão de `/catalogo` com 282 px de largura. Os quatro da home continuam 282.
7. `/admin/login` tem meta description e `og:title`, e `noindex`.

A suíte `npm run test:e2e` cobre o mesmo com o seed e2e (`/catalogo/CQ-0002` é a capa laranja sem foto). Lighthouse das três rotas permanece ≥ 0,90.

## CQ-004 ciclo 2 — o que o ciclo 1 ainda reprovou

1. Em 768 px, `.megafone-box .marca-texto.grito` a 24 px, peso 400, `#B8460F` sobre `#F8CE99`. Em 390 px continua 22 px (desvio 2, o axe pode marcar `serious`). Em 1440 px continua 40 px.
2. Em 390 px o título da linha continua 12 px creme dentro da capa 72×104. Axe `serious` nesse título sobre `#5E7A5A`, `#D35013` e `#B8460F` é o desvio aceito 6 e não reprova. Em 768 e 1440 o título da capa volta a 30 px e não está isento.
3. `.estante-cabecalho` em `/catalogo`: `padding-top` 48 px, `padding-bottom` 32 px, `padding-left` 20 / 40 / 96 px em 390 / 768 / 1440. O corpo da estante não perde o recuo.
4. `.paginacao-circulos .atual` a 16 px, círculo 44 px.

O botão "Reservar" com a letra da página em 200% fica de fora. Não se mexe em `overflow-x` de `html` nem de `body`.

## CQ-006 — pílula de arquivo

Com a suíte (`npm run test:e2e`), o teste `pilula de arquivo no painel admin` entra em `/admin/livros/novo`, `/admin/livros/e2e-l1`, `/admin/caes/novo` e `/admin/caes/c1`, nas larguras 1440, 768 e 390. Em cada uma, `label.arquivo-acao` tem `text-transform` `none`, `innerText` `Escolher arquivo`, `display` `inline-flex` e `margin-top` `0px`. No livro novo a pílula é mais estreita que `#titulo`. O rótulo de campo continua em caixa-alta. `#capa` ainda recebe `tests/fixtures/capa.png` sem enviar o formulário.

Com `npm run dev:local` (conta de `.dev-admin.txt`), repetir o olhar em `/admin/livros/novo`, no primeiro «Editar» de `/admin/livros`, em `/admin/caes/novo` e em `/admin/caes/ex-c1`. O texto pintado não é `ESCOLHER ARQUIVO`. No livro novo a pílula não é uma barra da largura do formulário.

Portões, com a porta 4321 livre:

```bash
bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh \
  /home/felipe/Documents/WebDev/dog-shelter-site \
  /home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-006-fidelidade-admin-arquivo/ciclo1/gates-implementador
```

`ERR_CONNECTION_REFUSED` no meio da suíte: liberar a 4321 e rodar de novo. Não é defeito do site, e o ciclo só fecha com PASS.

## O que não precisa migrar

Nenhum SQL novo. Se quiser ver três cartões de passo na home de desenvolvimento, o seed de exemplo pode ganhar quebras de linha em `doacao_passos`, `doacao_aceitos` e `doacao_recusados`. O seed `scripts/seed-e2e.sql` fica com uma linha cada.
