# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: O cabeçalho público só entra pelo layout público.
- Source: src/layouts/Publico.astro:3
- Locator: import Cabecalho
- Excerpt: "import Cabecalho from \"../components/Cabecalho.astro\";"
- Supports: plan.md Structure Decision / mission 1

## E002
- Claim: overflow-x de recorte não está em html nem body; o respiro de scroll desktop é 15rem.
- Source: src/styles/global.css:35-39, src/styles/global.css:175-177, src/styles/global.css:746-748, src/styles/global.css:1016-1020
- Locator: comentário «Não usar overflow-x em html/body»
- Excerpt: "Não usar overflow-x em html/body: isso cria um scroll container"
- Supports: research.md §2 e §12 / FR-017 FR-018

## E003
- Claim: O fallback sem JS abre o menu no celular pelo id menu-principal.
- Source: public/menu-sem-js.css:1-5, src/scripts/menu.ts:12-13, src/layouts/Publico.astro:33-35
- Locator: #menu-principal display flex important
- Excerpt: "#menu-principal { display: flex !important; }"
- Supports: research.md §5 / FR-015

## E004
- Claim: O banco dos testes e2e não tem Instagram.
- Source: scripts/seed-e2e.sql:2-5
- Locator: UPDATE site_settings instagram_url
- Excerpt: "instagram_url = NULL,"
- Supports: research.md §6

## E005
- Claim: O teste do vão entre marca e A estante deixa de valer com a grade centrada.
- Source: tests/e2e/cabecalho.spec.ts:10-14
- Locator: test vão entre marca e A estante
- Excerpt: "expect(vao).toBeGreaterThanOrEqual(48)"
- Supports: research.md §11 / contracts/cabecalho.md §7

## E006
- Claim: O teste de cabeçalho grudado mede y do .site-cabecalho e exige o Pix dentro do menu.
- Source: tests/e2e/cq016-publico.spec.ts:25-43
- Locator: cabeçalho grudado e Pix no menu
- Excerpt: "expect(box!.y).toBeLessThanOrEqual(1)"
- Supports: research.md §11 / FR-009

## E007
- Claim: A fidelidade da home ainda exige o padding antigo do botão de doar livros.
- Source: tests/e2e/design-fidelity.spec.ts:222-229
- Locator: test home fidelidade 1440
- Excerpt: "await expect(cta).toHaveCSS(\"padding\", \"15px 26px\")"
- Supports: research.md §4 e §11

## E008
- Claim: O unitário da faixa exige o recuo de 44 px do menu.
- Source: tests/unit/faixa-nav.test.ts:16-18
- Locator: describe faixa e navegação em 1024px
- Excerpt: "#menu-principal\\s*\\{[^}]*margin-left:\\s*44px"
- Supports: contracts/cabecalho.md §7

## E009
- Claim: O layout do admin não importa o cabeçalho do site.
- Source: src/layouts/Admin.astro:1-17
- Locator: links do admin começam em /admin/livros
- Excerpt: "import \"../styles/global.css\";"
- Supports: plan.md Structure Decision / FR-020

## E010
- Claim: O ícone book do componente não é o SVG de livro aberto do mockup.
- Source: src/components/Icone.astro:8
- Locator: chave book em ICONS
- Excerpt: "book: '<path d=\"M2 3h6a4 4 0 0 1 4 4v14"
- Supports: research.md §8
