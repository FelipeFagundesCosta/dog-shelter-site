# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | A coluna `disponivel_para_adocao` existe em 0003 e não em 0001 | releitura de migrations/0003_adocao.sql e busca em 0001_init.sql | verified | high | E001 | 2026-11-21 |
| V002 | `a.btn-fantasma:any-link` (especificidade maior) força `color: var(--marinho)` e anula o pêssego posterior da barra | releitura de global.css:299-310 e :2342-2349; a regra posterior não vence porque tem uma classe a menos | verified | high | E002 | 2026-11-21 |
| V003 | Folga passo→caixas é o colapso de 1rem com margin-top 28px; `.cartao` não tem margin; `.megafone` tem padding-top 0 | releitura de global.css:2115-2121, :2497-2501, :552-557, :1734-1741 | verified | high | E003 | 2026-11-21 |
| V004 | O exemplo longo marca só ex-c1 e ex-c4; Thor (ex-c2) está publicado e fora do UPDATE | releitura de scripts/seed-exemplo.sql:61-67 | verified | high | E004 | 2026-11-21 |
| V005 | `estaticas` do sitemap não contém `/adocao` | releitura de src/pages/sitemap.xml.ts:3-12 | verified | high | E005 | 2026-11-21 |
| V006 | Em src/, "animais atendidos" ocorre só em index.astro | busca em src/ | verified | high | E006 | 2026-11-21 |
| V007 | Pêssego/marinho 9,88:1, pêssego/painel 8,59:1, marinho/marinho 1:1 | fórmula de luminância relativa nos hex `#F8CE99`, `#0F2A48`, `#16335C` | verified | high | E007 | 2026-11-21 |
| V008 | CaoCard já mostra placeholder, link `/caes/${slug}`, história e a etiqueta | releitura de src/components/CaoCard.astro | verified | high | E008 | 2026-11-21 |
