# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: The admin home repeats the six sidebar destinations in ul.atalhos.
- Source: src/pages/admin/index.astro:7-14
- Locator: ul.atalhos inside Admin title Início
- Excerpt: "ul class atalhos links to livros caes transparencia configuracoes equipe historico"
- Supports: spec.md FR-001 / mission #1

## E002
- Claim: .campo forces a full-width rounded bar and checkboxes use that class.
- Source: src/styles/global.css:347-361
- Locator: rule .campo, input.campo
- Excerpt: "appearance none; width 100%; border-radius 12px; padding 12px 16px"
- Supports: research.md §3 / spec.md FR-003

## E003
- Claim: New book page also sets every input to width 100% in scoped CSS.
- Source: src/pages/admin/livros/novo.astro:106-121
- Locator: style form label and input, select
- Excerpt: "input, select { width: 100%; } label.arquivo-acao margin-top 0"
- Supports: research.md §3 / contracts/formularios.md

## E004
- Claim: CSP img-src omits data:, and .escolha paints its check with a data SVG.
- Source: src/middleware.ts:14-15 and src/styles/global.css:436-438
- Locator: function csp and .escolha:checked
- Excerpt: "img-src 'self' plus R2; background-image url data:image/svg+xml"
- Supports: research.md §3 / plan.md Constraints

## E005
- Claim: The approved file pill must keep margin-top 0 and must not show the three empty-state phrases.
- Source: tests/e2e/design-fidelity.spec.ts:748-791
- Locator: test pilula de arquivo no painel admin
- Excerpt: "margin-top 0px; body must not contain Choose File, No file chosen, Nenhum arquivo escolhido"
- Supports: research.md §5 / spec.md FR-004

## E006
- Claim: The e2e seed has 4 books, 4 dogs and 3 transparency rows; dog c2 is unpublished.
- Source: scripts/seed-e2e.sql:19-53
- Locator: INSERT livros e2e-l1..l4, caes c1..c4, transparencia t1..t3
- Excerpt: "four livros, four caes, three transparencia_itens; c2 publicado 0"
- Supports: spec.md SC-001 / data-model.md

## E007
- Claim: Existing counts use COUNT(*) as n and first of n.
- Source: src/lib/impacto.ts:9 and src/lib/impacto.ts:48-53
- Locator: SQL_LIVROS_VENDIDOS and carregarImpacto
- Excerpt: "SELECT COUNT(*) as n FROM livros; vendidos?.n ?? 0"
- Supports: data-model.md

## E008
- Claim: The file input stays clipped only while it keeps the class campo.
- Source: src/styles/global.css:367-379
- Locator: input[type=file].campo
- Excerpt: "width 1px; height 1px; clip rect 0 0 0 0"
- Supports: contracts/formularios.md

## E009
- Claim: Astro scoped-selector specificity was not confirmed from the compiler.
- Source: node_modules/astro search for data-astro-cid rewrite
- Locator: no compiler rule found under dist
- Excerpt: "attribute name exists in the dev toolbar; selector rewrite was not found"
- Supports: research.md §4
