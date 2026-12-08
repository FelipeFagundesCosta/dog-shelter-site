# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: The CQ-018 unit test looks for the exact attribute class="btn-faixa-livros" with the closing quote.
- Source: tests/unit/cabecalho-cores-cq018.test.ts:117-121
- Locator: it "o botão Doar, a faixa e o menu mobile continuam com coração"
- Excerpt: "indexOf('class=\"btn-faixa-livros\"') then slice until class=\"marca\""
- Supports: plan research §3 / mission #1

## E002
- Claim: The same test requires nav-livros-mobile to occur before class="doar-ancora", with the heart between them.
- Source: tests/unit/cabecalho-cores-cq018.test.ts:123-127
- Locator: mobile slice in the heart test
- Excerpt: "slice from nav-livros-mobile to class=\"doar-ancora\" must contain nome=\"heart\""
- Supports: plan research §4

## E003
- Claim: A grouped rule whose last selector is .btn-faixa-livros still matches the contrast regex.
- Source: tests/unit/botoes-contraste.test.ts:29-31 and a node check on 2026-12-08
- Locator: "botões laranja da faixa e Doar usam branco inclusive no hover"
- Excerpt: "regex \\.btn-faixa-livros\\s*\\{ matches when that selector sits immediately before the brace"
- Supports: plan research §3

## E004
- Claim: Desktop layout test requires grid-template-columns 1fr auto 1fr on .barra-nav after the 1024px media.
- Source: tests/unit/faixa-nav.test.ts:11-16
- Locator: it "usa grade central e sem margin-left no menu"
- Excerpt: "desktop slice after @media (min-width: 1024px) must match 1fr auto 1fr"
- Supports: FR-003 / contract §2

## E005
- Claim: Faixa books button and compact Doar are both 36px, 1.1875rem, weight 800, orange.
- Source: src/styles/global.css:1044-1056 and src/styles/global.css:1251-1268
- Locator: .btn-faixa-livros and html.js .site-cabecalho.compacto #botao-doar
- Excerpt: "font-size 1.1875rem, height 36px, font-weight 800, background var(--laranja)"
- Supports: FR-004 / FR-008

## E006
- Claim: ativo() marks a route and its subpaths, so /catalogo/CQ-0001 marks the catalog link.
- Source: src/components/Cabecalho.astro:17-21
- Locator: function ativo
- Excerpt: "return path === href || path.startsWith(`${href}/`)"
- Supports: FR-006

## E007
- Claim: White on #D35013 is 4.26:1. Luminance of the orange is 0.196.
- Source: node sRGB calculation run 2026-12-08 in the analyst session
- Locator: WCAG relative luminance of rgb(211, 80, 19)
- Excerpt: "L=0.1963; ratio (1.05)/(0.2463)=4.26"
- Supports: FR-012

## E008
- Claim: html and body do not set overflow-x. Clip is only on main and footer.
- Source: src/styles/global.css:35-40 and :177 and :1375
- Locator: comment "Não usar overflow-x em html/body"
- Excerpt: "overflow-x clip is on .principal and .rodape-site, not on html or body"
- Supports: FR-009
