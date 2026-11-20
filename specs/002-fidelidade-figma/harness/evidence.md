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
