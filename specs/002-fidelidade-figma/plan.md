# Implementation Plan: Fidelidade estrita ao pôster vintage

**Branch**: `002-fidelidade-figma` | **Date**: 2026-11-20 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-fidelidade-figma/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

A v1 em Astro 5 já funciona (catálogo, PIX, cães, transparência, admin). Esta feature só muda a apresentação para a Opção A e acrescenta leitura derivada (indicadores, capa, ordenação opcional). Não há tabela nova, rota nova nem dependência nova.

A casca pública (faixa, menu com hambúrguer, rodapé) passa a ser comum. A home e a estante copiam os frames. As outras páginas usam os mesmos botões, campos, cartões e sobretítulos. O painel ganha topo marinho, navegação lateral e pílulas, inclusive na Equipe.

## Technical Context

**Language/Version**: TypeScript 5.9 strict, Astro 5.18, Node do ambiente v24.22.1 (engines `>=20.19.0`)

**Primary Dependencies**: as já pinadas em `package.json` — `@astrojs/cloudflare` 12, `astro` 5.18, `@fontsource/lilita-one`, `@fontsource/alegreya`, `@fontsource/nunito` (os arquivos `nunito/800.css` e `alegreya/400-italic.css` já existem em `node_modules`). Sem pacote de ícones e sem framework de CSS.

**Storage**: Cloudflare D1 local (`.wrangler/`), só leitura nova. Nenhuma migração.

**Testing**: Vitest 4 (`npm run test`) e Playwright 1.65 + axe (`npm run test:e2e`, que também roda Lighthouse nas rotas `/`, `/catalogo`, `/contato`).

**Target Platform**: site Astro com adapter Cloudflare, páginas renderizadas no Worker. Verificação local com `npm run dev:local` e com o `webServer` já configurado do Playwright (`wrangler dev` na porta 4321).

**Project Type**: site web único na raiz (`src/`, `tests/`).

**Performance Goals**: Lighthouse ≥ 90 nas quatro categorias em `/`, `/catalogo` e `/contato` (já exigido por `scripts/lighthouse.mjs`). `fetchpriority="high"` só na imagem do cão leitor do hero. Demais imagens com `loading="lazy"`.

**Constraints**: CSP atual (`script-src 'self'`, `style-src 'self'`, sem `unsafe-inline`). Um `h1` por página. WCAG 2.2 AA com os desvios da design-spec. Sem rolagem horizontal em 390, 768 e 1440. Cabeçalho fechado ≤ 140 px abaixo de 1024 px.

**Scale/Scope**: as rotas de `design/frontend.json` mais `/admin/senha` e as fichas de edição/exclusão. Até quatro livros e três cães na home. Catálogo continua em 24 por página.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Resultado |
| --- | --- |
| I. Spec-driven | Esta pasta existe antes de código de produção. |
| II. TypeScript strict | Sem `any` novo. Funções de capa, porcentagem e ordenação são puras e testadas. |
| III. Testes | Unitários novos para capa, impacto e `ordem`. E2E antigo atualizado sem afrouxar. E2E novo `tests/e2e/design-fidelity.spec.ts`. |
| IV. Portões | Scripts `lint`, `typecheck`, `test`, `build`, `test:e2e` já existem. Não criar `.gates` nem mudar CI. |
| V. Acessibilidade | Menu com `aria-controls` / `aria-expanded`, um `h1`, rótulos, foco 3 px, aviso de saída do site, axe sem serious/critical. |
| VI. Performance e SEO | Sem JS além de `src/scripts/menu.ts` e o `src/scripts/copiar.ts` já existente. Title, description e Open Graph permanecem no layout público. |
| VII. Segurança | Sem segredo, sem mexer em sessão, CSRF, hash ou CSP. Ícones são SVG estático no componente, não HTML vindo do banco. |

Revisão pós-design: nenhum gate violado. Complexity Tracking vazio.

## Project Structure

### Documentation (this feature)

```text
specs/002-fidelidade-figma/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── visual.md
│   ├── catalogo.md
│   └── navegacao.md
├── tasks.md
└── harness/
```

### Source Code (repository root)

```text
src/
├── styles/global.css          # tokens, reset, primitivos (btn, campo, tag, kicker)
├── scripts/menu.ts            # classe js + abre/fecha + Esc
├── scripts/copiar.ts          # já existe; só o rótulo do botão muda na página
├── lib/capa.ts                # cor e cor do texto da capa
├── lib/impacto.ts             # indicadores e porcentagens (puro + queries)
├── lib/catalogo.ts            # campo ordem, ORDER BY
├── components/
│   ├── Icone.astro
│   ├── Cabecalho.astro
│   ├── Rodape.astro
│   ├── LivroCard.astro
│   ├── CaoCard.astro
│   ├── Kicker.astro
│   └── BarrasMes.astro
├── layouts/Publico.astro      # prop cheia
├── layouts/Admin.astro
└── pages/                     # todas as já existentes, sem rota nova
tests/unit/capa.test.ts
tests/unit/impacto.test.ts
tests/unit/catalogo.test.ts    # casos novos de ordem; os atuais continuam
tests/e2e/design-fidelity.spec.ts
tests/e2e/*.spec.ts            # rótulos atualizados, comportamento igual
```

**Structure Decision**: projeto único já existente. Componentes Astro sem cliente, exceto o script do menu. Estilo compartilhado em `global.css` para o teste de cor enxergar token em toda página, inclusive no admin.

## Architecture

### Layout público

`Publico.astro` ganha `cheia?: boolean`. Sem a prop, `main` continua com `.container` (páginas ainda não migradas não perdem o respiro). Com `cheia`, `main#conteudo` é largura total e cada seção aplica a classe `.miolo`.

`.miolo`: `width: min(1440px, 100%)`; `margin-inline: auto`; padding lateral 96 px em ≥1200 px, 40 px entre 768 e 1199, 20 px abaixo de 768. Faixas coloridas (papel, painel, marinho) são filhas diretas de `main` e pintam a largura toda; o miolo fica por dentro.

O `h1` da página fica no slot, nunca no cabeçalho. "CÃO QUIXOTE" é texto do link da marca.

### Cabeçalho e menu

Estrutura obrigatória (o auditor procura `header button[aria-controls]` e `header nav a`):

```html
<header>
  <div class="faixa-topo">…slogan… <a href="/doar">Doe via PIX</a> …instagram…</div>
  <div class="barra">
    <a class="marca" href="/">logo + CÃO QUIXOTE + SEBO SOLIDÁRIO</a>
    <button type="button" id="botao-menu" aria-controls="menu-principal" aria-expanded="false" aria-label="Abrir menu">ícone menu</button>
    <nav id="menu-principal" aria-label="Principal">…links e CTA…</nav>
  </div>
</header>
```

`src/scripts/menu.ts` é importado por `<script>` do componente (Astro emite módulo em `/_astro/`, compatível com `script-src 'self'`). O botão alterna a classe `aberto` na `nav`, `aria-expanded` e o `aria-label` ("Abrir menu" / "Fechar menu"), troca o ícone para "x" e escuta Esc. Clique num link fecha. A classe `js` no `<html>` pode continuar sendo marcada, mas **não** controla o `display` inicial do menu.

CSS (correção do ciclo 2, D1): abaixo de 1024 px, `#menu-principal:not(.aberto)` fica `display: none` na folha principal, desde a primeira pintura. Esperar o módulo para esconder o menu desloca o `main` (~0,39 de CLS) e derruba o Lighthouse de `/` e `/contato` abaixo de 0,90. Em ≥1024 px a nav é flexível e o botão é `display: none`. Sem JavaScript, `Publico.astro` inclui no fim do `<head>` um `<noscript><link rel="stylesheet" href="/menu-sem-js.css"></noscript>`. Essa folha em `public/menu-sem-js.css` só recoloca `display: flex` no menu abaixo de 1024 px. `style-src 'self'` em `src/middleware.ts` descarta `<style>` e o atributo `style`; não ligar `inlineStylesheets: always` (quebra `tests/e2e/doar-pix.spec.ts`). Não editar o middleware.

"Doe via PIX" na faixa só em ≥1024 px. Abaixo disso o link existe dentro da `nav` (some junto com o menu fechado). O rodapé sempre mostra o link. A home também o mostra na seção de transparência.

Item ativo: `aria-current="page"` quando o caminho é igual ao href ou começa com `href + "/"`. Assim `/doar-livros` não acende um hipotético `/doar`, e `/catalogo/CQ-0001` acende A estante.

### Rodapé

Cinco contatos possíveis (WhatsApp, Instagram, e-mail, endereço, horário), cada um omitido se o setting for NULL. Não escrever "Ainda não informado" aqui. WhatsApp e Instagram são links externos com texto acessível contendo "sai do site". Copyright: `© {ano} Cão Quixote · Sebo solidário · Feito com livros e carinho` e link `/privacidade`.

### Primitivos em `global.css`

Reset: `button, input, select, textarea { font: inherit; color: inherit; }`. `appearance: none` em select, checkbox e radio que usarem `.campo` ou `.escolha`.

| Classe | Regra |
| --- | --- |
| `.btn` | inline-flex, centro, gap 10 px, padding 15×26, raio 999, Nunito 800 16 px, sem sublinhado, borda 2 px transparente |
| `.btn-prim` | fundo `--laranja`, texto `--branco`, 19 px |
| `.btn-marinho` | fundo `--marinho`, texto `--branco` |
| `.btn-fantasma` | fundo transparente, borda 2 px `--marinho`, texto `--marinho` |
| `.btn-perigo` | fantasma com borda e texto `--laranja-tinta` |
| `.btn-bloco` | width 100% (mobile e login) |
| `.btn:hover` | prim escurece para `--laranja-escuro`; marinho para `--painel`; fantasma ganha fundo `--papel` |
| foco | `outline: 3px solid var(--marinho); outline-offset: 2px`. Dentro de `.faixa-painel` ou `.rodape` ou `.como-comprar`, outline `--pessego` |
| `.campo` | fundo `--creme-claro`, borda 2 px `--marinho`, raio 12, padding 12×16, Nunito 16, largura 100%. Foco: borda `--laranja` e `box-shadow: 0 0 0 3px var(--pessego)` |
| `.escolha` | input 20×20, raio 5, borda 1,5 `--marinho`, fundo `--creme-claro`; marcado: fundo `--marinho` e check branco via `background-image` SVG com traço `#FFFFFF` |
| `.tag` | Nunito 800 12 px, maiúsculas, ls 0,04 em, padding 5×11, raio 999 |
| `.tag-otimo` | fundo `--pessego`, texto `--marinho` |
| `.tag-bom` | fundo `--papel`, texto `--marinho` |
| `.tag-marcas` | fundo `--creme`, texto `--boina` (Regular e Gasto) |
| `.kicker` | Nunito 800 14 px (13 px abaixo de 768), maiúsculas, ls 0,10 em, `--laranja-tinta`; sobre painel, `--pessego` |
| `.marca-texto` | Alegreya 700, fundo `--pessego`, padding 0 6 px, raio 3 px, texto `--laranja-escuro`, 26 px no desktop e 19 px abaixo de 768 |
| `.msg-ok` | fundo `--painel`, texto `--pessego`, raio 12, padding 16 |
| `.msg-erro` | borda e texto `--laranja-tinta`, ícone `x` |

Hover de botão não usa sublinhado. `:active` translada 1 px para baixo.

### Escala por faixa (research.md decide o miolo)

- ≥1200 px: coluna "Desktop 1440" da design-spec.
- <768 px: coluna "Mobile 390".
- 768–1199 px: hero 56 px, h1 de página 60 px, h2 40 px, lead 28 px, número de estatística 40 px, numeral de passo 48 px. Traços do hero só em ≥1200 px.

### Home

`src/pages/index.astro` com `cheia`. Ordem das seções igual à spec. Textos fixos do hero, do megafone e dos títulos saem de `design/figma-fonte/opcao-a-home-desktop.txt` (citados na spec). Não usar `public/brand/caixa-megafone.webp` na home; o megafone é `Icone` 96 px. O cão leitor é `/brand/cao-lendo.webp`, `width="430"` `height="548"`, `fetchpriority="high"`, sem `loading="lazy"`, dentro do painel de 600 px de altura no desktop e 380 px abaixo de 768 px.

Dados: `impacto.ts` e as queries de `data-model.md`. Cartões reutilizam `LivroCard` (variante `linha` abaixo de 768) e `CaoCard`. No celular a lista de cães é `scroll-snap` horizontal; os pontos são links para `#cao-{slug}`.

### Estante

`src/pages/catalogo/index.astro` com `cheia`. Formulário GET para `/catalogo`. Radios `.escolha` para gênero, estado e disponibilidade. Preço são três links que reescrevem `preco_min`/`preco_max` e mantêm o resto (`contracts/catalogo.md`). Campos ocultos repetem o preço atual para o submit do formulário não apagá-lo. `<details class="filtros">` fechado por padrão; em ≥1024 px o painel é forçado visível com `display: block !important` e o `summary` some.

Grade: 3 colunas ≥1200 px, 2 colunas de 768 a 1199, linhas abaixo de 768 (capa 72×104, botão redondo com nome acessível que inclui "Reservar" e "sai do site"). O gap da grade do catálogo é 31 px; `.home-quatro` permanece em 40 px. Paginação: `hrefPaginacao` já existe; o círculo atual tem fundo `--marinho` e texto `--branco`; os outros, borda `--marinho`. Um círculo mesmo com uma página só.

"Como comprar": em ≥768 px, três colunas com ícone pêssego, título Lilita 22 px `--creme` e texto 16 px `--osso`. As frases continuam as três já publicadas (escolher o livro, chamar no WhatsApp, retirar no ponto de coleta). Não inventar horário de sábado nem forma de pagamento. O `select name="ordem"` fica na linha dos atalhos (rótulo "Ordenar:", Nunito 700 15 px) e continua no GET junto com os outros filtros.

Rodapé só de `/catalogo`: faixa compacta descrita em `contracts/navegacao.md`. As outras páginas públicas mantêm o rodapé completo.

### Ficha, cães, doar, PIX, contato, transparência, privacidade, 404

Seguir a seção 3 da design-spec e `contracts/visual.md`. Não alterar `src/lib/pix.ts`, `src/pages/doar/qr.ts` nem o id `payload-pix` e o `img` com nome acessível "QR Code PIX da doação". O botão `#copiar-chave` passa a dizer "Copiar código PIX" e, no sucesso, "Copiado!". `src/scripts/copiar.ts` hoje escreve "Chave copiada"; mudar para "Copiado!" e manter o fallback de `select()` no campo.

O teste `doar-pix.spec.ts` exige um `<script type="module" src>` contendo `/_astro/` e proíbe a palavra `clipboard` em script inline. O menu e a cópia continuam como módulos processados pelo Astro, nunca `is:inline`.

Contato: a frase "Ainda não informado" fica só no `main`. O teste deve passar a `page.locator("main").getByText("Ainda não informado")` para continuar exigindo 4 ocorrências mesmo se o rodapé existir.

### Admin

`Admin.astro`: topo marinho full-bleed com logo 44 px, a palavra PAINEL (elemento `p`, não `h1`), e-mail da sessão e botão fantasma "Sair" (borda e texto `--pessego`). Abaixo, em ≥1024 px, grade com lateral 240 px e miolo creme. Abaixo disso, `<details>` com summary "Seções". Links na ordem: Livros, Cães, Transparência, Equipe, Configurações, Histórico. O logo aponta para `/admin`. Cada página já tem seu `h1`; não acrescentar outro.

Login (`src/pages/admin/login.astro`) não usa o layout autenticado. Página creme, cartão central `.cartao` borda 2 px raio 24, h1 "ENTRAR", campos `.campo`, botão `.btn-prim.btn-bloco`.

Troca de senha, formulários e tabelas usam as classes primitivas. Botões da Equipe: Criar = `.btn-prim`; Desativar = `.btn-perigo`; Reativar e Senha temporária = `.btn-fantasma`. Os nomes acessíveis permanecem "Criar", "Desativar", "Reativar", "Senha temporária", "Entrar", "Salvar", "Incluir", "Confirmar exclusão".

`select` do admin (categoria, conservação, status, tipo de PIX) recebe `.campo` e seta desenhada em CSS, `appearance: none`.

### O que não fazer

- Não editar `migrations/`, `src/lib/auth/**`, `src/middleware.ts` (CSP), `src/lib/pix.ts`, `wrangler.jsonc`, `.github/`, `.dev.vars`, `package.json` (dependências ou scripts).
- Não mudar URLs, ids de formulário (`nome`, `email`, `senha`, `csrf`, `acao`) nem a frase "Não é possível desativar o último acesso ativo."
- Não apagar `tests/`. Não usar `--no-verify`. Não dar push.

## Testing

Atualizações obrigatórias, sem enfraquecer:

| Arquivo | De | Para |
| --- | --- | --- |
| `tests/e2e/home-contato.spec.ts` | `.causa` contém "medicamentos" | o marca-texto contém "alimentação", "castração", "medicação" e "cuidados". Links `a[href]` dos seis caminhos continuam visíveis em viewport desktop |
| `tests/e2e/home-contato.spec.ts` | `getByText("Ainda não informado")` na página | o mesmo texto, contado 4 vezes, restrito a `main` |
| `tests/e2e/catalogo.spec.ts` | `select#genero` e `option` | `input[name="genero"]` com values `todos`, `romance`, `aventura` |
| `tests/e2e/catalogo.spec.ts` | `/Reservar pelo WhatsApp/` | `/Reservar no WhatsApp/` e o nome ainda contém "sai do site"; href `wa.me` e o texto da mensagem não mudam |
| `tests/e2e/doar-livros.spec.ts` | headings "Passos", "Aceitos", "Recusados", "Entrega" | os textos do seed e2e visíveis: "Passo 1", "Aceitos", "Recusados", "Entrega" |
| `tests/e2e/transparencia.spec.ts` | "lançados manualmente" | manter a frase no parágrafo da página para o teste não precisar mudar; se o texto sair, o teste continua exigindo "Alimentação", "Castração", `/800/` e `/junho de 2025/i` |

`tests/e2e/design-fidelity.spec.ts` (detalhe em `contracts/visual.md`): para `/`, `/catalogo`, `/contato`, `/doar`, `/caes`, `/doar-livros`, `/transparencia`, `/privacidade`, `/pagina-que-nao-existe` e `/admin/login`, em 390×844, 768×1024 e 1440×900: `scrollWidth <= clientWidth` no documento. Em uma amostra de elementos visíveis, `color`, `backgroundColor` e `borderTopColor` (só se a borda tem largura > 0) normalizados para hex estão na paleta ou são transparentes. Elementos com texto usam família que contém "Lilita One", "Alegreya" ou "Nunito". Em 390 px na home, o botão do menu abre (`aria-expanded=true`), Esc fecha (`false`). Em 1440 px os links "A estante" e "Quero doar livros" estão visíveis e o botão de menu não está.

Unitários de capa travam `CQ-0001` → `#284C7A`, `CQ-0002` → `#D35013`, `CQ-0003` → `#5E7A5A`. Unitário de ordem: `ordem` ausente gera `ORDER BY numero DESC`; `preco_asc`, `preco_desc` e `titulo` geram as cláusulas de `contracts/catalogo.md` e continuam com `LIMIT 24`.

## Correção ciclo 2 (decisões que o código atual contraria)

O atributo `style` e a tag `<style>` inline não pintam: a CSP é `style-src 'self'`. Medida visual vai para classe em `src/styles/global.css` (ou `<style>` do componente, que o Astro extrai para arquivo). Isso vale para hero, doar livros, ficha, admin e o `display: inline` dos formulários.

Hero em ≥1200 px, valores de `design/figma-fonte/opcao-a-home-desktop.txt` linhas 81–92: padding vertical 40 px / 72 px **sem** zerar o padding lateral do `.miolo`; traços laranja 34×40 dos dois lados do h1; coluna de 520 px com a frase Alegreya 700 40 px "Aqui você doa, a gente vende e algum animal comunitário se beneficia!"; fio 2 px; pata 40 px ao lado de "Todo dinheiro arrecadado vira" (Alegreya 700 26 px); grade `minmax(0, 520px) 2px minmax(0, 1fr)`; fio vertical visível; painel 600 px. A regra `display: none` do fio vertical tem de vir **antes** do `@media (min-width: 1200px)`, senão o painel cai na coluna de 2 px.

Capa do cartão (não da ficha): altura 330 px, título Lilita 30 px, autor Alegreya 15 px peso 400. A ficha mantém proporção 1 / 1,35. Abaixo de 768 px, home e catálogo usam a linha de livro.

Megafone desktop: linha, padding do box 36×48, recuo do miolo 96, marca-texto **Lilita One 40 px** (não herda o clamp Alegreya de 26 px) com o texto "nos chama e traz pra gente!". Frase ao lado: "Dá uma olhada aí na estante e, se tiver algum livro em boas condições,".

Transparência da home em ≥1200 px: grade `480px 1fr`, gap 64 px; total Lilita 72 px. O link "Doe via PIX" dessa seção tem `href="/doar"`.

Seções no desktop: padding vertical 80 px (faixa papel) ou 96 px (painel, doar, transparência). Rodapé completo: padding 72 px 0 40 px. Kicker desktop 14 px (13 px abaixo de 768). H1 interno em ≥1200 px: 88 px, line-height 0,95, `font-weight: 400` (Lilita One só tem 400; o negrito do user agent é sintético). O h1 da home continua 84 px. Exceções em ≥1200 px (não herdam os 88 px): título da ficha do livro e nome do cão, 52 px; H1 do admin e do login, 44 px.

## Correção CQ-003-retomada ciclo 2

O ciclo 1 da retomada reprovou no tester e no Tester de Front-end. Gates PASS. O código em `2f5a157` ainda contraria a design-spec nestes pontos. A ordem no arquivo CSS decide: uma regra solta que vem **depois** de um `@media` ganha quando a especificidade é igual.

- Ficha sem foto: `.ficha-capa` (o `div` e a `img`) com `aspect-ratio: 1 / 1.35`. O `min-height: 320px` da página não pode vencer.
- Grade de livros: item com `min-width: 0`. No cartão desktop o texto visível do botão é "Reservar" (padding 10×16, Nunito 800 14). "sai do site" fica no `aria-label`, que já existe. A ficha continua com "Reservar no WhatsApp (sai do site)" visível.
- Hero: em ≥1200 px o painel tem `min-height: 600px` e `padding: 24px`, declarados **depois** da regra base. Abaixo de 768 px a caixa tem 380 px de altura e a imagem cabe dentro. H1 do hero: 38 px e line-height 1 abaixo de 768 px; 56 px de 768 a 1199 px (escala desta página, não os 38 px da coluna mobile); 84 px em ≥1200 px.
- Megafone: a caixa não tem fundo pêssego nem texto laranja. Pêssego e `--laranja-escuro` ficam só em `.marca-texto`.
- Home "Como doar seus livros": os mesmos `.passo-card`, `.caixa-aceita` e `.caixa-recusa` de `/doar-livros`, com o texto do painel. Uma linha no seed continua sendo um cartão. Não inventar os três passos do cartaz.
- CTA "Quero doar livros": `#menu-principal a.nav-cta` com rótulo branco 19 px, padding 15×26, fundo `--laranja`, no desktop e no menu aberto. A regra `#menu-principal a` não pode deixar o rótulo marinho.
- Links: `a { text-decoration: none }`. "Excluir" na edição do cão e "Excluir livro" na edição do livro usam `btn btn-perigo`.
- Placeholder do cão na ficha: classe em `global.css` (papel, raio 20, pata, "foto do cão"). Nenhum atributo `style` (a CSP é `style-src 'self'`).
- PIX: chave e payload visíveis. `#payload-pix` continua sendo o BR Code, agora um campo. O botão copia esse valor, não a chave. Cartão com borda 2 px e raio 24 px. O teste `toHaveText` do `<p hidden>` passa a `toHaveValue`.
- Numeral de passo: 34 px abaixo de 768 px, 48 px de 768 a 1199 px, 64 px em ≥1200 px.
- "Como comprar" do catálogo fica depois da grade, na largura do `.miolo`, não dentro da coluna dos livros. Na ficha do livro ele continua na coluna.
- Títulos "Gênero/Estado/Preço/Disponibilidade" deixam de ser `h3` (axe `heading-order` em `/catalogo`). O visual Nunito 800 13 maiúsculas `--laranja-tinta` permanece.
- Login com campo vazio: sem balão nativo (`novalidate`), mensagem `.msg-erro` e borda `--laranja-tinta` no campo vazio, decidido em `src/pages/admin/login.astro` **antes** de `processarLogin`. Não editar `src/lib/auth/**`. Senha errada continua "E-mail ou senha inválidos."

## Complexity Tracking

> Nenhuma violação da constituição. Tabela vazia de propósito.
