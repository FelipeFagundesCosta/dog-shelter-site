# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | `a:visited` sets `--boina` and outranks `.btn-prim` / `.btn-marinho` | re-read global.css rules; specificity 0,1,1 vs 0,1,0 | verified | high | E001 | 2026-11-21 |
| V002 | White/#D35013 is 4.26:1, boina/#D35013 is 2.05:1, boina/#0F2A48 is 1.66:1, white/#0F2A48 is 14.53:1 | recomputed from the hex in `:root`, not from the plan's prose | verified | high | E002 | 2026-11-21 |
| V003 | Home boxes sit in `.par-caixas`; `/doar-livros` does not; accept margin is `1.5rem 0` | re-read the two pages and the two CSS rules | verified | high | E003 | 2026-11-21 |
| V004 | Fourth indicator is `COUNT(*)` of `transparencia_itens.categoria = 'castracao'` | re-read impacto.ts and the fourth card in index.astro | verified | high | E004 | 2026-11-21 |
| V005 | `CREATE TABLE caes` has no adoption column; newest migration file is `0002_acesso.sql` | re-read 0001_init.sql caes block; glob of migrations/ | verified | high | E005 | 2026-11-21 |
| V006 | SQLite's ALTER TABLE page describes adding a column with CHECK, tested against existing rows | fetched https://www.sqlite.org/lang_altertable.html and searched the phrase | verified | high | E006 | 2026-11-21 |
| V007 | Nav CTA uses `margin-left: auto` only at min-width 1024; hero track is `minmax(0, 520px)`; book rule sits in a non-flex div | re-read those three loci; a shrinkable first track and visible panel overflow are in the file | verified | high | E007 | 2026-11-21 |
| V008 | Exemplo seed has 3 published dogs and 1 draft; e2e seed has instagram NULL and one dog; transparency e2e requires the exact text Castração; contato e2e expects 4 empty fields | re-read the INSERT lines and the two tests | verified | high | E008 | 2026-11-21 |

Attempted refutation that did not land: "white on the approved orange already fails the button rule, so the resting primary color must change." The 4.26:1 ratio is real, and it still clears the large-text floor of 3:1 at 19 px bold, which spec 001 SC-011 and the design-spec already accept. The failing pair is boina on the button, not white.

No claim in plan.md was refuted. The local `migrations apply` of the CHECK clause is still the implementer's run; the SQL shape itself matches the SQLite document.
