# Curated Set

Cap: 25 entries. Importance: critical | high | medium | low.
When full, evict per `lowest-importance-first` and log the eviction in
observations.md. Findings are ≤ 2 sentences; details live behind the evidence link.

| ID | Importance | Finding | Source candidate | Evidence |
|----|------------|---------|------------------|----------|
| E001 | critical | Só `Publico.astro` importa `Cabecalho.astro`. O admin tem layout próprio. | C001 | E001 |
| E002 | critical | `html`/`body` não têm `overflow-x`. O clip está em `.principal` e `.rodape-site`. `scroll-padding-top` desktop é `15rem`. | C002 | E002 |
| E003 | high | Sem JS, abaixo de 1024 px, `#menu-principal` fica `display: flex !important`. `menu.ts` põe a classe `js`. | C003 | E003 |
| E004 | high | O seed e2e grava `instagram_url = NULL`. O ícone não aparece nesse banco. | C004 | E004 |
| E005 | high | O e2e atual exige vão de 48–72 px entre a marca e «A estante». A grade nova não conserva esse vão. | C005 | E005 |
| E006 | critical | Depois de rolar, o e2e exige `y` entre 0 e 1 e o Pix visível como `btn-prim` dentro do menu. O `y` fica; o Pix do menu não. | C006 | E006 |
| E007 | high | «home fidelidade 1440» exige padding `15px 26px`, fonte 19 px e fundo `rgb(211, 80, 19)` em «Quero doar livros». | C007 | E007 |
| E008 | medium | O unitário exige `margin-left: 44px` em `#menu-principal` a partir de 1024 px. | C008 | E008 |
| E009 | critical | `Admin.astro` não referencia o cabeçalho público. | C009 | E009 |
| E010 | medium | O ícone `book` existente não é o livro aberto do mockup. O hero usa `book`. | C010 | E010 |
