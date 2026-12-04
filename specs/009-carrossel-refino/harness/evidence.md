# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: A faixa ainda fatia o cartão e o grito mobile está em 22 px.
- Source: src/styles/global.css:2679-2714 e :1861-1866
- Locator: .carrossel-faixa .carrossel-item e .megafone-box .marca-texto.grito
- Excerpt: "flex: 0 0 30%" e "font-size: 1.375rem; font-weight: 400"
- Supports: research.md §1 e §6 / mission #1

## E002
- Claim: A barra de Anterior, Próximo e Pausar ainda está no componente.
- Source: src/components/Carrossel.astro:22-32
- Locator: .carrossel-barra
- Excerpt: "Anterior" "Próximo" "Pausar movimentação"
- Supports: spec.md FR-003 / mission #1

## E003
- Claim: Zero adotáveis não desenha o cartaz.
- Source: src/pages/index.astro:49 e :253
- Locator: destaques.filter e destaques.length > 0
- Excerpt: "filter((c) => c.disponivel_para_adocao === 1)"
- Supports: spec.md FR-008 / research.md §5

## E004
- Claim: A CSP não libera estilo inline.
- Source: src/middleware.ts:16
- Locator: function csp
- Excerpt: "style-src 'self'"
- Supports: plan.md Constraints

## E005
- Claim: O seed de e2e não chega a 8 livros disponíveis.
- Source: scripts/seed-e2e.sql:19-66
- Locator: INSERT livros e caes
- Excerpt: "quatro disponivel; Cortiço reservado; quatro caes publicados"
- Supports: contracts/visual.md / quickstart.md

## E006
- Claim: fastForward dispara cada timer devido no máximo uma vez.
- Source: node_modules/playwright-core/types/types.d.ts:20802
- Locator: interface Clock.fastForward
- Excerpt: "Only fires due timers at most once."
- Supports: contracts/carrossel.md Relógio no teste

## E007
- Claim: Não há biblioteca de carrossel instalada.
- Source: package.json dependencies
- Locator: dependencies
- Excerpt: "astro, fontsource, uqr; sem swiper"
- Supports: plan.md Primary Dependencies

## E008
- Claim: Um único intervalo de 5000 ms serve o cartaz e as fileiras.
- Source: src/lib/carrossel.ts:1 e src/scripts/carrossel.ts:132
- Locator: INTERVALO_MS
- Excerpt: "export const INTERVALO_MS = 5000"
- Supports: research.md §4
