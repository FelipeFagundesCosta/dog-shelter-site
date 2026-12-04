# Curated Set

Cap: 25 entries. Importance: critical | high | medium | low.
When full, evict per `lowest-importance-first` and log the eviction in
observations.md. Findings are ≤ 2 sentences; details live behind the evidence link.

| ID | Importance | Finding | Source candidate | Evidence |
|----|------------|---------|------------------|----------|
| C001 | critical | The empty bar is `.campo` on the checkbox (appearance none, width 100%, radius 12). File inputs already escape via `input[type=file].campo`. | C001 | E002 |
| C002 | critical | `livros/novo.astro` also sets every `input` to width 100% and forces `form label` to `display: block`. Removing `campo` alone does not fix that page. | C002 | E003 |
| C003 | critical | Do not copy `.escolha`: its check is a `data:` SVG, and CSP `img-src` does not allow `data:`. Use `accent-color` on a native checkbox. | C003 | E004 |
| C004 | critical | The pill test fails if `label.arquivo-acao` gains margin-top or if the page contains the three forbidden file phrases. The name span must start empty. | C004 | E005 |
| C005 | high | Suite numbers are 4, 4 and 3, including unpublished dog c2. Example seed is 16, 4 and 12. The page must count the live database. | C005 | E006 |
| C006 | high | `COUNT(*) as n` plus `?.n ?? 0` is the existing pattern in `impacto.ts`. | C006 | E007 |
| C007 | medium | Whether a global `:has` beats Astro scoped CSS was not proven. The contract puts the flex override in the same `<style>` as `form label`. | C007 | E009 |
| C008 | high | `ul.atalhos` is the duplicate menu and lists Configurações before Equipe. The sidebar order in `Admin.astro` is the one to keep. | C008 | E001 |
