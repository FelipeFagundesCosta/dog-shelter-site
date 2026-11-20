# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | Nunito 800 com font-display swap está em node_modules | leitura de node_modules/@fontsource/nunito/800.css linhas 1-8 | verified | high | E001 | 2026-11-20 |
| V002 | alegreya/400-italic.css existe | listagem do arquivo no disco | verified | high | E002 | 2026-11-20 |
| V003 | Catálogo padrão disponivel, ORDER BY numero DESC, LIMIT 24, sem coluna ordem | releitura de src/lib/catalogo.ts parseFiltros e montarQuery | verified | high | E003 | 2026-11-20 |
| V004 | CSP script-src e style-src são 'self' | releitura de src/middleware.ts função csp | verified | high | E004 | 2026-11-20 |
| V005 | Seed de exemplo: 1 vendido a 2100, 3 cães publicados, 2 castrações, novembro soma 68000 | soma manual das linhas de scripts/seed-exemplo.sql | verified | high | E005 | 2026-11-20 |
| V006 | Admin.astro e a página têm cada uma um h1 | releitura dos dois arquivos | verified | high | E006 | 2026-11-20 |
| V007 | Botões Desativar, Reativar e Senha temporária não têm class | releitura de equipe/index.astro | verified | high | E007 | 2026-11-20 |
| V008 | custeado é texto; não existe valor_centavos em caes | releitura de specs/001-site-v1/data-model.md tabela caes | verified | high | E008 | 2026-11-20 |
| V009 | Node do ambiente satisfaz engines >=20.19.0 | comando node -v → v24.22.1 | verified | high | E001 | 2026-11-20 |
| V010 | Os quatro livros disponíveis de maior numero no seed de exemplo são 15, 14, 13 e 11 | leitura dos INSERT de scripts/seed-exemplo.sql (12 é vendido) | verified | high | E005 | 2026-11-20 |
