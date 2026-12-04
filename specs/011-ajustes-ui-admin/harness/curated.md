# Curated Set

Cap: 25 entries. Importance: critical | high | medium | low.
When full, evict per `lowest-importance` and log the eviction in
observations.md. Findings are ≤ 2 sentences; details live behind the evidence link.

| ID | Importance | Finding | Source candidate | Evidence |
|----|------------|---------|------------------|----------|
| E001 | critical | O cookie é sempre `__Host-cq_csrf` com Secure. Em http fora de localhost o navegador não o guarda. | C001 | evidence.md#E001 |
| E002 | critical | O UPDATE de site_settings usa `?2`…`?15` e passa 14 valores. O maior índice é 15. | C002 | evidence.md#E002 |
| E003 | high | Livros, cães e equipe já incluem `?1` e a quantidade de valores coincide com o maior índice. Não renumerar. | C003 | evidence.md#E003 |
| E004 | critical | O único Sair do layout aponta para `/cdn-cgi/access/logout`. Dois e2e exigem esse href. | C004 | evidence.md#E004 |
| E005 | high | `wrangler dev` sem `--env` é AMBIENTE local. O env preview é `preview`. Produção é `producao`. Não editar esse arquivo. | C005 | evidence.md#E005 |
| E006 | high | `identidadeBypass` só devolve e-mail quando o ambiente é exatamente `local`. Preview continua null. | C006 | evidence.md#E006 |
| E007 | medium | Não há checagem de Origin com host fixo. Não criar uma. | C007 | evidence.md#E007 |
| E008 | high | `/doar-livros` já tem padding-block 48px. Transparência tem o mesmo 48px inline, e `main.cheia` zera o padding. A igualdade se prova no e2e, sem somar outro 48. | C008 | evidence.md#E008 |
| E009 | critical | `admin-livros.spec.ts` exige o nome `__Host-cq_csrf` e `secure: true` no http de 127.0.0.1. A folga do cookie quebra esse teste se ele não for atualizado. | C009 | evidence.md#E009 |
