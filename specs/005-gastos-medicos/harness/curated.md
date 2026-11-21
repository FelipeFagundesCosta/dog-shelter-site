# Curated Set

Cap: 25 entries. Importance: critical | high | medium | low.
When full, evict per `lowest-importance-first` and log the eviction in
observations.md. Findings are ≤ 2 sentences; details live behind the evidence link.

| ID | Importance | Finding | Source candidate | Evidence |
|----|------------|---------|------------------|----------|
| E001 | critical | O CHECK só aceita `castracao` entre os cinco códigos, e o SQLite 3.45.1 recusa `DROP CONSTRAINT`. Trocar a chave exige recriar a tabela. | C001 | E001 |
| E002 | critical | O rótulo visível é só `CATEGORIA_LABEL.castracao` ("Castração" hoje). Barras e seletor leem esse mapa. | C003 | E002 |
| E003 | high | A suíte mostra "Castração (exemplo)" na linha t2. O exemplo longo guarda a narrativa "Castração e vacinas (exemplo)" no custeio da Mel. | C004 | E003 |
| E004 | high | A cruz do Lucide 0.544.0 é um path de traço, compatível com `Icone.astro`, sem `data:`. | C005 | E004 |
| E005 | medium | `dev:local` aplica `seed-exemplo.sql` em `.wrangler/state`. A suíte aplica `seed-e2e.sql` em `.wrangler/e2e-state` depois das migrações. | C006 | E005 |
| E006 | medium | `src/` já não contém "castrações pagas". Esta feature não devolve o indicador. | C007 | E006 |
