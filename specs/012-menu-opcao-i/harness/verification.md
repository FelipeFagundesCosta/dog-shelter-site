# Verification Records

A claim is `verified` only after re-checking the PRIMARY source (not the
curated summary). Verdicts: verified | refuted | unverifiable.

| ID | Claim | Method | Verdict | Confidence | Evidence | Date |
|----|-------|--------|---------|------------|----------|------|
| V001 | Só Publico.astro importa Cabecalho | grep import Cabecalho em `src/**/*.astro`; única ocorrência em Publico.astro:3 | verified | high | E001 | 2026-12-08 |
| V002 | html e body não declaram overflow-x; clip está em .principal e .rodape-site | releitura de global.css:35-46, 175-177, 1016-1020; grep overflow-x só acha .principal, .rodape-site e .tabela-rolar | verified | high | E002 | 2026-12-08 |
| V003 | scroll-padding-top desktop atual é 15rem dentro de min-width 1024px | releitura de global.css:739-748 | verified | high | E002 | 2026-12-08 |
| V004 | menu-sem-js.css força #menu-principal no celular e menu.ts adiciona a classe js | releitura de public/menu-sem-js.css e menu.ts:12-13 e Publico.astro:33-35 | verified | high | E003 | 2026-12-08 |
| V005 | seed e2e zera instagram_url | releitura de scripts/seed-e2e.sql:2-5 | verified | high | E004 | 2026-12-08 |
| V006 | cabecalho.spec.ts exige vão entre 48 e 72 px | releitura de tests/e2e/cabecalho.spec.ts:10-14 | verified | high | E005 | 2026-12-08 |
| V007 | cq016 exige y ≤ 1 e Pix visível no #menu-principal depois de rolar | releitura de tests/e2e/cq016-publico.spec.ts:19-63 | verified | high | E006 | 2026-12-08 |
| V008 | design-fidelity exige padding 15px 26px, fonte 19px e fundo rgb(211, 80, 19) | releitura de tests/e2e/design-fidelity.spec.ts:222-229 | verified | high | E007 | 2026-12-08 |
| V009 | faixa-nav.test.ts exige margin-left 44px | releitura de tests/unit/faixa-nav.test.ts:11-19 | verified | high | E008 | 2026-12-08 |
| V010 | Admin.astro não importa Cabecalho e lista rotas /admin | releitura de src/layouts/Admin.astro:1-17 | verified | high | E009 | 2026-12-08 |
| V011 | O path book atual difere do livro aberto do mockup e o hero usa nome book | releitura de Icone.astro:8 e grep nome=\"book\" em src/pages/index.astro | verified | high | E010 | 2026-12-08 |
| V012 | frontend.json e README não descrevem os rótulos do menu | grep «Como doar» e «cabeçalho» nos dois arquivos, zero ocorrências | verified | high | E009 | 2026-12-08 |
