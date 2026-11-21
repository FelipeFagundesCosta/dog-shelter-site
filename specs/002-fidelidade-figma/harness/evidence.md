# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: O arquivo de Nunito peso 800 existe e declara font-display swap.
- Source: node_modules/@fontsource/nunito/800.css:1-8
- Locator: @font-face Nunito weight 800
- Excerpt: "font-family: 'Nunito'; font-display: swap; font-weight: 800"
- Supports: plan.md Technical Context / mission #1

## E002
- Claim: O itálico 400 da Alegreya já está instalado.
- Source: node_modules/@fontsource/alegreya/400-italic.css
- Locator: arquivo presente no pacote
- Excerpt: "caminho conferido no disco em 2026-11-20"
- Supports: plan.md Technical Context

## E003
- Claim: Filtros e ordem atuais do catálogo são os que o plano preserva.
- Source: src/lib/catalogo.ts:4-98
- Locator: parseFiltros e montarQuery
- Excerpt: "disponibilidade padrão disponivel; ORDER BY numero DESC LIMIT 24"
- Supports: contracts/catalogo.md / data-model.md

## E004
- Claim: Script e estilo inline são barrados pela CSP.
- Source: src/middleware.ts:10-23
- Locator: function csp
- Excerpt: "script-src 'self'; style-src 'self'"
- Supports: plan.md Architecture menu / research.md

## E005
- Claim: Os números de conferência da home de exemplo saem do seed, não do cartaz.
- Source: scripts/seed-exemplo.sql:36-75
- Locator: INSERT livros status vendido, caes publicado, transparencia castracao
- Excerpt: "um vendido a 2100; três cães publicados; castração em set e nov"
- Supports: data-model.md / quickstart.md

## E006
- Claim: Há dois h1 no painel autenticado hoje.
- Source: src/layouts/Admin.astro:31 e src/pages/admin/index.astro:6
- Locator: h1.admin-marca e h1 Painel
- Excerpt: "layout renderiza h1 Painel Cão Quixote além do h1 da página"
- Supports: plan.md Admin / FR-027

## E007
- Claim: Os botões da Equipe que a tarefa cita estão sem classe de botão.
- Source: src/pages/admin/equipe/index.astro:119-127
- Locator: button Desativar, Reativar, Senha temporária
- Excerpt: "button type=submit sem class nos três; Criar usa class cta"
- Supports: spec FR-028 / tasks T029

## E008
- Claim: O cão não tem valor monetário gravado.
- Source: specs/001-site-v1/data-model.md:93-105
- Locator: tabela caes, campo custeado
- Excerpt: "custeado texto 1–2000, o que a renda pagou"
- Supports: spec clarificação do card do cão

## E009
- Claim: A ilustração do cão é VP8 314×400.
- Source: public/brand/cao-lendo.webp cabeçalho VP8
- Locator: chunk VP8, largura e altura mascaradas
- Excerpt: "VP8 314 por 400 pixels no arquivo publicado"
- Supports: plan.md Correção CQ-004 seção 2 / FR-007

## E010
- Claim: O desktop largo desenha o cão no tamanho intrínseco.
- Source: src/styles/global.css bloco min-width 1200px de .hero-painel img
- Locator: width auto e height auto
- Excerpt: "width auto e height auto dentro do media de 1200"
- Supports: plan.md Correção CQ-004 seção 2

## E011
- Claim: Creme e branco não atingem 4,5:1 sobre a capa laranja.
- Source: design/design-spec.md tabela de tokens
- Locator: --creme #F9E9C8 e --laranja #D35013
- Excerpt: "creme 3,56:1 e branco 4,26:1 sobre #D35013"
- Supports: spec FR-036 / research autor laranja

## E012
- Claim: O axe instalado só promove 19px negrito a texto grande.
- Source: node_modules/axe-core/axe.js colorContrastEvaluate
- Locator: boldTextPt 14 e boldValue 700
- Excerpt: "pt = ceil(px * 72) / 96; 19px negrito dá 14,25"
- Supports: plan.md Correção CQ-004 seção 1

## E013
- Claim: A entrada do painel não tem descrição nem Open Graph.
- Source: src/pages/admin/login.astro head
- Locator: title e meta robots noindex
- Excerpt: "title Entrar e robots noindex, sem description"
- Supports: spec FR-040

## E014
- Claim: CQ-0002 é a capa laranja sem foto no seed e2e.
- Source: src/lib/capa.ts e scripts/seed-e2e.sql
- Locator: índice 1 e INSERT capa_chave NULL status reservado
- Excerpt: "CQ-0002 índice 1 #D35013, capa_chave NULL"
- Supports: plan.md tabela de testes

## E015
- Claim: A linha mobile não reduz o miolo da capa.
- Source: src/styles/global.css media max-width 767px
- Locator: width 72px height 104px sem padding 8
- Excerpt: "caixa 72 por 104 sem esconder o autor"
- Supports: spec FR-037

## E016
- Claim: O título da ficha não declara a letra de cartaz.
- Source: src/styles/global.css .ficha-capa.capa-poster .capa-titulo
- Locator: font-size 1.875rem e line-height 0.95
- Excerpt: "só tamanho e entrelinha, sem família nem uppercase"
- Supports: spec FR-038

## E017
- Claim: O escopo do Astro faz form label ganhar de label.arquivo-acao.
- Source: dist/_astro/novo.CYaDvddN.css
- Locator: dois seletores com data-astro-cid-bpm2ep3u
- Excerpt: "form label display block; label.arquivo-acao inline-flex perde"
- Supports: plan.md Correção CQ-006 / mission #3

## E018
- Claim: label em global.css põe uppercase e o botão do Figma não.
- Source: src/styles/global.css:483-491 e design/figma-fonte/opcao-a-mobile-catalogo.txt:54
- Locator: regra label e função btn()
- Excerpt: "text-transform uppercase no label; btn() sem upper"
- Supports: plan.md Correção CQ-006 / FR-044
