# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | `caes` não tem sexo, porte, castração nem vacina; a coluna nova de adoção é só `disponivel_para_adocao` | grep em `migrations/` por esses nomes e releitura de `0001_init.sql` e `0003_adocao.sql` | verified | high | E001 | 2026-11-22 |
| V002 | Não há Swiper, Embla, Keen nem Glide no `package.json` | grep `swiper\|embla\|keen-slider\|glide` em `package.json` (zero ocorrências) e leitura do bloco de dependências | verified | high | E002 | 2026-11-22 |
| V003 | `SQL_CAES_HOME` e `SQL_CAES_ADOCAO_HOME` usam `LIMIT 3`; `SQL_ESTANTE_HOME` usa `LIMIT 4` | releitura de `src/lib/impacto.ts` nas três constantes | verified | high | E003 | 2026-11-22 |
| V004 | CSP com `style-src 'self'`, `script-src 'self'` e `img-src` sem `data:` | releitura da função `csp` em `src/middleware.ts` | verified | high | E004 | 2026-11-22 |
| V005 | `page.clock.fastForward` existe, falsifica `setInterval` e dispara cada timer no máximo uma vez | releitura de `interface Clock` em `node_modules/playwright-core/types/types.d.ts` | verified | high | E005 | 2026-11-22 |
| V006 | Abaixo de 768 px o cartão de livro em linha está no seletor `.grade-livros .livro-card` | releitura do media query em `src/styles/global.css` | verified | high | E006 | 2026-11-22 |
| V007 | A marca de exemplo liga `ex-c1`, `ex-c2`, `ex-c4`; a de e2e liga `c1`, `c2`, `c3` | grep dos `UPDATE` em `scripts/seed-exemplo.sql` e `scripts/seed-e2e.sql`, conferido com os `INSERT` lidos no mesmo ciclo | verified | high | E007 | 2026-11-22 |
| V008 | Laranja sobre creme fica abaixo de 4,5:1 e laranja sobre o painel fica abaixo de 3:1 | hex de `:root` em `src/styles/global.css` e razão de contraste WCAG calculada nesses pares | verified | high | E008 | 2026-11-22 |
