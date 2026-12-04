# Curated Set

Cap: 25 entries. Importance: critical | high | medium | low.
When full, evict per `lowest-importance-first` and log the eviction in
observations.md. Findings are ≤ 2 sentences; details live behind the evidence link.

| ID | Importance | Finding | Source candidate | Evidence |
|----|------------|---------|------------------|----------|
| E001 | critical | "Todos os cães ajudados" na home já é carrossel (`.carrossel-caes`), junto do cartaz e da estante. `/caes` não entra. | C001 | E001 |
| E002 | critical | A vaga dos cães em 1024 px é 2; 3 só a partir de 1200. A estante é que passa a 3 em 1024. | C002 | E002 |
| E003 | critical | A CSP publica `style-src 'self'` sem `unsafe-inline`. | C003 | E003 |
| E004 | critical | `element.style.setProperty` segue o caminho que a MDN não bloqueia. `cssText` e `setAttribute("style")` são bloqueados. | C004 | E004 |
| E005 | high | A home continua limitada a 8 livros disponíveis. O seed de e2e tem 4, o bastante para girar com 3 vagas. | C005 | E005 |
| E006 | high | Não há biblioteca de carrossel no package.json. O motor fica em CSS e no script atual. | C006 | E006 |
| E007 | high | A frase da CQ-012 de que todo `element.style` é bloqueado não foi medida. A MDN a contradiz para atribuição direta. | C007 | E010 |
