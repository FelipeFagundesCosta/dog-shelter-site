# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | A faixa usa flex 30/46/85 e o grito base é 1.375rem peso 400 | releitura de global.css nas regras citadas | verified | high | E001 | 2026-11-22 |
| V002 | Carrossel.astro ainda emite os três botões | releitura de Carrossel.astro:22-32 | verified | high | E002 | 2026-11-22 |
| V003 | O cartaz filtra só disponivel_para_adocao === 1 e omite o bloco se a lista é vazia | releitura de index.astro:49 e do bloco destaques.length > 0 | verified | high | E003 | 2026-11-22 |
| V004 | style-src é 'self' e a lista da CSP não contém unsafe-inline | releitura de middleware.ts csp() | verified | high | E004 | 2026-11-22 |
| V005 | O e2e mostra 8 livros e portanto 3 pontos em 1440 px | contagem no seed-e2e.sql: l2 está reservado; disponíveis são l1, l3, l4 e l5 | refuted | high | E005 | 2026-11-22 |
| V006 | fastForward(5000) não dispara intervalo de 6000, e cada timer dispara no máximo uma vez | releitura do JSDoc de Clock.fastForward | verified | high | E006 | 2026-11-22 |
| V007 | package.json não depende de Swiper, Embla ou Keen | releitura de dependencies | verified | high | E007 | 2026-11-22 |
| V008 | O script atual usa um INTERVALO_MS de 5000 nas três regiões | releitura de src/lib/carrossel.ts:1 e do setInterval em src/scripts/carrossel.ts | verified | high | E008 | 2026-11-22 |
| V009 | element.style é bloqueado por essa CSP em todo navegador | não houve experimento no navegador neste ciclo | unverifiable | medium | E004 | 2026-11-22 |

V005 corrigido nos artefatos no mesmo ciclo: `contracts/visual.md` e `quickstart.md` passam a esperar 2 páginas no seed de e2e (4 livros disponíveis, 3 por página em 1440 px). `research.md` distingue o seed de e2e (4) do `LIMIT 8` do seed de exemplo.

V009 não muda o desenho. O plano evita `element.style` porque o enunciado proíbe estilo inline e a CSP não inclui `unsafe-inline`. Não se depende de um teste de CSSOM.
