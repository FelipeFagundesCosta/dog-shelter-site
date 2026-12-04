# Research: Ajustes visuais e animais para adoção

## 1. Texto do botão vira azul

- **Decision**: Travar a cor do texto em seletores que vencem `a:visited`. Primário e marinho usam `var(--branco)`. Fantasma usa `var(--marinho)`. Destrutivo usa `var(--laranja-tinta)`. Incluir `:any-link`, `:hover`, `:focus`, `:focus-visible` e `:active`, para `a` e para `button`.
- **Rationale**: Em `src/styles/global.css`, `a:visited` (especificidade 0,1,1) vem antes e pinta `var(--boina)` (`#284C7A`). `.btn-prim` e `.btn-marinho` são 0,1,0 e perdem. Boina sobre `#D35013` mede 2,05:1; sobre `#0F2A48`, 1,66:1. Branco sobre `#D35013` mede 4,26:1 e já é o texto grande de 19 px aprovado (limiar 3:1, FR-035 da v1 e a design-spec). Branco sobre `#0F2A48` mede 14,53:1. Hover do marinho é `#16335C` (12,63:1). Não escurecer o laranja de repouso.
- **Alternatives considered**: Trocar `a:visited` global para marinho — pintaria todo link visitado e não só o botão. Usar `!important` — desnecessário se o seletor for `a.btn-prim:any-link` (0,2,1).

O navegador esconde a cor visitada de `getComputedStyle`. O teste unitário lê o CSS. O e2e mede repouso, hover, foco e pressionado. A pessoa do front-end olha o visitado.

Anel: a regra global `:focus-visible` já é marinho 3 px / offset 2 px. No botão marinho isso some. Acrescentar `.btn-marinho:focus-visible { outline: 3px solid var(--pessego); outline-offset: 2px; }`.

## 2. Caixas "aceita" e "não aceita"

- **Decision**: As duas páginas usam `.par-caixas`. Zerar a margem vertical das duas caixas. O espaçamento fica no `gap: 28px` da grade. `align-items: stretch` e `height: 100%` nos filhos. De 768 px em diante, `grid-template-columns: 1fr 1fr`. Abaixo, uma coluna.
- **Rationale**: A home já tem `.par-caixas` (`src/pages/index.astro`). `/doar-livros` empilha as seções soltas (`src/pages/doar-livros.astro`). `.caixa-aceita` tem `margin: 1.5rem 0` e `.caixa-recusa` tem só `margin-bottom: 1rem` (`global.css`). Na grade, a margem come a caixa e o topo descola. Conteúdo igual ainda fica torto.
- **Alternatives considered**: Altura mínima fixa — quebra quando a equipe grava mais linhas. JavaScript medindo as caixas — script a mais, proibido pela constituição de performance.

## 3. Fio do preço na fileira

- **Decision**: De 768 px em diante, o miolo do `.livro-card` (o `div` que contém meta, título, autor, `hr.fio-card` e `.preco-linha`) vira coluna flex com `flex: 1`, e `.fio-card` ganha `margin-top: auto`. A grade continua `align-items: stretch`. Não usar `line-clamp` nem altura fixa de título.
- **Rationale**: O cartão já é coluna flex, mas o miolo é bloco. O fio fica logo abaixo do autor, então um título de três linhas empurra o fio. Com o cartão esticado pela grade e o fio empurrado para o fim, o preço alinha na fileira inteira. Abaixo de 768 px o cartão é linha horizontal (`max-width: 767px` em `.grade-livros .livro-card`); essa regra não entra nessa faixa.
- **Alternatives considered**: Subgrid (`grid-template-rows: subgrid; grid-row: span 6`) alinha também, mas briga com a variante linha de 390 px e com o `max-width: 282px` da estante. Subgrid fica de fora.

O seed da suíte ganha o livro `CQ-0004`, publicado, disponível, preço 900 centavos (fora do filtro R$ 10–30), título "Um título comprido de propósito para alinhar a fileira (exemplo)", número 4. Atualizar `sequencias`. Os livros atuais não mudam.

## 4. Fio vertical do hero

- **Decision**: Em `min-width: 1200px`, a grade passa a `grid-template-columns: minmax(280px, 520px) 80px minmax(0, 1fr)` e `gap: 0`. O `hr.hero-fio-vertical` fica com `justify-self: center`, `width: 2px`, `margin: 0`. `.hero-painel` ganha `overflow: hidden` e `min-width: 0` só nessa faixa, para o azul não pintar o vão. Abaixo de 1200 px o fio continua `display: none`.
- **Rationale**: Hoje é `minmax(0, 520px) 2px minmax(0, 1fr)` com `gap: 40px` e o painel em `overflow: visible` (bloco `@media (min-width: 1200px)` de `.hero-grade` / `.hero-painel`). A primeira coluna encolhe até o texto e o painel `1fr` engole o resto; o fio cola na chamada. Um vão fixo de 80 px centra o fio de 2 px (39 px de cada lado).
- **Alternatives considered**: Margem negativa no painel — cobre o fio, que é o bug. Colunas iguais — abandona a coluna de 520 px do cartaz.

## 5. Faixa do topo e navegação

- **Decision**: Em 1024 px ou mais, `.faixa-topo-extra a` é `inline-flex`, `align-items: center`, `gap: 8px`. O pai `.faixa-topo-extra` já é flex e `align-items: center`. Em 1024 px ou mais, `#menu-principal` ganha `margin-left: 44px`. Somado ao `gap: 12px` de `.barra-nav`, o vão marca → "A estante" fica em 56 px. O CTA continua com `margin-left: auto` dentro da nav. Não aplicar essa margem abaixo de 1024 px.
- **Rationale**: O ícone tem `display: block` (`.icone` no componente). Dentro de um `<a>` inline, o bloco e o texto não compartilham a linha do "Doe via PIX". O CTA com `margin-left: auto` (`@media (min-width: 1024px)`) empurra o botão para a direita e os links nascem colados na marca. Abaixo de 1024 px o menu é hambúrguer (`#botao-menu` some só em 1024) e o cabeçalho fechado tem teto de 140 px. 768 px não vira linha única.
- **Alternatives considered**: Centralizar os cinco links no vão inteiro — a captura pede "um pouco", não o centro geométrico, e o número 56 px é medível. Abaixar o breakpoint para 768 — quebra FR-004/FR-005 da fidelidade.

A suíte deixa `instagram_url` nulo (quatro "Ainda não informado" no contato). O exemplo longo tem `@caoquixote.exemplo`. O teste unitário lê a regra no CSS. Quem testa o visual abre `npm run dev:local` com o exemplo.

## 6. Coluna de adoção no D1

- **Decision**: `migrations/0003_adocao.sql` com uma sentença:

```sql
ALTER TABLE caes ADD COLUMN disponivel_para_adocao INTEGER NOT NULL DEFAULT 0
  CHECK (disponivel_para_adocao IN (0, 1));
```

SQLite, desde a 3.37, aceita `CHECK` ao acrescentar coluna e testa as linhas que já existem (documentação `lang_altertable.html`, frase "When adding a column with a CHECK constraint"). O padrão 0 satisfaz o `CHECK`. Wrangler local é 4.165.0. Se o `migrations apply` recusar o `CHECK`, tirar só o `CHECK` da migração e recusar valor diferente de 0 ou 1 em `src/lib/caes.ts`. Não reescrever `0001` nem `0002`.

- **Rationale**: A coluna não pode entrar no `CREATE TABLE` antigo: bancos locais já aplicaram `0001`. `ADD COLUMN ... DEFAULT 0` preenche os cães atuais desligados.
- **Alternatives considered**: Tabela à parte — um join para um booleano. Reescrever `0001` — quebra quem já migrou.

`DadosCao` ganha `disponivel_para_adocao: number`. `criarCao` e `atualizarCao` gravam a coluna. O formulário manda `"1"` só quando a caixa está marcada; ausência é 0, no mesmo padrão de `publicado`.

## 7. Conta e etiqueta

- **Decision**: Trocar `SQL_CASTRACOES` / `castracoesPagas` por `SQL_ANIMAIS_ADOCAO` / `animaisParaAdocao`:

```sql
SELECT COUNT(*) as n FROM caes
WHERE publicado = 1 AND disponivel_para_adocao = 1
```

Rótulo "animais para adoção", legenda "disponíveis". Etiqueta `.tag.tag-adocao` com fundo `var(--pessego)` e texto `var(--marinho)`, irmã de `.tag-otimo`, fora do `<a>` do nome e fora do `h1` da ficha (o título continua só o nome). Texto no DOM: "Disponível para adoção". A caixa-alta é `text-transform` da classe `.tag`.

- **Rationale**: Branco sobre `#D35013` a 12 px fica em 4,26:1 e não serve para texto pequeno. Pêssego/marinho mede 9,88:1 e já é o par da etiqueta "Ótimo". A design-spec descreve a tag como Nunito 800 12 px, `letter-spacing: 0.04em`, padding 5×11, pílula — a classe `.tag` já faz isso.
- **Alternatives considered**: Reusar `tag-otimo` sem classe nova — mistura adoção com estado de livro. Fundo laranja — perde 4,5:1 a 12 px.

`SQL_CAES_HOME` e as consultas de `/caes` e da ficha passam a ler a coluna. A home continua `LIMIT 3`. A conta não tem `LIMIT`.

## 8. O que não se mexe

- Categoria `castracao`, `CATEGORIA_LABEL`, `BarrasMes.astro`, seeds de gasto, `tests/e2e/transparencia.spec.ts` ("Castração").
- Marca-texto do hero, rodapé, histórias ("Castração e vacinas (exemplo)").
- Ícones `data:` e o visto do PIX antes do clique.
- `wrangler.jsonc`, `.github/workflows`, `.dev.vars`, autenticação.
- PNGs em `design/referencias/`. A emenda fica em `design/design-spec.md`.
