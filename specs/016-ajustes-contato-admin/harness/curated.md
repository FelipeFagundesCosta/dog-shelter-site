# Curated Set

Cap: 25 entries. Importance: critical | high | medium | low.
When full, evict per lowest-importance-first and log the eviction in observations.md. Findings are ≤ 2 sentences; details live behind the evidence link.

| ID | Importance | Finding | Source candidate | Evidence |
|----|------------|---------|------------------|----------|
| E001 | high | Cabeçalho e rodapé montam Instagram com funções locais iguais; contato tem variante que devolve o valor cru se não começa com @. | C001 | E001 |
| E002 | high | `hrefInstagram` em contato não prefixa usuário puro; um valor `caoquixote` viraria link relativo. | C002 | E002 |
| E003 | critical | Reserva, cartões e megafone ainda dependem de `whatsapp_e164` e `urlReserva` / `wa.me`. | C003 | E003 |
| E004 | critical | `caes` tem UNIQUE em slug e CHECKs de tamanho; `transparencia_itens.categoria` tem CHECK fechado sem transporte/hospedagem. `0003` só adiciona coluna em `caes`. | C004 | E004 |
| E005 | critical | Novo animal acumula «Foto inválida.» e não renderiza `erros`. Edição ignora foto inválida em silêncio. `accept="image/*"`. | C005 | E005 |
| E006 | high | Seed e2e zera Instagram; botões de reserva Instagram sumiriam se o seed não mudar. | C006 | E006 |
| E007 | high | Barras só percorrem cinco categorias; chave nova com valor não aparece. | C007 | E007 |
| E008 | medium | Livro novo tem maxlength no HTML, mas o POST não valida teto; POST direto pode estourar CHECK. Fora de correção nesta tarefa. | C008 | E008 |
