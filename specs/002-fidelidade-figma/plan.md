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

## Correção CQ-004 (fidelidade residual)

O ciclo 2 da retomada (HEAD `fd4999b`) reprovou em quatro divergências maiores e três menores. Gates passaram. Esta seção é a lista fechada. Não reabrir T001–T044. Não editar `package.json`, seeds, `src/lib/auth/**`, `src/middleware.ts`, `src/lib/pix.ts`, `migrations/` nem o arquivo `public/brand/cao-lendo.webp`.

A pilha não muda: Astro 5.18, TypeScript strict, Vitest, Playwright, axe-core 4.14.1, Node v24.22.1. Sem dependência nova. A constituição segue atendida: o contraste do autor passa a ser texto grande no critério do axe; a entrada do painel ganha descrição e Open Graph; os scripts de portão já existem.

### 1. Autor nas capas laranja (FR-036) — maior

Medido: creme `#F9E9C8` sobre `#D35013` = 3,56:1 e sobre `#B8460F` = 4,47:1, a 15 px peso 400. O axe marca `serious` em `/` e `/catalogo` a 768 e 1440. Nenhuma cor da paleta chega a 4,5:1 sobre `#D35013` a 15 px (branco = 4,26:1; marinho = 3,41:1). Escurecer o fundo sairia das oito cores. Subir só para 18 px negrito ainda é texto pequeno no axe 4.14 (`Math.ceil(18 * 72) / 96 = 13,5`, e o limiar de negrito é 14 pt).

Decisão: manter `--creme`. Nas duas capas, o autor fica `font-size: 19px` e `font-weight: 700`. O axe trata isso como texto grande (`ceil(19 * 72) / 96 = 14,25`, limiar 3:1, comparação estrita `>`). 3,56 e 4,47 passam. O título Lilita 30 px permanece creme. As outras capas permanecem a 15 px peso 400. `@fontsource/alegreya/700.css` já está importado na linha 4 de `src/styles/global.css`.

Inserir **depois** do bloco `.ficha-capa.capa-poster .capa-autor` (por volta da linha 1414), fora de `@media`, para vencer a regra de 15 px / peso 400 que está em `@media (min-width: 768px)`:

```css
.capa-poster.capa-idx-1 .capa-autor,
.capa-poster.capa-idx-7 .capa-autor {
  font-size: 19px;
  font-weight: 700;
}
```

Usar `19px`, não `rem` e não `em`: o `body` está em `1.0625rem` (17 px) e um `em` errado sairia de 19 px. Não alterar a regra de cor que já pinta título e autor de `--creme` em `.capa-idx-1` e `.capa-idx-7`. Não mudar `src/lib/capa.ts` nem o teste "laranja usa título e autor creme".

Em `design/design-spec.md`, sem mexer nos PNG:

- No fim do parágrafo de texto da capa (seção 1), acrescentar a exceção: autor dessas duas capas é Alegreya 700 a 19 px `--creme`; título Lilita 30 continua creme.
- Na linha do card de livro (seção 2), uma frase: nas capas `#D35013` e `#B8460F` o autor é Alegreya 700 19 px creme.
- Novo item 5 em "Desvios aceitos": autor nessas duas capas a 19 px negrito creme, porque 15 px não atinge 4,5:1 com a paleta. As outras capas continuam a 15 px.

### 2. Cão do hero em 1440 px (FR-007) — maior

`public/brand/cao-lendo.webp` é VP8 314×400. O HTML já declara `width="430"` `height="548"`. Em `@media (min-width: 1200px)`, `src/styles/global.css` põe `width: auto` e `height: auto` em `.hero-painel img`, e o navegador desenha o bitmap intrínseco.

Trocar só o bloco da imagem (manter `min-height: 600px`, `padding: 24px`, raio 6 e `overflow: visible` do painel; não tocar o `@media (max-width: 767px)`):

```css
.hero-painel img {
  max-height: none;
  width: 430px;
  height: auto;
  aspect-ratio: 430 / 548;
  max-width: 100%;
}
```

`aspect-ratio: 430 / 548` com largura 430 px produz altura 548 px. `max-width: 100%` encolhe junto se a coluna for mais estreita que 430 px, então 1200 px não estoura. Em 768 px a regra de 1200 px não se aplica e o atributo HTML continua valendo (já mediu 430×548). Em 390 px a imagem continua dentro do painel de 380 px.

### 3. Capa da linha em 390 px (FR-037) — maior

A caixa já é 72×104. O miolo não: padding 20 px, título 24 px, autor 24 px peso 700 com `overflow: visible`, e o autor sai da base. O script `design/figma-fonte/opcao-a-mobile-catalogo.txt` linha 61 manda: capa 72×104, raio 6, padding 8, só o título Lilita One 12 px maiúsculas, `justify: MAX` (alinhado à base). O autor da linha fica no `<p class="autor">`, fora da capa.

Dentro do `@media (max-width: 767px)` que já existe (por volta da linha 1429), acrescentar, sem apagar as regras de 72×104:

```css
.grade-livros .livro-card .capa-poster {
  padding: 8px;
  overflow: hidden;
  justify-content: flex-end;
}
.grade-livros .livro-card .capa-poster .capa-titulo {
  font-family: var(--fonte-titulo);
  font-size: 12px;
  font-weight: 400;
  line-height: 0.95;
  text-transform: uppercase;
}
.grade-livros .livro-card .capa-poster .capa-autor {
  display: none;
}
```

`box-sizing` já é `border-box`, então padding 8 não muda os 72×104. Não esconder `.livro-card .autor` nem `.autor-ficha`. Não aplicar isso a `.ficha-capa`. Na design-spec, na frase "Linha de livro (mobile)", acrescentar o miolo: padding 8, só o título Lilita 12 px maiúsculas alinhado à base.

### 4. Título da capa na ficha (FR-038) — maior

`.ficha-capa.capa-poster .capa-titulo` só declara `font-size` e `line-height`, então herda Alegreya do `body` e não vai para caixa-alta. A regra Lilita/`uppercase` está em `.livro-card .capa-poster .capa-titulo` e não alcança a ficha. Substituir o bloco da ficha por:

```css
.ficha-capa.capa-poster .capa-titulo {
  font-family: var(--fonte-titulo);
  font-size: 1.875rem;
  font-weight: 400;
  line-height: 0.95;
  text-transform: uppercase;
}
```

A cor por índice já está certa (dourado = marinho). Na design-spec, no item "Detalhe do livro", uma frase: o título pintado na capa sem foto é Lilita One 30 px maiúsculas, line-height 0,95; na capa dourada o texto é marinho.

### 5. Recuo do tablet (FR-039) — menor

`.barra-nav.miolo` em `src/components/Cabecalho.astro` perde os 40 px do `.miolo` porque `.barra-nav { padding: 12px 20px }` vem depois e o atalho zera os quatro lados. De 1024 px em diante já existe `padding: 20px 96px`. Inserir **depois** desse bloco de 1024 px:

```css
@media (min-width: 768px) and (max-width: 1023px) {
  .barra-nav {
    padding-inline: 40px;
  }
}
```

Não mudar `.faixa-topo`. Não mudar o padding vertical de 12 px. O `<style>` do `Cabecalho.astro` só mexe em `flex-wrap`; não é preciso editá-lo.

### 6. Largura do cartão na estante (FR-039) — menor

Em 1440 px o miolo útil tem 1248 px. Filtro 260 px + vão 24 px deixam 964 px. Três colunas `1fr` com vão 31 px dão cartão de 301 px. A home com quatro colunas e vão 40 px já dá 282 px. Limitar só o cartão da estante, de 1200 px em diante, para não estourar entre 1200 e 1439:

```css
@media (min-width: 1200px) {
  .pagina-estante .grade-livros .livro-card {
    width: 100%;
    max-width: 282px;
    justify-self: start;
  }
}
```

Não alterar `.grade-livros.home-quatro`, o vão de 31 px nem `details.filtros` (260 px). A página `src/pages/catalogo/index.astro` já usa `pagina-estante`.

### 7. Entrada do painel (FR-040) — menor

`src/pages/admin/login.astro` tem `<title>` e `noindex` e não usa `Publico.astro`. Não passar a usar esse layout (ele traria cabeçalho e rodapé). No `<head>`, depois do título, manter o `noindex` e acrescentar:

```html
<meta name="description" content="Acesso da equipe ao painel do Cão Quixote." />
<meta property="og:title" content="Entrar — Painel Cão Quixote" />
<meta property="og:description" content="Acesso da equipe ao painel do Cão Quixote." />
<meta property="og:locale" content="pt_BR" />
<meta property="og:image" content="/brand/og.webp" />
<meta property="og:url" content={Astro.url.href} />
```

Não acrescentar isso em `src/layouts/Admin.astro`.

### Testes

Não afrouxar asserção existente. Acrescentar em `tests/e2e/design-fidelity.spec.ts`:

| Viewport | URL | O que ler | Esperado |
| --- | --- | --- | --- |
| 1440×900 | `/catalogo/CQ-0002` | `.ficha-capa .capa-autor` | `font-size` 19px, `font-weight` 700, cor `rgb(249, 233, 200)`; o título `.capa-titulo` contém "Lilita One", `text-transform` `uppercase`, `font-size` 30px |
| 1440×900 | `/` | `.hero-painel img` `getBoundingClientRect` | largura 430 ± 1, altura 548 ± 1; `fetchpriority` `high` |
| 390×844 | `/catalogo` | primeiro `.livro-card .capa-poster` | caixa 72×104 ± 1, `padding-top` 8px, `overflow` `hidden`; `.capa-titulo` 12px, família com "Lilita One", `uppercase`; `.capa-autor` não visível; `p.autor` visível |
| 768×1024 | `/` | `.barra-nav` e `.hero-home.miolo` (ou o primeiro `.miolo` de seção) | `padding-left` 40px nos dois |
| 1440×900 | `/catalogo` | cada `.livro-card` | largura 282 ± 1; `scrollWidth` do documento ≤ `clientWidth` + 1 |
| qualquer | `/admin/login` | `meta[name=description]`, `meta[property=og:title]`, `meta[name=robots]` | descrição e `og:title` com os textos da FR-040; `content` do robots contém `noindex` |

`CQ-0002` no seed e2e é publicado, reservado, sem foto e índice 1 (`#D35013`). O seed e2e não tem capa índice 7; a regra CSS lista `.capa-idx-1` e `.capa-idx-7` no mesmo bloco. Não editar `scripts/seed-e2e.sql`.

Rodar `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` e `npm run test:e2e`. Lighthouse de `/`, `/catalogo` e `/contato` permanece ≥ 0,90 nas quatro categorias. Não criar `.gates`.

### Constituição (revisão pós-CQ-004)

| Princípio | Resultado |
| --- | --- |
| I–IV | Sem stack nova, sem pacote, portões iguais. Teste de regressão para cada divergência. |
| V | Autor laranja passa no limiar de texto grande do axe 4.14.1. Sem violação `serious` nova. |
| VI | Login ganha description e Open Graph no mesmo conjunto do layout público, e continua `noindex`. |
| VII | Nenhum segredo, nenhuma mudança de sessão, CSP ou PIX. |

## Correção CQ-004 (fidelidade residual)

Sete divergências medidas no ciclo 2 da retomada (HEAD `fd4999b`). A pilha não muda: Astro 5.18, TypeScript strict, Vitest, Playwright, axe 4.14.1, Node v24.22.1. Nenhum pacote novo. Nenhum arquivo em `migrations/`, `src/lib/auth/**`, `src/middleware.ts`, `src/lib/pix.ts`, `package.json` ou seeds.

Revisão da constituição depois deste desenho: o princípio V passa a ser cumprido no autor laranja (texto grande a 19 px negrito, limiar 3:1). O princípio VI passa na entrada do painel (descrição e Open Graph), que hoje não usa `Publico.astro`. Sem violação nova. Complexity Tracking continua vazio.

### 1. Autor nas capas laranja (FR-036)

Medido: creme `#F9E9C8` sobre `#D35013` = 3,56:1; sobre `#B8460F` = 4,47:1. A 15 px peso 400 o limiar é 4,5:1. Nenhuma cor da paleta chega a 4,5:1 sobre `#D35013` (branco `#FFFFFF` fica em 4,26:1; marinho `#0F2A48` fica em 3,41:1). Não escurecer o fundo: as oito cores de capa estão travadas em `src/lib/capa.ts` e em `tests/unit/capa.test.ts`.

O axe 4.14.1 (`node_modules/axe-core/axe.js`, `colorContrastEvaluate`) trata como texto pequeno quando `pt = ceil(px * 72) / 96` é menor que 14 no negrito (`boldValue` 700) ou menor que 18 no peso regular. 18 px negrito dá 13,5 pt e continua pequeno. 19 px negrito dá 14,25 pt, texto grande, limiar 3:1. 3,56 e 4,47 passam.

`@fontsource/alegreya/700.css` já está importado na linha 4 de `src/styles/global.css`. `body` está em `1.0625rem` (17 px); por isso o tamanho vai em `19px`, não em `em`.

A cor creme já está em `.capa-idx-1` e `.capa-idx-7` (título e autor). Não separar o título. Depois do bloco `.ficha-capa.capa-poster .capa-autor` (por volta da linha 1414), acrescentar — a regra precisa vir **depois** do `@media (min-width: 768px)` que põe o autor do cartão em `0.9375rem` / peso 400, senão os 15 px vencem:

```css
.capa-poster.capa-idx-1 .capa-autor,
.capa-poster.capa-idx-7 .capa-autor {
  font-size: 19px;
  font-weight: 700;
}
```

Os dois seletores ficam no mesmo bloco. `coresTextoCapa` em `src/lib/capa.ts` continua devolvendo `var(--creme)` para esses fundos. O teste unitário "laranja usa título e autor creme" não muda.

Em `design/design-spec.md`, sem mexer nos PNG:

- No fim do parágrafo de texto da capa (seção 1), a exceção: autor dessas duas capas é Alegreya 700 a 19 px creme; título Lilita 30 continua creme.
- Na frase do card de livro (seção 2), a mesma exceção.
- Desvio aceito número 5, com o motivo (15 px não atinge 4,5:1 na paleta). Não renumerar os desvios 1 a 4.

### 2. Cão do hero em 1440 px (FR-007)

`public/brand/cao-lendo.webp` é VP8 314×400. O HTML já declara `width="430"` `height="548"` e `fetchpriority="high"`. Em `@media (min-width: 1200px)`, `.hero-painel img` hoje tem `width: auto` e `height: auto`, e o navegador desenha o bitmap. Substituir só esse bloco da imagem (o painel continua `min-height: 600px`, `padding: 24px`, raio 6). Não editar as regras de `max-width: 767px`.

```css
.hero-painel img {
  max-height: none;
  width: 430px;
  height: auto;
  aspect-ratio: 430 / 548;
  max-width: 100%;
}
```

`aspect-ratio` faz a altura usada ser 548 quando a largura é 430, e encolhe junto se a coluna for mais estreita que 430. Não reexportar o webp.

### 3. Capa da linha em 390 px (FR-037)

A caixa 72×104 já está no bloco `@media (max-width: 767px)`. O miolo não: a regra base põe `padding: 20px`, título e autor a `1.5rem`, e `overflow` da capa é `visible`. O autor (`<span class="capa-autor">`) sai da caixa. O `<p class="autor">` ao lado da capa fica.

Dentro desse mesmo bloco de 767 px, acrescentar:

```css
.grade-livros .livro-card .capa-poster {
  padding: 8px;
  overflow: hidden;
  justify-content: flex-end;
}
.grade-livros .livro-card .capa-poster .capa-titulo {
  font-family: var(--fonte-titulo);
  font-size: 12px;
  font-weight: 400;
  line-height: 0.95;
  text-transform: uppercase;
}
.grade-livros .livro-card .capa-poster .capa-autor {
  display: none;
}
```

`box-sizing` já é `border-box`, então 72×104 inclui o padding de 8 px. Não esconder `.livro-card .autor`. Não aplicar isso a `.ficha-capa`.

Na design-spec, na frase "Linha de livro (mobile)", acrescentar: miolo com padding 8, só o título Lilita One 12 px maiúsculas alinhado à base, autor fora da capa.

### 4. Título da capa na ficha (FR-038)

`.ficha-capa.capa-poster .capa-titulo` só declara `font-size: 1.875rem` e `line-height: 0.95`, e herda Alegreya do `body`. A regra Lilita + `uppercase` está em `.livro-card .capa-poster .capa-titulo` e não alcança a ficha. Substituir o bloco da ficha por:

```css
.ficha-capa.capa-poster .capa-titulo {
  font-family: var(--fonte-titulo);
  font-size: 1.875rem;
  font-weight: 400;
  line-height: 0.95;
  text-transform: uppercase;
}
```

A cor por índice já está certa (dourado = marinho). Na design-spec, no item "Detalhe do livro", uma frase: o título pintado na capa sem foto é Lilita One 30 px maiúsculas, entrelinha 0,95; na capa dourada o texto é marinho.

### 5. Recuo do tablet (FR-039)

`.barra-nav.miolo` em `src/components/Cabecalho.astro` recebe `padding: 12px 20px` de `.barra-nav`, que vem depois de `.miolo` e zera os 40 px. De 1024 px em diante a regra `padding: 20px 96px` continua. Colocar **depois** do bloco `@media (min-width: 1024px)` de `.barra-nav`:

```css
@media (min-width: 768px) and (max-width: 1023px) {
  .barra-nav {
    padding-inline: 40px;
  }
}
```

Não alterar `.faixa-topo`. O `<style>` do `Cabecalho.astro` só mexe em `flex-wrap`; não é preciso editá-lo.

### 6. Largura do cartão da estante (FR-039)

Em 1440 px o miolo útil tem 1248 px. Filtro 260 + vão 24 deixam 964 px. Três colunas `1fr` com vão 31 px dão cartão de 301 px. A home (`.grade-livros.home-quatro`, vão 40) já fecha em 282. Limitar só o cartão da estante, de 1200 px em diante, para não estourar entre 1200 e 1439:

```css
@media (min-width: 1200px) {
  .pagina-estante .grade-livros .livro-card {
    width: 100%;
    max-width: 282px;
    justify-self: start;
  }
}
```

Não mudar `.grade-livros.home-quatro`, o vão 31 px nem a coluna de 260 px. A página da estante já usa `pagina-estante` em `src/pages/catalogo/index.astro`.

### 7. Entrada do painel (FR-040)

`src/pages/admin/login.astro` tem `<title>` e `noindex` e não usa `Publico.astro`. Copiar o conjunto desse layout, sem tirar o `noindex` e sem puxar cabeçalho público. No `<head>`, depois do title:

```html
<meta name="description" content="Acesso da equipe ao painel do Cão Quixote." />
<meta property="og:title" content="Entrar — Painel Cão Quixote" />
<meta property="og:description" content="Acesso da equipe ao painel do Cão Quixote." />
<meta property="og:locale" content="pt_BR" />
<meta property="og:image" content="/brand/og.webp" />
<meta property="og:url" content={Astro.url.href} />
```

Não acrescentar isso em `src/layouts/Admin.astro`.

### Testes

Não afrouxar asserção existente. `tests/unit/capa.test.ts` permanece. Acrescentar casos em `tests/e2e/design-fidelity.spec.ts`:

| Viewport | URL | O que ler | Esperado |
| --- | --- | --- | --- |
| 1440×900 | `/catalogo/CQ-0002` | `.ficha-capa .capa-autor` | `font-size` 19px, `font-weight` 700, cor `rgb(249, 233, 200)` |
| 1440×900 | `/catalogo/CQ-0001` | `.ficha-capa .capa-titulo` | família contém `Lilita One`, `text-transform` `uppercase`, `font-size` 30px |
| 1440×900 | `/` | `.hero-painel img` `getBoundingClientRect` | largura 429–431, altura 547–549; `fetchpriority` `high` |
| 390×844 | `/catalogo` | primeiro `.livro-card .capa-poster` | caixa 72×104 (±1), `padding` 8px, título 12px Lilita `uppercase`, `.capa-autor` não visível, `p.autor` visível |
| 768×1024 | `/` | `.barra-nav` e `.hero-home.miolo` (ou o primeiro `.miolo` de seção) | `padding-left` 40px nos dois |
| 1440×900 | `/catalogo` | `.livro-card` | largura 282 ± 1; `scrollWidth` do documento igual a `clientWidth` |
| qualquer | `/admin/login` | `meta[name=description]`, `meta[property=og:title]`, `meta[name=robots]` | descrição e og:title com os textos da FR-040; `noindex` presente |

O seed e2e não tem livro disponível na capa `#B8460F`. O bloco CSS único com `.capa-idx-1` e `.capa-idx-7` é o que cobre os dois. CQ-0002 é essa capa laranja, reservado, sem foto (`scripts/seed-e2e.sql`).

### O que não fazer nesta correção

- Não reabrir T001–T044 nem desmarcar tarefa concluída.
- Não trocar hex de capa, não editar `src/lib/capa.ts`, não reexportar `cao-lendo.webp`.
- Não mexer no megafone, no menu, no PIX, nos H1, na proporção da ficha, no placeholder do cão, nos botões já medidos como fiéis.
- Não pôr `style` inline (CSP `style-src 'self'`).
- Não alterar `package.json`, CI, seeds, auth, migrations.

## Correção CQ-004 ciclo 2

O ciclo 1 desta tarefa (HEAD `c35b690`) passou nos cinco portões e reprovou no tester e no tester de front-end. Esta seção é a lista fechada. Não reabrir T001–T055. Não desfazer o que aquele ciclo mediu como fiel (cão 430×548, autor laranja a 19 px, geometria da capa 72×104, título da ficha em Lilita, cartão 282 px, recuo da barra, meta do login).

A pilha não muda: Astro 5.18, TypeScript strict, Vitest, Playwright, axe-core 4.14.1, Node v24.22.1. Sem dependência nova. Sem emenda da constituição: o desvio 6 entra na referência do mesmo modo que os desvios 2 e 5, e a FR-031 já manda respeitar desvio escrito.

### 1. Grito do megafone em 768 px (D1 / F1, FR-041) — bloqueante

Medido em `/`, viewport 768×1024: `.megafone-box .marca-texto.grito` com `font-size: 22px`, `font-weight: 400`, `color: rgb(184, 70, 15)`, `background-color: rgb(248, 206, 153)`. Contraste 3,64:1. O axe marca `color-contrast` `serious` porque 22 px peso 400 é texto pequeno (limiar 4,5:1). A regra está em `src/styles/global.css` linhas 1613–1618 (`font-size: 1.375rem`). O salto para `2.5rem` (40 px) só entra em `@media (min-width: 1200px)`, linhas 1640–1642. Em 1440 o axe de `/` não aponta esse nó. Em 390 o mesmo 22 px falha e continua isento (desvio 2).

O axe 4.14.1 (`node_modules/axe-core/axe.js`, `colorContrastEvaluate`) faz `ptSize = Math.ceil(fontSize * 72) / 96` e trata peso regular como texto pequeno quando `ptSize < 18` (`largeTextPt: 18`). 24 px dá 18 pt. `18 < 18` é falso, então é texto grande e o limiar é 3:1. 3,64:1 passa. 23 px dá 17,25 pt e continuaria pequeno.

Inserir **depois** da regra base de `.megafone-box .marca-texto.grito` e **sem** alterar o bloco de 1200 px:

```css
@media (min-width: 768px) and (max-width: 1199px) {
  .megafone-box .marca-texto.grito {
    font-size: 24px;
  }
}
```

Usar `24px`, não `1.5rem` e não `23px`. Não mudar `font-weight: 400` nem as cores. Não mudar o `1.375rem` da regra base (é o tamanho de 390 px). Não mudar o `2.5rem` de ≥1200 px. A mesma classe pinta o megafone de `/doar-livros`; o conserto vale lá também.

### 2. Título da capa da linha a 12 px (D2 / F2, FR-037) — bloqueante, desvio aceito 6

Medido em `/` e `/catalogo`, viewport 390×844. A caixa passou: 72×104, raio 6, padding 8, `overflow: hidden`, título Lilita One 12 px peso 400 em caixa-alta, retângulo dentro da capa, `.capa-autor` oculto, `p.autor` visível. A regra está em `src/styles/global.css` linhas 1477–1483. O que falha é o contraste, `color-contrast` `serious`:

| Fundo | Classe | Texto | Razão |
| --- | --- | --- | --- |
| `#5E7A5A` | `.capa-idx-2` | `#F9E9C8` | 3,97:1 |
| `#D35013` | `.capa-idx-1` | `#F9E9C8` | 3,56:1 |
| `#B8460F` | `.capa-idx-7` | `#F9E9C8` | 4,47:1 |

12 px peso 400 dá 9 pt. 12 px negrito também: o limiar de negrito é 14 pt (`boldTextPt: 14`, `boldValue: 700`). Nenhuma cor da paleta em `design/design-spec.md` atinge 4,5:1 sobre `#D35013` (branco `#FFFFFF` = 4,26:1, creme = 3,56:1, marinho `#0F2A48` = 3,41:1). Sobre `#5E7A5A` o branco chega a 4,76:1; sobre `#B8460F` osso, creme-claro e branco passam. Não se usa esse atalho: o script `design/figma-fonte/opcao-a-mobile-catalogo.txt` linha 61 pinta o título de creme em toda capa (`c:C.cream`), e `#D35013` continuaria `serious`. Subir para 24 px ou 19 px negrito tornaria o texto grande e cortaria o título na área útil de 56×88 px (72 menos 8 de cada lado), regredindo a FR-037. As cores estão em `src/styles/global.css` linhas 899–938 e em `src/lib/capa.ts`. Não editar `src/lib/capa.ts`.

Decisão: não mudar CSS deste título. Registrar o desvio aceito 6 em `design/design-spec.md`, sem editar PNG nem `frontend.json`:

- No fim do parágrafo de texto da capa (seção 1), uma frase: abaixo de 768 px o título de 12 px em creme sobre `#5E7A5A`, `#D35013` e `#B8460F` é o desvio 6.
- Na linha "Linha de livro (mobile)" (seção 2), uma frase apontando o mesmo desvio. A geometria escrita (72×104, raio 6, padding 8, Lilita 12 px) permanece.
- Na lista "Desvios aceitos", item 6, sem renumerar 1–5: título da linha abaixo de 768 px, Lilita One 12 px peso 400, `--creme` sobre `#5E7A5A` (3,97:1), `#D35013` (3,56:1) e `#B8460F` (4,47:1). Motivo: 12 px exige 4,5:1, nenhuma cor da paleta chega lá sobre `#D35013`, e texto grande não cabe na caixa. As outras capas e o título a 30 px (768 px ou mais) não entram.

No parágrafo de contraste medido, completar a ressalva de `#B8460F` sobre pêssego: 3,64:1 vale para texto grande, isto é ≥ 19 px negrito ou ≥ 24 px regular. Isso documenta a FR-041; não é desvio novo.

### 3. Cabeçalho da estante sem recuo (F3, FR-042) — maior

`src/pages/catalogo/index.astro` linha 61: `div.pagina-estante.miolo.estante-cabecalho`. `.miolo` (`src/styles/global.css` linhas 149–165) define `padding-inline` 20 / 40 / 96 px. `.estante-cabecalho { padding: 32px 0 24px }` (linhas 1674–1676) vem depois e zera os lados. Medido nas três larguras: `padding-left` e `padding-right` 0, topo 32 px, base 24 px. O H1 começa em x = 0 e a busca termina na borda da viewport. O irmão `.estante-corpo` (linha 83 do Astro, também `.miolo`) mantém 96 / 40 / 20 px. O frame do catálogo (`opcao-a-mobile-catalogo.txt` linha 88, nome "Cabeçalho estante") usa `p:[48,96,32]`: topo 48, lados 96, base 32. Os lados responsivos vêm do `.miolo`, não de um 96 px fixo.

Trocar só o bloco:

```css
.estante-cabecalho {
  padding-block: 48px 32px;
}
```

Não usar o atalho `padding` (ele zera de novo o `padding-inline` do `.miolo`). Não editar `.estante-corpo` nem `.pagina-estante { padding-bottom: 48px }` (o corpo da estante também tem essa classe; o `padding-block` do cabeçalho, por vir depois, fica com base 32 px só nele). Não editar o Astro.

Esperado, no mesmo elemento: `padding-top` 48 px e `padding-bottom` 32 px nas três larguras; `padding-left` e `padding-right` 20 px abaixo de 768, 40 px de 768 a 1199, 96 px de 1200 em diante. A borda direita de `.busca-pilula` fica aquém da viewport por esse recuo.

### 4. Número da paginação a 17 px (F4, FR-043) — menor

`.paginacao-circulos a, .paginacao-circulos span` (`src/styles/global.css` linhas 1843–1856) não declara `font-size` e herda o corpo (`1.0625rem` = 17 px). A referência pede Nunito 800 a 16 px, círculo 44 px. Acrescentar `font-size: 16px` nesse bloco. Não usar `rem`. Não mudar 44 px, raio, peso 800 nem as cores do `.atual`.

### Fora deste ciclo (F5)

Em `/`, com `font-size` do `html` em 32 px, a caixa do primeiro botão "Reservar" da estante passa de x = 1440 e o `overflow-x: clip` do `html` (linha 36) mais o `overflow-x: hidden` do `body` (linha 47) impedem rolar até o ícone. Nas três larguras, com a letra normal, `scrollWidth` continua igual a `clientWidth`. Não mexer nessas duas propriedades. Tirar o recorte reabriria a rolagem horizontal que a FR-039 e os ciclos anteriores travaram. F5 não reprova este ciclo.

### Testes

Não afrouxar asserção existente. O teste "capa linha mobile catalogo 390" continua exigindo 12 px, caixa 72×104 e o título dentro da capa. Não acrescentar asserção de axe que exija contraste nesse título nem no grito de 390 px. Acrescentar em `tests/e2e/design-fidelity.spec.ts`:

| Viewport | URL | O que ler | Esperado |
| --- | --- | --- | --- |
| 768×1024 | `/` | `.megafone-box .marca-texto.grito` | `font-size` 24px, `font-weight` 400, cor `rgb(184, 70, 15)`, fundo `rgb(248, 206, 153)` |
| 390×844 | `/` | o mesmo | `font-size` 22px |
| 1440×900 | `/` | o mesmo | `font-size` 40px |
| 1440×900 | `/catalogo` | `.estante-cabecalho` | `padding-left` e `padding-right` 96px, `padding-top` 48px, `padding-bottom` 32px |
| 768×1024 | `/catalogo` | `.estante-cabecalho` | `padding-left` 40px, `padding-top` 48px, `padding-bottom` 32px |
| 390×844 | `/catalogo` | `.estante-cabecalho` | `padding-left` 20px, `padding-top` 48px, `padding-bottom` 32px |
| 1440×900 | `/catalogo` | `.paginacao-circulos .atual` | `font-size` 16px, `font-weight` 800, largura e altura 44px |

Rodar `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` e `npm run test:e2e`. Lighthouse de `/`, `/catalogo` e `/contato` permanece ≥ 0,90 nas quatro categorias. O portão do implementador é:

```bash
bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh \
  /home/felipe/Documents/WebDev/dog-shelter-site \
  /home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-004-fidelidade-residual/ciclo2/gates-implementador
```

### O que não fazer

- Não reabrir T001–T055 nem desmarcar tarefa concluída.
- Não mudar os 12 px, o padding 8, o `overflow: hidden` nem a cor creme do título da linha. Não editar `src/lib/capa.ts` nem `tests/unit/capa.test.ts`.
- Não mudar o cão, o autor a 19 px, a ficha, o cartão de 282 px, a barra, o login, o menu, o PIX, os H1.
- Não editar `package.json`, `package-lock.json`, seeds, `migrations/`, `src/lib/auth/**`, `src/middleware.ts`, `src/lib/pix.ts`, PNG, `design/frontend.json`.
- Não pôr `style` inline.

## Correção CQ-004 retomada ciclo 2

O ciclo 1 da retomada (HEAD `6199d13`) reprovou no tester, no Tester de Front-end e no harness. Esta seção é a lista fechada. Não reabrir T001–T060. Não desfazer o que aquele ciclo mediu como fiel (grito 24/22/40 px, recuo da estante 48/32 e laterais do miolo, paginação 16 px, desvio 6, cão 430×548, autor laranja a 19 px, ficha em Lilita, cartão 282 px, meta do login).

A pilha não muda. Sem dependência nova. Sem script novo (FR-032). Sem emenda da constituição.

### 1. Título da capa da linha cortado em 390 px (D1 / F1, FR-037, SC-012) — maior

Medido em `/` e `/catalogo`, viewport 390×844, fonte já carregada. A caixa passou: `.capa-poster` 72×104, `border-radius: 6px`, `padding: 8px`, `overflow: hidden`, título Lilita One 12 px peso 400 caixa-alta creme, `.capa-autor` oculto, `p.autor` visível. A regra está em `src/styles/global.css` linhas 1472–1486. O que falha é o glifo: `.capa-titulo` tem `clientWidth` 56 e `scrollWidth` 69 em "A Moreninha (exemplo)"; a letra "a" de "MORENINHA" termina 5 px à direita da capa e o `overflow: hidden` pinta "MORENINH". "A Cartomante (exemplo)" perde "te". O teste "capa linha mobile catalogo 390" (`tests/e2e/design-fidelity.spec.ts` linhas 401–433) só exige `t.bottom <= c.bottom + 1`, por isso continua verde.

O frame `design/figma-fonte/opcao-a-mobile-catalogo.txt` linha 61 pede o título com `fill: true` (a palavra quebra na largura da capa). A área útil é 56×88 px. Não mudar 12 px, peso 400, `line-height: 0.95`, caixa-alta, creme, 72×104, raio 6, padding 8, `overflow: hidden` nem `justify-content: flex-end`. Não mudar cor para fugir do desvio 6.

No mesmo bloco, só acrescentar em `.grade-livros .livro-card .capa-poster .capa-titulo`:

```css
overflow-wrap: anywhere;
min-width: 0;
max-width: 100%;
```

`overflow-wrap: anywhere` quebra a palavra só quando ela não cabe. Não usar `word-break: break-all`, não baixar de 12 px e não tirar o `overflow: hidden`.

### 2. Botão nativo de arquivo no admin (F2, FR-028) — maior

Medido em `/admin/livros/novo` nas três larguras. `input#capa.campo[type=file]` está no padrão do campo (Nunito, creme-claro, borda marinho 2 px, raio 12). O pseudo `::file-selector-button` está nativo: Arial, fundo `#EFEFEF`, borda `outset` preta, texto "Choose File", e ao lado "No file chosen". Não há regra para esse pseudo em `src/styles/global.css` (o campo está nas linhas 265–276). O mesmo `input` está em:

- `src/pages/admin/livros/novo.astro` linha 98 (`id="capa"`, `accept="image/jpeg,image/png,image/webp"`)
- `src/pages/admin/livros/[id].astro` linha 98 (rótulo "Nova capa")
- `src/pages/admin/caes/novo.astro` linha 59 (`id="foto"`, `accept="image/*"`)
- `src/pages/admin/caes/[id].astro` linha 61 (rótulo "Nova foto")

Estilizar só o pseudo deixaria o texto em inglês, que depende do idioma do navegador. Sem script novo (FR-032), o controle visível é um `<label class="btn btn-marinho arquivo-acao">` com o texto `Escolher arquivo`. O `<input type="file">` continua no formulário, com o mesmo `id`, `name` e `accept`, fora da tela. Não mostrar "Nenhum arquivo escolhido" parado: sem script esse texto mentiria depois da escolha.

Em cada uma das quatro páginas, no lugar da linha do `input`, com o rótulo que já existe (`Capa`, `Nova capa`, `Foto` ou `Nova foto`) intacto:

```html
<div class="arquivo">
  <input class="campo" id="capa" name="capa" type="file" accept="image/jpeg,image/png,image/webp" />
  <label class="btn btn-marinho arquivo-acao" for="capa">Escolher arquivo</label>
</div>
```

No cão, `id` e `for` são `foto`, `name` é `foto`, `accept` continua `image/*`. O `input` é o irmão imediatamente anterior do `label`, para o foco com `+`.

Em `src/styles/global.css`, depois do bloco `.campo` (por volta da linha 279), acrescentar:

```css
.arquivo {
  position: relative;
}

input[type="file"].campo {
  position: absolute;
  width: 1px;
  height: 1px;
  max-width: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
  appearance: none;
}

input[type="file"].campo:focus {
  outline: none;
  box-shadow: none;
}

input[type="file"].campo:focus-visible + label.arquivo-acao {
  outline: 3px solid var(--marinho);
  outline-offset: 2px;
}
```

A especificidade `input[type="file"].campo` (0, 2, 1) ganha de `.campo` e do `input { width: 100% }` com escopo do Astro em `novo.astro`. Não usar `display: none` (o `setInputFiles("#capa")` de `tests/e2e/admin-livros.spec.ts` linha 80 precisa do nó).

`src/pages/admin/livros/novo.astro` linhas 103–113 tem `form label { display: block }`, que estica o segundo rótulo. No mesmo `<style>`, acrescentar:

```css
label.arquivo-acao {
  display: inline-flex;
  width: auto;
  max-width: none;
  margin-top: 0;
}
```

As outras três páginas não têm esse `<style>`. A classe `.btn` já é `inline-flex`, Nunito 800, 16 px, padding 15×26, raio 999. `.btn-marinho` é fundo `var(--marinho)` (`#0F2A48`), texto branco, borda 2 px marinho. Não criar componente novo e não pôr `style` inline.

### Fora deste ciclo

O `gates.sh` do harness falhou com `SQLITE_BUSY` e, em seguida, os 85 testes em `net::ERR_CONNECTION_REFUSED`. No mesmo HEAD `6199d13` o tester rodou os cinco portões e o Playwright passou 85/85. Não é defeito de produto. Não editar Playwright, Wrangler, `package.json` nem o banco por causa disso. Antes dos portões, a porta 4321 tem de estar livre. Se a falha voltar só com conexão recusada, encerrar o `workerd` que sobrou e rodar de novo. Ao terminar, não deixar `dev:local` nem `workerd` na 4321.

O aviso "nenhum commit na branch da feature além da base" compara o HEAD com o `BASE_SHA` gravado no início da tarefa (`run-tarefa.sh`). O ciclo 1 não acrescentou commit depois desse ponto. Os commits deste ciclo (spec e código) são obrigatórios. Não criar commit vazio.

### Testes

Não afrouxar asserção existente. Não afirmar contraste do título de 12 px nem do grito em 390 px. Em `tests/e2e/design-fidelity.spec.ts`:

1. No teste da capa em 390, ou num teste novo, em `/` e em `/catalogo`: manter 72×104, padding 8, overflow hidden, 12 px, Lilita, caixa-alta, `.capa-autor` oculto e `p.autor` visível. Depois de `document.fonts.ready`, escrever no primeiro `.capa-titulo` o texto `A Moreninha (exemplo)` e medir cada glifo com `Range`; repetir com `A Cartomante (exemplo)`. Cada retângulo de letra fica dentro da capa, com folga de 1 px. `scrollWidth` do título não passa de `clientWidth + 1`. `overflow-wrap` computado é `anywhere`. O seed e2e só tem títulos curtos (`Dom Casmurro`, `O Cortiço`, `Quixote` em `scripts/seed-e2e.sql`); por isso o teste escreve essas duas frases. Não editar o seed.

2. Entrar com as constantes `EMAIL_ADMIN` e `SENHA_ADMIN` já desse arquivo (o mesmo jeito de `#email` / `#senha` do teste "admin excluir e h1 painel 1440"). Em 1440 px, abrir `/admin/livros/novo`, `/admin/livros/e2e-l1`, `/admin/caes/novo` e `/admin/caes/c1`. Em cada uma, `label.arquivo-acao` visível com texto `Escolher arquivo`, família contendo `nunito`, peso 800, fundo `rgb(15, 42, 72)`, texto `rgb(255, 255, 255)`, `border-radius` `999px`. O `input[type=file]` continua no DOM com o `id` de antes; a caixa dele, se existir, tem largura e altura de no máximo 2 px. A página não mostra `Choose File` nem `No file chosen`. Em `/admin/livros/novo`, `setInputFiles("#capa", tests/fixtures/capa.png)` não lança. Não enviar o formulário (o teste "crud livro" já grava).

### Portões

```bash
bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh \
  /home/felipe/Documents/WebDev/dog-shelter-site \
  /home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-004-retomada/ciclo2/gates-implementador
```

Lighthouse de `/`, `/catalogo` e `/contato` permanece ≥ 0,90 nas quatro categorias.

### O que não fazer

- Não reabrir T001–T060 nem desmarcar tarefa concluída.
- Não mudar os 12 px, o peso 400, o creme, o padding 8, o raio 6, os 72×104 nem o `overflow: hidden` da capa. Não editar `src/lib/capa.ts` nem `tests/unit/capa.test.ts`.
- Não mudar o grito, a estante, a paginação, o cão, o autor a 19 px, a ficha, o cartão de 282 px, a barra, o login, o menu, o PIX, os H1, o `overflow-x` de `html` nem o de `body`.
- Não editar `package.json`, `package-lock.json`, seeds, `migrations/`, `src/lib/auth/**`, `src/middleware.ts`, `src/lib/pix.ts`, PNG, `design/design-spec.md`, `design/frontend.json`.
- Não pôr `style` inline e não acrescentar script.

## Correção CQ-006 — pílula de arquivo (HEAD `b9805be`)

A retomada da CQ-004 fechou o título da capa e tirou o botão nativo. Gates e 87 testes e2e passaram. O tester e o Tester de Front-end reprovaram duas divergências maiores. Esta seção é a lista fechada. Não reabrir T001–T065. A pilha não muda: Astro 5.18, TypeScript strict, Vitest, Playwright, axe, Node v24.22.1. Nenhum pacote novo.

### 1. Pílula esticada em `/admin/livros/novo` (FR-045) — maior

Medido nas três larguras, com `display: block`: 1008 px contra 448 px do `#titulo` em 1440; 688 contra 448 em 768; 350 contra 350 em 390. Nas outras três rotas a mesma pílula fica `inline-flex` a cerca de 224 px, com `margin-top` 0. Em 390 a igualdade com o `#titulo` é a falha, não o aceite.

Causa, no CSS já gerado em `dist/_astro/novo.CYaDvddN.css` (o hash `bpm2ep3u` é do escopo atual e muda se o componente mudar; não escrever o hash na fonte):

| Seletor na fonte | O que o Astro emite | Especificidade | Efeito |
| --- | --- | --- | --- |
| `form label` | `form[data-astro-cid] label[data-astro-cid]` | 0, 2, 2 | `display: block` e `margin-top: 1rem` ganham |
| `label.arquivo-acao` | `label[data-astro-cid].arquivo-acao` | 0, 2, 1 | `inline-flex`, `width: auto` e `margin-top: 0` perdem, mesmo vindo depois |
| `form label.arquivo-acao` | `form[data-astro-cid] label[data-astro-cid].arquivo-acao` | 0, 3, 2 | passa na frente dos dois |

`.btn` em `src/styles/global.css` (por volta da linha 189) também pede `inline-flex`, com especificidade 0, 1, 0, e perde para o `form label` com escopo. Trocar a ordem das regras não resolve. `!important` e `:global()` ficam de fora.

Em `src/pages/admin/livros/novo.astro`, no `<style>` (linhas 106–122), trocar só o seletor. O bloco `form label` permanece, porque os rótulos de campo continuam em bloco com o respiro de 1 rem.

```css
form label.arquivo-acao {
  display: inline-flex;
  width: auto;
  max-width: none;
  margin-top: 0;
}
```

`width: auto` sozinho, com `display: block`, continua esticando. Os dois declarados juntos é que encolhem. As outras três páginas não têm esse `<style>` (`src/pages/admin/livros/[id].astro`, `src/pages/admin/caes/novo.astro`, `src/pages/admin/caes/[id].astro`). Não copiar o `<style>` para elas.

### 2. Texto visível em caixa-alta (FR-044) — maior

O DOM já tem `Escolher arquivo`. O pintado é `ESCOLHER ARQUIVO` porque `label` em `src/styles/global.css` (linhas 483–491) define `text-transform: uppercase` (especificidade 0, 0, 1). `.btn`, `.btn-marinho` e o bloco `.arquivo` (linhas 281–308) não zeram isso. `toHaveText` lê o texto do DOM e por isso o teste atual passa.

A referência não põe caixa-alta no botão: `design/figma-fonte/opcao-a-mobile-catalogo.txt` linha 54, `btn()`, não passa `upper: true`. A design-spec, seção "Campos de formulário", pede caixa-alta só no rótulo de campo (Nunito 800 13 px). A pílula é botão.

Em `src/styles/global.css`, logo depois de `input[type="file"].campo:focus-visible + label.arquivo-acao`, acrescentar só isto:

```css
label.arquivo-acao {
  text-transform: none;
}
```

Especificidade 0, 1, 1, ganha de `label`. Vale nas quatro páginas. Não declarar `font-size`, `color`, `display` nem `font-weight` nessa regra: `label.arquivo-acao` (0, 1, 1) ganharia de `.btn` (0, 1, 0) e a pílula cairia para os 13 px do rótulo. O tamanho continua 16 px (`1rem` de `.btn`), o peso 800, o fundo `var(--marinho)` e o texto branco de `.btn-marinho`.

Não mudar `label { text-transform: uppercase }`. Os rótulos «Capa», «Nova capa», «Foto» e «Nova foto» permanecem em caixa-alta.

### O que a pílula já satisfaz e não pode regredir

Nas quatro rotas: Nunito, peso 800, 16 px, `border-radius: 999px`, fundo `rgb(15, 42, 72)`, texto `rgb(255, 255, 255)`, borda 2 px sólida da mesma cor, padding 15×26. O `input` fica no DOM a 1×1 px, `appearance: none`, irmão imediatamente anterior do `label`. `id`/`name`/`accept`: `capa` com `image/jpeg,image/png,image/webp` no livro; `foto` com `image/*` no cão. `setInputFiles("#capa", tests/fixtures/capa.png)` não lança e o input fica com 1 arquivo. Sem «Choose File», «No file chosen» ou «Nenhum arquivo escolhido». Foco visível em `#capa` (com `focus({ focusVisible: true })`, porque o CSS usa `:focus-visible`) desenha no rótulo `outline: 3px solid rgb(15, 42, 72)` e `outline-offset: 2px`. O botão cujo nome acessível é Salvar tem classe `btn btn-prim`. Não há script novo (FR-032). Não usar `display: none` no input.

### Testes

Não afrouxar asserção existente. Estender o teste `pilula de arquivo no painel admin` em `tests/e2e/design-fidelity.spec.ts`. Não criar outro teste de login. Entrar uma vez com `EMAIL_ADMIN` e `SENHA_ADMIN` já do arquivo.

Larguras, nesta ordem: 1440×900, 768×1024, 390×844. Rotas, nesta ordem:

| Rota | Rótulo de campo (DOM) | Input |
| --- | --- | --- |
| `/admin/livros/novo` | Capa | `#capa` |
| `/admin/livros/e2e-l1` | Nova capa | `#capa` |
| `/admin/caes/novo` | Foto | `#foto` |
| `/admin/caes/c1` | Nova foto | `#foto` |

Antes de medir, `await page.evaluate(() => document.fonts.ready)`.

Em cada par largura × rota, em `label.arquivo-acao`:

- visível; `textContent` trimado `Escolher arquivo`; `innerText` trimado `Escolher arquivo`; `text-transform` computado `none`
- `display` computado `inline-flex`; `margin-top` computado `0px`
- família contendo `nunito`; `font-weight` `800`; `font-size` `16px`
- `background-color` `rgb(15, 42, 72)`; `color` `rgb(255, 255, 255)`; `border-radius` `999px`
- borda de cima `2px` `solid` `rgb(15, 42, 72)`

O rótulo `label[for="<id>"]:not(.arquivo-acao)` mantém `text-transform` `uppercase` e o `innerText` trimado é o rótulo em caixa-alta (`CAPA`, `NOVA CAPA`, `FOTO`, `NOVA FOTO`).

O `input[type=file]` é um só, com o `id`, o `name` e o `accept` da tabela. Se `boundingBox()` não for nulo, largura e altura ≤ 2. O `innerText` de `body` não contém `Choose File`, `No file chosen` nem `Nenhum arquivo escolhido`.

Só em `/admin/livros/novo`, nas três larguras: a largura da borda da pílula (`boundingBox().width`) é estritamente menor que a de `#titulo`. Não usar `<=`: em 390 px os dois medem 350 px hoje, e essa igualdade tem de falhar.

Depois dos laços, em `/admin/livros/novo` a 1440 px: `setInputFiles("#capa", "tests/fixtures/capa.png")` e o input fica com 1 arquivo. Não enviar o formulário. No mesmo ponto, `focus({ focusVisible: true })` em `#capa` e a pílula fica com `outline-width` `3px`, `outline-style` `solid`, `outline-color` `rgb(15, 42, 72)`, `outline-offset` `2px`. O botão com nome acessível `Salvar` tem classe que casa com `btn-prim`.

### Portões

A porta 4321 livre antes e depois. Não deixar `dev:local` nem `workerd` escutando.

```bash
bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh \
  /home/felipe/Documents/WebDev/dog-shelter-site \
  /home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-006-fidelidade-admin-arquivo/ciclo1/gates-implementador
```

Se o harness falhar com `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321` no meio da suíte, isso já ocorreu duas vezes depois do tester de front-end e não é defeito do site. Liberar a porta 4321 e rodar o mesmo comando de novo. O ciclo só fecha com `GATES: PASS`. Não editar Playwright, Wrangler, `package.json` nem o banco por causa dessa recusa. Lighthouse de `/`, `/catalogo` e `/contato` permanece ≥ 0,90 nas quatro categorias.

### O que não fazer

- Não reabrir T001–T065 nem desmarcar tarefa concluída.
- Não mudar o grito, o recuo da estante, a paginação a 16 px, o desvio aceito 6, os 12 px da capa da linha, o `overflow-wrap: anywhere`, o cão, o autor a 19 px, a ficha, o cartão de 282 px, a barra, o login, o menu, o PIX, os H1 nem o `overflow-x` de `html` ou de `body`.
- Não editar o HTML das quatro páginas além do que já está (o `label.arquivo-acao` e o `input` já existem). Não acrescentar «Nenhum arquivo escolhido». Não pôr `style` inline. Não acrescentar script.
- Não editar `package.json`, `package-lock.json`, seeds, `migrations/`, `src/lib/auth/**`, `src/middleware.ts`, `src/lib/pix.ts`, `.github/workflows`, `wrangler.jsonc`, PNG, `design/design-spec.md`, `design/frontend.json`.
- Não mexer em autenticação, login ou middleware (CQ-005). Não fazer push, PR nem deploy.

### Retomada CQ-006, ciclo 2 — sem defeito de produto

O ciclo 1 da retomada fotografou a base do harness em `5cee165`. Tester, tester de front-end e `gates.sh` aprovaram. O veredito final foi REPROVADO só porque `git rev-list --count 5cee165..HEAD` era 0: T066–T069 já estavam nesse commit (`label.arquivo-acao { text-transform: none }` em `src/styles/global.css`; `form label.arquivo-acao` com `inline-flex`, `width: auto`, `max-width: none` e `margin-top: 0` em `src/pages/admin/livros/novo.astro`). Não há CSS, HTML nem teste novo.

O texto visível medido é `Escolher arquivo` (`text-transform: none` e `innerText` iguais). A pílula mede 183 px nas quatro rotas e nas três larguras (`inline-flex`, `margin-top: 0`). Em `/admin/livros/novo` isso é menor que `#titulo` (448 px em 1440, 448 px em 768, 350 px em 390). Os cerca de 224 px do enunciado eram a ordem de grandeza com o texto em caixa-alta. 183 px é a largura de «Escolher arquivo» com Nunito 800 a 16 px e padding 15×26. Esticar de novo (1008, 688 ou 350 px, ou `display: block`) continua sendo a falha.

Não reabrir T066–T069. Não desmarcar. Não editar `src/` nem `tests/` para fabricar um commit: o registro desta seção é o que tira o intervalo `5cee165..HEAD` do zero.

## Complexity Tracking

> Nenhuma violação da constituição. Tabela vazia de propósito.
