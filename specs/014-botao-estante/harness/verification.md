# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | Adding `btn-laranja` beside `btn-faixa-livros` in the faixa class attribute is safe for the CQ-018 unit test. | Re-read `tests/unit/cabecalho-cores-cq018.test.ts` heart test and `node` indexOf on `class="btn-faixa-livros btn-laranja"` versus the exact quote. | refuted | high | E001 | 2026-12-08 |
| V002 | `.doar-ancora` can move above the mobile donate link. | Re-read the slice from `nav-livros-mobile` to `class="doar-ancora"` in the same test, and confirmed the current file has mobile before the anchor (indexes 3308 < 3469) with the heart inside. | refuted | high | E002 | 2026-12-08 |
| V003 | A shared rule `.btn-laranja, .btn-faixa-livros { color: var(--branco); ... }` still matches `botoes-contraste.test.ts`. | Ran the test's regex against current `global.css` (pass) and against a grouped sample (pass). | verified | high | E003 | 2026-12-08 |
| V004 | `faixa-nav.test.ts` requires `grid-template-columns: 1fr auto 1fr` on `.barra-nav` after `@media (min-width: 1024px)`. | Re-read `tests/unit/faixa-nav.test.ts` lines 11-16. | verified | high | E004 | 2026-12-08 |
| V005 | Compact Doar and the faixa books button already share 36px, 1.1875rem and weight 800, so the estante button must not use a smaller font on scroll. | Re-read `global.css` `.btn-faixa-livros` (1044-1056) and `html.js .site-cabecalho.compacto #botao-doar` (1251-1268). | verified | high | E005 | 2026-12-08 |
| V006 | Catalog book URLs should mark the estante control current without a new matcher. | Re-read `ativo()` in `Cabecalho.astro` lines 17-21 (`startsWith`). | verified | high | E006 | 2026-12-08 |
| V007 | White `#FFFFFF` on `#D35013` is about 4.3:1 and is large text only at ≥ 18.66px bold. | Node sRGB luminance: L=0.1963, ratio 4.263. | verified | high | E007 | 2026-12-08 |
| V008 | The scrolled header can keep `0 ≤ y ≤ 1` only if html/body do not gain overflow-x. | Grep of `global.css`: overflow-x is `clip` on `.principal` and `.rodape-site`, and the file comment forbids it on html/body. | verified | high | E008 | 2026-12-08 |

Refuted claims were corrected in `research.md` §3–§4 and `contracts/cabecalho-estante.md` before those files were committed. The spec's user-visible requirements did not change.
