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
| V011 | cao-lendo.webp é VP8 314×400 | leitura do cabeçalho RIFF/VP8 do arquivo | verified | high | E009 | 2026-11-20 |
| V012 | Em min-width 1200px a imagem do hero tem width e height auto | releitura de src/styles/global.css no bloco do painel | verified | high | E010 | 2026-11-20 |
| V013 | Nenhuma cor da paleta atinge 4,5:1 sobre #D35013; branco fica em 4,26:1 e creme em 3,56:1 | luminância WCAG dos hex de design/design-spec.md | verified | high | E011 | 2026-11-20 |
| V014 | No axe 4.14.1, 19px com peso ≥700 é texto grande (limiar 3:1) e 18px negrito ainda é texto pequeno | releitura de colorContrastEvaluate e dos defaults boldTextPt 14 / boldValue 700 | verified | high | E012 | 2026-11-20 |
| V015 | /admin/login tem title e noindex e não tem meta description nem og:title | releitura de src/pages/admin/login.astro head | verified | high | E013 | 2026-11-20 |
| V016 | CQ-0002 é a capa #D35013, publicado, reservado, sem foto no seed e2e | índice de src/lib/capa.ts e a linha do INSERT em scripts/seed-e2e.sql | verified | high | E014 | 2026-11-20 |
| V017 | O bloco max-width 767px fixa a capa em 72×104 e não muda padding, tipo nem o autor | releitura desse bloco em src/styles/global.css | verified | high | E015 | 2026-11-20 |
| V018 | .ficha-capa.capa-poster .capa-titulo só declara font-size e line-height | releitura do bloco em src/styles/global.css | verified | high | E016 | 2026-11-20 |
| V019 | form label com escopo (0,2,2) ganha de label.arquivo-acao (0,2,1); form label.arquivo-acao ficaria em 0,3,2 | releitura de dist/_astro/novo.CYaDvddN.css e do style em src/pages/admin/livros/novo.astro:106-122. Tentativa de refutação: a regra perdedora já vem por último e ainda assim display:block e margin-top:1rem estão no seletor mais específico | verified | high | E017 | 2026-11-21 |
| V020 | A caixa-alta da pílula vem de label e nem .btn nem .arquivo zeram; o btn() do Figma não pede uppercase | releitura de src/styles/global.css linhas 189-205, 228-232, 281-308 e 483-491, e de design/figma-fonte/opcao-a-mobile-catalogo.txt linha 54. Tentativa de refutação: label.opcao zera text-transform, mas só em .grupo-filtro, não em .arquivo-acao | verified | high | E018 | 2026-11-21 |
