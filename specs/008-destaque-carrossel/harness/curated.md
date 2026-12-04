# Curated Set

Cap: 25 entries. Importance: critical | high | medium | low.
When full, evict per `lowest-importance-first` and log the eviction in
observations.md. Findings are ≤ 2 sentences; details live behind the evidence link.

| ID | Importance | Finding | Source candidate | Evidence |
|----|------------|---------|------------------|----------|
| E001 | critical | `caes` não tem sexo, porte, castração nem vacina. A única coluna de adoção é `disponivel_para_adocao`, adicionada em 0003. | C001 | E001 |
| E002 | critical | O `package.json` não depende de Swiper, Embla nem Keen. O carrossel novo não precisa de pacote. | C002 | E002 |
| E003 | critical | A home hoje limita cães a 3 e a estante a 4, e a seção de adoção da home usa outra consulta com `LIMIT 3`. | C003 | E003 |
| E004 | critical | A CSP é `style-src 'self'` e `script-src 'self'`, e `img-src` não inclui `data:`. | C004 | E004 |
| E005 | high | Playwright 1.65 já expõe `page.clock`. `fastForward` dispara cada timer no máximo uma vez e falsifica `setInterval`. | C005 | E005 |
| E006 | high | O cartão de livro em linha no mobile está preso a `.grade-livros .livro-card`. Tirar a classe sem estender o seletor quebra 390 px. | C006 | E006 |
| E007 | high | No exemplo, a marca liga ex-c1, ex-c2 e ex-c4. No e2e, liga c1, c2 e c3. Luna do exemplo e Thor do e2e ficam de fora desse UPDATE. | C007 | E007 |
| E008 | high | Laranja sobre creme é 3,56:1 e laranja sobre painel é 2,96:1. Laranja-tinta sobre creme é 5,53:1. Dourado sobre painel é 5,96:1. | C008 | E008 |
