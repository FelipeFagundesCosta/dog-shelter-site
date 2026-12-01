# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | A home tem três `Carrossel`, e o subtítulo Todos os cães ajudados envolve `.carrossel-caes` | releitura de src/pages/index.astro por volta das seções estante, cartaz e fileira | verified | high | E001 | 2026-12-01 |
| V002 | `porPagina(1024)` é 2 e 3 só começa em 1200 | releitura de `porPagina` em src/lib/carrossel.ts | verified | high | E002 | 2026-12-01 |
| V003 | `csp()` envia `style-src 'self'` e a string não contém unsafe-inline | releitura de src/middleware.ts função csp | verified | high | E003 | 2026-12-01 |
| V004 | Propriedade direta em `.style` não é bloqueada; `.style.cssText` e `setAttribute("style")` são | página MDN style-src, seção Violation cases, confrontada com a CSP local | verified | high | E004 | 2026-12-01 |
| V005 | `SQL_ESTANTE_HOME` filtra `status = 'disponivel'` e `LIMIT 8` | releitura de src/lib/impacto.ts | verified | high | E005 | 2026-12-01 |
| V006 | package.json não depende de swiper, embla ou keen | busca no package.json | verified | high | E006 | 2026-12-01 |
| V007 | seed-e2e.sql tem 4 livros disponivel (Cortiço reservado fora) e adoção só em c1 e c3; seed-e2e.mjs não acrescenta outro arquivo | releitura de scripts/seed-e2e.sql e scripts/seed-e2e.mjs | verified | high | E007 | 2026-12-01 |
| V008 | `disponivel_para_adocao` default 0, então Thor e Luna ficam fora do cartaz | releitura de migrations/0003_adocao.sql | verified | high | E009 | 2026-12-01 |
| V009 | A CQ-012 não provou que `element.style.prop =` é bloqueado | releitura da nota em specs/009-carrossel-refino/harness/verification.md | verified | high | E010 | 2026-12-01 |

Nenhuma afirmação do plano foi refutada. A tentativa contra V004 (tratar `setProperty` como `cssText`) falha: a MDN separa os dois, e `setProperty` é o caminho da atribuição direta, que é o único jeito de escrever variável customizada sem `cssText`.

Tentativa contra V007 (um setup de e2e inserir mais livros) falha: `tests/e2e/global-setup.ts` chama `scripts/seed-e2e.mjs`, que só executa `scripts/seed-e2e.sql`.
