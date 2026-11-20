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

## Testes e2e que citam rótulo velho

- **Decision**: Atualizar o seletor ou a palavra, e manter a afirmação de comportamento (mensagem do WhatsApp, soma de junho, quatro campos vazios no miolo, gêneros romance e aventura, livro reservado sem reserva).
- **Rationale**: A constituição proíbe apagar teste para ficar verde. A tarefa CQ-003 autoriza trocar o rótulo.
- **Alternatives considered**: Deixar headings invisíveis "Passos/Aceitos/…" só para o teste — polui a página e a acessibilidade (dois títulos para a mesma coisa).
