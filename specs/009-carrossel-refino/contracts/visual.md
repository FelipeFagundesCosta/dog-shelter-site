# Contrato visual: refino do carrossel e do grito

A Opção A "Pôster vintage" continua a fonte. Esta emenda só cobre o que a CQ-012 muda. Tokens já definidos em `src/styles/global.css` (`--creme`, `--dourado`, `--marinho`, `--laranja-tinta`, `--laranja-escuro`, `--pessego`). Sem cor nova. Sem fonte nova.

## O que medir

Larguras obrigatórias: 390, 768 e 1440 px. Cheque extra: 1024 px, com as mesmas regras (nessa largura cabem 2 cartões). Altura de referência do cheque: 844 em 390, 1024 em 768, 900 em 1024 e 1440.

| O quê | Seletor |
| --- | --- |
| Cartaz visível | `.carrossel-destaque .destaque-adocao` (o primeiro visível) |
| Cartões de cão | `.carrossel-caes .cao-card` cuja caixa está inteira dentro do trilho |
| Trilho do cartaz | `.carrossel-destaque .carrossel-trilho` |
| Trilho dos cães | `.carrossel-caes .carrossel-trilho` |
| Trilho dos livros | `.carrossel-estante .carrossel-trilho` |
| Cartão de livro | `.carrossel-estante .livro-card` |
| Grito | `.megafone-box .marca-texto.grito` |

Alinhamento: união dos cartões de cão inteiros da página em repouso (mínimo `left`, máximo `right`) contra o cartaz. `left`, `right` e `width` com diferença absoluta ≤ 1. Vale na primeira página e, depois de avançar, na página que estiver em repouso, inclusive a última.

Cartão cortado: `right` do cartão maior que `right` do trilho em mais de 1 px, ou `left` menor que o do trilho em mais de 1 px. Capa, título, preço, Reservar e foto entram na caixa do cartão.

Barra: `offsetHeight - clientHeight` do trilho ≤ 1 (a barra horizontal clássica soma na altura). `scrollbar-width` computado `none`.

Botões ausentes no documento inteiro, não só invisíveis: papel `button` de nome Anterior, Próximo, Pausar movimentação ou Continuar movimentação tem contagem 0. Os atributos `data-carrossel-anterior`, `data-carrossel-proximo` e `data-carrossel-pausa` têm contagem 0.

Pontos da faixa: papel `button` de nome `/Página \d+ de \d+/` dentro de `.carrossel-caes` e de `.carrossel-estante`. O atual tem `aria-current="true"`. A quantidade é o número de páginas, não o de cartões.

No seed de e2e (`scripts/seed-e2e.sql`) a home tem 4 livros com `status = 'disponivel'` (o Cortiço está reservado e fica de fora) e 4 cães publicados (Rex, Nina, Thor, Luna; Oculto é rascunho). Em 1440 px, 3 por página: a estante tem 2 pontos ("Página 1 de 2" e "Página 2 de 2") e a fileira de cães também. A segunda página tem um cartão só, alargado até as duas bordas. Em 768 e 1024 px, 2 por página: as duas fileiras têm 2 pontos e as duas páginas cheias. Em 390 px, 1 por página: 4 pontos. O seed de exemplo da home local tem mais livros; `SQL_ESTANTE_HOME` corta em 8. O teste de ponta a ponta usa o seed de e2e, não esse 8.

Grito em 390 px: `font-size` computado ≥ 24 px. Cor `rgb(184, 70, 15)` e fundo `rgb(248, 206, 153)`, como o teste de 768 px já exige. Em 768 px o teste existente continua em `24px` e peso `400`. Em 1440 px continua em `40px`.

## Emenda para copiar em design/design-spec.md

Inserir no fim do arquivo, sem apagar a emenda anterior:

```markdown
## Emenda 2026-11-22 — refino do carrossel

Esta emenda prevalece sobre as frases da emenda "destaque e carrossel na home" que pediam uma fatia do cartão seguinte, setas Anterior e Próximo, e o botão Pausar movimentação. O resto daquela emenda continua: o cartaz mora no painel Cães que estamos ajudando, só entra cão publicado para adoção, a fita é Procura um lar, o segundo botão abre /adocao, e a etiqueta Disponível para adoção fica na fileira. PNG da Opção A, figma-fonte/ e as imagens op3 não mudam. Não há quadro novo do Figma; este texto é a referência do refino.

- O cartaz visível tem a mesma esquerda, a mesma direita e a mesma largura da união dos cartões de cão inteiros da página em repouso, tolerância de 1 px, em 390, 768, 1024 e 1440 px.
- Nenhuma das três regiões (cartaz, cães ajudados, Na estante agora) mostra barra de rolagem.
- Não há botões Anterior, Próximo nem Pausar movimentação. Desvio aceito no lugar do botão do WCAG 2.2.2: a troca sozinha para com o ponteiro em cima, com o foco dentro e durante o toque, e não existe quando a pessoa pede menos movimento.
- As fileiras mostram só cartões inteiros. Cabe 1 abaixo de 768 px, 2 de 768 a 1199 px e 3 a partir de 1200 px. Um ponto por página, com o nome Página {n} de {total}. Sem espiada e sem fade do próximo cartão. Na última página, os cartões que sobram alargam até as duas bordas.
- O cartaz mostra um cartaz inteiro por vez. Os pontos Mostrar {nome} só aparecem com dois ou mais cães no destaque. A troca sozinha do cartaz é cerca de 6 segundos. A das fileiras, cerca de 5 segundos.
- Abaixo de 768 px, a frase marcada do megafone "nos chama e traz pra gente!" tem pelo menos 24 px, peso 400, cor #B8460F sobre #F8CE99. Em 768 px e acima o tamanho não diminui (24 px na faixa intermediária, 40 px a partir de 1200 px). O resto do megafone não muda.
```

## design/frontend.json

Acrescentar um objeto irmão de `viewports`, sem remover chaves que o auditor já lê (`tokens`, `rotas`, `menuMobile`, `subir`, `baseUrl`):

```json
"refinoCarrossel": {
  "viewportsPx": [390, 768, 1024, 1440],
  "cartoesPorPagina": { "ate767": 1, "de768a1199": 2, "de1200": 3 },
  "semBotoes": ["Anterior", "Próximo", "Pausar movimentação", "Continuar movimentação"],
  "grito390MinPx": 24,
  "intervaloDestaqueMs": 6000,
  "intervaloFaixaMs": 5000
}
```

O auditor em `auditar-front.mjs` não lê essa chave. Ela documenta o refino para o tester de front-end. Não trocar os PNG de `referencias/`.
