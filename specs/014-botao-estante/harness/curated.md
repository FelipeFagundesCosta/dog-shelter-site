# Curated Set

Cap: 25 entries. Importance: critical | high | medium | low.
When full, evict per `lowest-importance-first` and log the eviction in
observations.md. Findings are ≤ 2 sentences; details live behind the evidence link.

| ID | Importance | Finding | Source candidate | Evidence |
|----|------------|---------|------------------|----------|
| C001 | critical | The faixa anchor must stay exactly `class="btn-faixa-livros"`. Adding `btn-laranja` in that attribute makes the CQ-018 unit test's indexOf return -1. Share styles by listing `.btn-faixa-livros` last in the CSS rule. | C001 | E001 |
| C002 | critical | `class="doar-ancora"` must stay after `nav-livros-mobile` in Cabecalho.astro, with the mobile heart between them. The estante control is visually first via `order`, not by moving that wrapper up. | C002 | E002 |
| C003 | high | Grouped selectors still satisfy `botoes-contraste.test.ts` when `.btn-faixa-livros` is immediately before `{` and the body sets `color: var(--branco)`. | C003 | E003 |
| C004 | high | Keep `.barra-nav { grid-template-columns: 1fr auto 1fr }` inside the 1024px media as the real layout. The four text links occupy only the middle column. | C004 | E004 |
| C005 | high | Do not shrink the estante label on the compact bar: Doar is already 19px / 800 / 36px, same as the faixa button. | C005 | E005 |
| C006 | medium | `ativo("/catalogo")` already covers book pages such as `/catalogo/CQ-0001`. | C006 | E006 |
| C007 | medium | Measured contrast is 4.26:1. Keep the color; 19px at weight 800 is large text. | C007 | E007 |
| C008 | medium | Do not set overflow-x on html or body. The scrolled header e2e still expects 0 ≤ y ≤ 1. | C008 | E008 |
