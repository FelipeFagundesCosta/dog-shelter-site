# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | `/admin` repeats the six destinations in `ul.atalhos`, and that list orders Configurações before Equipe while `Admin.astro` does not | Re-read `src/pages/admin/index.astro` and `src/layouts/Admin.astro` links array | verified | high | E001 | 2026-11-21 |
| V002 | `.campo` sets `appearance: none`, `width: 100%`, radius 12 and padding 12×16, and the four admin forms put `class="campo"` on checkboxes | Re-read `src/styles/global.css` rule `.campo` and the checkbox lines in livros/caes novo and `[id]` | verified | high | E002 | 2026-11-21 |
| V003 | `livros/novo.astro` scoped CSS sets `input, select { width: 100% }` and keeps `label.arquivo-acao` at `margin-top: 0` | Re-read the page `<style>` block | verified | high | E003 | 2026-11-21 |
| V004 | CSP `img-src` is `'self'` plus the R2 base, with no `data:`; `.escolha:checked` uses a `data:image/svg+xml` check | Re-read `csp()` in `src/middleware.ts` and `.escolha:checked` | verified | high | E004 | 2026-11-21 |
| V005 | The pill e2e requires `margin-top: 0`, the text "Escolher arquivo", and forbids Choose File / No file chosen / Nenhum arquivo escolhido | Re-read `tests/e2e/design-fidelity.spec.ts` test "pilula de arquivo no painel admin" | verified | high | E005 | 2026-11-21 |
| V006 | Suite seed is 4 books, 4 dogs (c2 unpublished) and 3 transparency items | Re-read all of `scripts/seed-e2e.sql` | verified | high | E006 | 2026-11-21 |
| V007 | The codebase already reads `COUNT(*) as n` via `first<{ n: number }>()` and `?.n ?? 0` | Re-read `src/lib/impacto.ts` SQL_LIVROS_VENDIDOS and the first() call | verified | high | E007 | 2026-11-21 |
| V008 | Clipping the file input depends on the selector `input[type="file"].campo`, so the class `campo` must stay on file inputs | Re-read that rule in `src/styles/global.css` | verified | high | E008 | 2026-11-21 |
| V009 | A global `:has` rule is proven to beat the scoped `form label` in `livros/novo.astro` | Searched `node_modules/astro` for the selector rewrite; found the attribute name, not the rewrite | unverifiable | medium | E009 | 2026-11-21 |
