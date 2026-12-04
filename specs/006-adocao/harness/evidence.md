# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: A coluna de adoção já existe e não está na migração inicial.
- Source: migrations/0003_adocao.sql:1-2; busca em migrations/0001_init.sql
- Locator: ALTER TABLE caes ADD COLUMN disponivel_para_adocao
- Excerpt: "ADD COLUMN disponivel_para_adocao INTEGER NOT NULL DEFAULT 0"
- Supports: plan.md Phase 0 / mission #1

## E002
- Claim: O seletor genérico do fantasma vence a cor pêssego da barra do painel.
- Source: src/styles/global.css:299-310 e :2342-2349
- Locator: a.btn-fantasma:any-link e .admin-topo-marinho .btn-fantasma
- Excerpt: "a.btn-fantasma:any-link { color: var(--marinho) }"
- Supports: contracts/contraste.md / FR-011

## E003
- Claim: A folga de referência é 28 px e os blocos de baixo se encostam.
- Source: src/styles/global.css:2115-2121, :2497-2501, :552-557, :1734-1736
- Locator: .passo-card, .par-caixas, .cartao, .megafone
- Excerpt: "margin-top: 28px no par-caixas; cartao sem margin"
- Supports: contracts/espacamento.md / FR-009

## E004
- Claim: O exemplo longo ainda não tem dois publicados disponíveis.
- Source: scripts/seed-exemplo.sql:61-67
- Locator: UPDATE caes SET disponivel_para_adocao
- Excerpt: "WHERE id IN ('ex-c1', 'ex-c4')"
- Supports: data-model.md / FR-013

## E005
- Claim: O mapa do site não inclui a página de adoção.
- Source: src/pages/sitemap.xml.ts:3-12
- Locator: const estaticas
- Excerpt: "lista estática termina em /privacidade, sem /adocao"
- Supports: contracts/pagina.md / FR-012

## E006
- Claim: O rótulo antigo está só na faixa da home, dentro de src.
- Source: src/pages/index.astro:140
- Locator: p.rotulo animais atendidos
- Excerpt: "rotulo animais atendidos no terceiro cartão"
- Supports: FR-010

## E007
- Claim: Pêssego passa AA sobre marinho e sobre painel; marinho sobre marinho não passa.
- Source: cálculo com a fórmula WCAG a partir dos hex de design/frontend.json
- Locator: tokens pessego, marinho, painel
- Excerpt: "9,88:1; 8,59:1; 1:1"
- Supports: contracts/contraste.md / FR-011

## E008
- Claim: O cartão de cão já cobre foto, nome com link, história e etiqueta.
- Source: src/components/CaoCard.astro:18-42
- Locator: article.cao-card e tag-adocao
- Excerpt: "href /caes/slug e tag quando a marca é 1"
- Supports: contracts/pagina.md / FR-003
