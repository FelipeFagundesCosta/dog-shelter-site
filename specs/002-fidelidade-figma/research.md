# Research: Fidelidade estrita ao pôster vintage

Decisões da fase 0. Nenhuma ficou em aberto.

## Stack e dependências

- **Decision**: Permanecer em Astro 5.18 + TypeScript strict + Vitest + Playwright + as fontes `@fontsource` já instaladas. Importar `@fontsource/nunito/800.css` e `@fontsource/alegreya/400-italic.css`. Não instalar Lucide nem biblioteca de CSS.
- **Rationale**: A v1 já passa nos portões com essa pilha. Os arquivos de fonte pedidos existem em `node_modules` (conferido em 2026-11-20). Ícones do script do Figma são SVG curtos e estáticos.
- **Alternatives considered**: Pacote `lucide` (JS e ícones a mais, sem necessidade). CSS-in-JS ou Tailwind (trocaria o contrato de tokens em `global.css` e aumentaria o risco no Lighthouse).

## Indicadores da home

- **Decision**: Quatro números calculados na hora, sem coluna nova. Ver `data-model.md`.
- **Rationale**: A spec manda derivar. O modelo de `specs/001-site-v1/data-model.md` não tem contadores. O seed de exemplo produz 1 livro vendido (R$ 21,00), 3 cães publicados e 2 lançamentos de castração — útil para a pessoa conferir à mão.
- **Alternatives considered**: Gravar os números do cartaz (412 / 3.480 / 37 / 18) como texto fixo — rejeitado, é anotação de mockup. Somar a transparência e chamar de "arrecadados" — rejeitado, transparência é gasto, não receita.

## Texto de doação e valor do cão

- **Decision**: A forma visual é a do cartaz; o texto é o do painel, fatiado por linha. O cão não ganha valor em reais.
- **Rationale**: `doacao_*` e `caes.custeado` já são texto livre. Inventar os parágrafos do Figma ou um "R$ 620" contradiz a regra da v1 de não publicar dado que a equipe não gravou.
- **Alternatives considered**: Hardcode dos passos "Separe / Chame a gente / Entregue" — rejeitado. Nova coluna `valor_centavos` em `caes` — rejeitado (sem migração).

## Catálogo: parâmetros, atalhos, ordenação

- **Decision**: Conservar `q`, `genero`, `conservacao`, `preco_min`, `preco_max`, `disponibilidade`, `pagina`. Acrescentar `ordem` opcional com padrão `recentes` = `ORDER BY numero DESC`. Quatro estados no filtro. Atalho "Clássicos" condicional. Disponibilidade continua no painel.
- **Rationale**: `tests/unit/catalogo.test.ts` e `tests/e2e/catalogo.spec.ts` dependem desses parâmetros, do padrão `disponivel` e de `LIMIT 24`. O gênero do seed e2e é Romance e Aventura, não Clássicos.
- **Alternatives considered**: Substituir preço livre pelas três faixas apenas — rejeitado porque `preco_min=10&preco_max=30` é um teste vigente. Fundir Regular e Gasto em "Marcas de uso" — rejeitado, apagaria um filtro.

## Menu e filtros sem violar a CSP

- **Decision**: Menu em `src/scripts/menu.ts` como módulo Astro (sem `is:inline`). A nav fica visível até o script marcar `html.js`. Filtros em `<details>`/`<summary>`; em ≥1024 px o conteúdo usa `display: block !important` para vencer o `display: none` do user agent quando o `details` está fechado.
- **Rationale**: `src/middleware.ts` fixa `script-src 'self'` e `style-src 'self'`. Um `<style>` ou `onclick` inline seria bloqueado. O teste de PIX procura um módulo `/_astro/` e recusa a palavra `clipboard` em script sem `src`.
- **Alternatives considered**: Checkbox hack para os filtros — funciona, mas o `details` já tem teclado e nome acessível prontos. Menu só com CSS, sem botão — a referência e o `frontend.json` exigem `header button[aria-controls]`.

## Escala no tablet

- **Decision**: Abaixo de 768 px, coluna mobile da design-spec. Em 1200 px ou mais, coluna desktop. Entre 768 e 1199, tamanhos intermediários listados no plano (hero 56 px, h1 de página 60 px, h2 40 px). Traços do hero só em ≥1200 px.
- **Rationale**: A design-spec só mede 1440 e 390. 84 px de display numa coluna de 768 px com padding 40 estoura ou quebra mal o título longo do hero. O auditor olha 768 px e reprova rolagem horizontal.
- **Alternatives considered**: Usar a escala desktop a partir de 768 — risco de overflow. Usar a escala mobile até 1199 — a estante ficaria com título pequeno demais perto do mockup.

## PIX no cabeçalho estreito

- **Decision**: Link "Doe via PIX" na faixa só em ≥1024 px. Abaixo disso, dentro do menu, no rodapé e na transparência da home.
- **Rationale**: `design/frontend.json` limita o cabeçalho fechado a 140 px. A frase curta mais Instagram mais um segundo link não cabem com folga em 390 px junto da barra da marca.
- **Alternatives considered**: Manter o link na faixa também no celular — risco direto de reprovação na altura do cabeçalho.

## Cores de capa

- **Decision**: Algoritmo uint32 em `src/lib/capa.ts` (ver data-model). Texto marinho só na capa `#EAA526`. Título creme nas outras. Autor pêssego nas escuras (`#284C7A`, `#5E7A5A`, `#8C3B2E`, `#16335C`, `#2E2E2E`) e creme em `#D35013` e `#B8460F`.
- **Rationale**: A design-spec lista as oito cores e manda trocar o pêssego quando o contraste falha. Pêssego sobre laranja é o par proibido (2,9:1) citado na própria spec. Ouro é a única capa clara.
- **Alternatives considered**: Hash criptográfico — pesado demais para uma cor. Cor aleatória por request — a capa mudaria a cada visita.

## Admin sem "Início" na lista

- **Decision**: O logo leva a `/admin`. A lista é a da design-spec (Livros até Histórico). Não há item "Início".
- **Rationale**: A referência não desenha "Início". A página `/admin` continua existindo.
- **Alternatives considered**: Manter "Início" como primeiro item — rótulo extra que o auditor pode marcar como divergência do menu descrito.

## Autor nas capas laranja (CQ-004)

- **Decision**: Manter `--creme` em `.capa-idx-1` e `.capa-idx-7`. O autor dessas capas passa a Alegreya 700 a 19 px. As oito cores de fundo não mudam. O arquivo do cão não é reexportado; o retângulo desenhado em ≥1200 px é 430×548 via `aspect-ratio`. A capa da linha mobile esconde `.capa-autor` e mostra só o título a 12 px. O cartão da estante fica com `max-width: 282px`. A entrada do painel copia o conjunto de meta do layout público e continua `noindex`.
- **Rationale**: Calculado em 2026-11-20 com a luminância WCAG sobre os hex de `design/design-spec.md`: nenhuma cor da paleta chega a 4,5:1 sobre `#D35013` a 15 px (branco 4,26:1, creme 3,56:1, marinho 3,41:1). Sobre `#B8460F` o creme fica em 4,47:1. O axe-core 4.14.1 (`node_modules/axe-core/axe.js`, `colorContrastEvaluate`) usa `ptSize = Math.ceil(fontSize * 72) / 96` e trata negrito (`font-weight >= 700`) como texto pequeno quando `ptSize < 14`. 18 px negrito dá 13,5 pt e ainda exige 4,5:1. 19 px negrito dá 14,25 pt e exige só 3:1, com comparação `>`. 3,56 e 4,47 passam. O bitmap `public/brand/cao-lendo.webp` é VP8 314×400; o tamanho de desenho é o do script do Figma (430×548), não o do arquivo.
- **Alternatives considered**: Trocar o autor para marinho ou branco — marinho fica em 3,41:1 e branco em 4,26:1 sobre `#D35013`, os dois abaixo de 4,5:1. Escurecer o hex da capa — sai das oito cores. Reexportar o webp em 430×548 — desnecessário, porque o ciclo anterior já desenhou esse retângulo com o mesmo arquivo antes de `width: auto`. Registrar o cartão de 301 px como desvio — a design-spec já pede 282 px e a tarefa manda ajustar à medida.

## Autor nas capas laranja (CQ-004)

- **Decision**: Manter creme `#F9E9C8` e subir o autor de `.capa-idx-1` e `.capa-idx-7` para Alegreya 700 a 19 px. Título dessas capas continua creme a 30 px. As oito cores de fundo não mudam.
- **Rationale**: Sobre `#D35013`, nenhuma cor da paleta em `design/design-spec.md` chega a 4,5:1 (branco 4,26:1, creme 3,56:1, marinho 3,41:1). O axe 4.14.1 usa `pt = ceil(px * 72) / 96` e limiar de texto grande só quando o negrito fica em 14 pt ou mais; 19 px negrito dá 14,25 pt e o limiar cai para 3:1, que o creme ultrapassa (3,56:1 e 4,47:1). 18 px negrito dá 13,5 pt e continuaria reprovando. O arquivo `alegreya/700.css` já está importado.
- **Alternatives considered**: Trocar o autor para marinho ou branco — marinho fica em 3,41:1 e branco em 4,26:1 sobre `#D35013`, os dois abaixo de 4,5:1 a 15 px. Escurecer o hex da capa — quebra a paleta travada no teste de `CQ-0002`. Deixar 15 px e registrar desvio de contraste — a constituição e a design-spec exigem AA nesse tamanho, e o ciclo anterior reprovou exatamente isso.

## Cão do hero e capa mobile (CQ-004)

- **Decision**: Não reexportar `public/brand/cao-lendo.webp` (VP8 314×400). No desktop largo, CSS `width: 430px`, `height: auto` e `aspect-ratio: 430 / 548`. Na linha abaixo de 768 px, a capa fica 72×104 com padding 8, overflow hidden, título Lilita 12 px na base e autor da capa oculto.
- **Rationale**: O HTML já declara 430×548. `width: auto` no bloco de 1200 px é o que devolve o bitmap. A proporção 430/548 evita altura de 547,77 px vinda do bitmap 314×400. O script `design/figma-fonte/opcao-a-mobile-catalogo.txt` linha 61 manda o miolo da capa (só o título, 12 px, alinhado à base); a design-spec manda a caixa 72×104.
- **Alternatives considered**: Substituir o webp por um arquivo 430×548 — desnecessário, o ciclo 1 já media 430×548 com o mesmo arquivo antes do `width: auto`. Mostrar o autor a 12 px dentro da capa — o frame mobile não tem autor na capa, e foi o que vazou para fora da caixa.

## Cartão da estante e entrada do painel (CQ-004)

- **Decision**: Cartão da estante com `max-width: 282px` a partir de 1200 px, sem esticar. Recuo da `.barra-nav` a 40 px só entre 768 e 1023 px. Login ganha description e Open Graph iguais ao conjunto de `Publico.astro`, mantendo `noindex`.
- **Rationale**: A design-spec já fixa o cartão em 282 px e o container do tablet em 40 px. A página de entrada não usa o layout público, por isso não herda os meta. As páginas autenticadas ficam de fora porque o enunciado lista só `/admin/login`.
- **Alternatives considered**: Registrar 301 px como desvio — o enunciado pede a medida do mockup. Alargar também a faixa do topo — o defeito medido é a marca contra o miolo, não a faixa.

## Testes e2e que citam rótulo velho

- **Decision**: Atualizar o seletor ou a palavra, e manter a afirmação de comportamento (mensagem do WhatsApp, soma de junho, quatro campos vazios no miolo, gêneros romance e aventura, livro reservado sem reserva).
- **Rationale**: A constituição proíbe apagar teste para ficar verde. A tarefa CQ-003 autoriza trocar o rótulo.
- **Alternatives considered**: Deixar headings invisíveis "Passos/Aceitos/…" só para o teste — polui a página e a acessibilidade (dois títulos para a mesma coisa).

## Pílula de arquivo esticada e em caixa-alta (CQ-006)

- **Decision**: Na página de livro novo, o seletor com escopo passa de `label.arquivo-acao` para `form label.arquivo-acao`, com `display: inline-flex`, `width: auto`, `max-width: none` e `margin-top: 0`. Em `src/styles/global.css`, `label.arquivo-acao` declara só `text-transform: none`. O teste e2e passa a ler `innerText`, `text-transform`, `display` e a largura, nas três larguras e nas quatro rotas. A largura no livro novo tem de ser menor que a do `#titulo`, não menor ou igual.
- **Rationale**: O CSS gerado `dist/_astro/novo.CYaDvddN.css` publica `form[data-astro-cid-bpm2ep3u] label[data-astro-cid-bpm2ep3u]` (especificidade 0, 2, 2, `display: block; margin-top: 1rem`) antes de `label[data-astro-cid-bpm2ep3u].arquivo-acao` (0, 2, 1). A regra mais específica ganha mesmo vindo antes; por isso a pílula mede 1008 px de largura em 1440 e 350 px em 390, igual ao campo de título. `label` em `src/styles/global.css` linhas 483–491 põe `text-transform: uppercase`, e nem `.btn` nem o bloco `.arquivo` zeram. O `btn()` do script `design/figma-fonte/opcao-a-mobile-catalogo.txt` linha 54 não usa `upper: true`. Uma regra `label.arquivo-acao` que também declarasse `font-size` ganharia de `.btn` (0, 1, 0) e a pílula cairia de 16 px para 13 px.
- **Alternatives considered**: Reordenar as regras no `<style>` — a regra perdedora já é a última. `!important` ou `:global()` — desnecessário quando o seletor `form label.arquivo-acao` emite especificidade 0, 3, 2. Estilizar o `::file-selector-button` — o ciclo anterior já descartou, porque o texto depende do idioma do navegador. Zerar `text-transform` em todo `label` — os rótulos de campo da design-spec continuam em caixa-alta. Aceitar largura igual à do título em 390 px — essa igualdade é a barra esticada.
