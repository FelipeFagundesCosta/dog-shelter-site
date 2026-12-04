# Curated Set

Cap: 25 entries. Importance: critical | high | medium | low.
When full, evict per `lowest-importance-then-oldest` and log the eviction in
observations.md. Findings are ≤ 2 sentences; details live behind the evidence link.

| ID | Importance | Finding | Source candidate | Evidence |
|----|------------|---------|------------------|----------|
| E001 | critical | Nunito 800 já está no pacote, com font-display swap. Não instalar fonte nova. | C001 | E001 |
| E002 | high | Alegreya itálico 400 já está no pacote, no caminho que o plano importa. | C002 | E002 |
| E003 | critical | O catálogo filtra por q, genero, conservacao, preco_min, preco_max, disponibilidade e pagina; o padrão é disponivel e a ordem é numero DESC com LIMIT 24. | C003 | E003 |
| E004 | critical | A CSP é script-src 'self' e style-src 'self', sem unsafe-inline. O menu tem de ser módulo externo. | C004 | E004 |
| E005 | high | O seed de exemplo tem 1 vendido (2100 centavos), 3 cães publicados e 2 itens de castração. Novembro/2025 soma 68000 centavos. | C005 | E005 |
| E006 | high | O layout do admin tem um h1 próprio e cada página tem outro. O plano remove o do layout. | C006 | E006 |
| E007 | high | Desativar, Reativar e Senha temporária são button sem classe. Criar usa .cta. | C007 | E007 |
| E008 | critical | caes.custeado é texto, não centavos. Não há coluna de valor do cão. | C008 | E008 |
| E009 | critical | Nenhuma cor da paleta chega a 4,5:1 sobre #D35013 a 15 px. O autor dessas capas fica creme, Alegreya 700, 19 px, porque o axe trata isso como texto grande. | C009 | E011 |
| E010 | high | O webp do cão é 314×400; width auto no desktop largo é o que impede desenhar 430×548. | C010 | E009 |
| E011 | high | Axe 4.14.1: 18 px negrito ainda é texto pequeno; 19 px negrito não é. | C011 | E012 |
| E014 | critical | O CSS com escopo de livro novo faz `form label` (0,2,2) ganhar de `label.arquivo-acao` (0,2,1). A correção é `form label.arquivo-acao`. | C012 | E017 |
| E015 | critical | A caixa-alta da pílula vem de `label` em global.css. `.btn` não zera. A regra nova declara só `text-transform: none`. | C013 | E018 |
