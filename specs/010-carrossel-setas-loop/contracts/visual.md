# Contract: setas, pontos e emenda visual

## Seta

Criada pelo script, em `.carrossel-palco-env` (≥768 px) ou em `.carrossel-controles` (&lt;768 px). O palco mantém `overflow: hidden`.

```css
.carrossel-seta {
  position: absolute;
  z-index: 2;
  top: 50%;
  width: 48px;
  height: 48px;
  padding: 0;
  border-radius: 50%;
  border: 2px solid var(--marinho);
  background: var(--creme);
  box-shadow: 3px 3px 0 0 var(--marinho);
  color: var(--marinho);
  cursor: pointer;
}
.carrossel-seta-anterior { left: 0; transform: translate(-50%, -50%); }
.carrossel-seta-proximo { right: 0; transform: translate(50%, -50%); }
@media (min-width: 768px) {
  .carrossel-palco-env { padding-inline: 27px; }
  .carrossel-palco-env > .carrossel-seta-anterior {
    left: 3px;
    transform: translate(0, -50%);
  }
  .carrossel-palco-env > .carrossel-seta-proximo {
    right: 3px;
    transform: translate(0, -50%);
  }
}
@media (max-width: 767px) {
  .carrossel-seta-anterior { transform: translate(calc(-50% + 4px), -50%); }
  .carrossel-seta-proximo { transform: translate(calc(50% - 4px), -50%); }
}
.carrossel-seta:hover { background: var(--dourado); }
.carrossel-seta:active { box-shadow: 2px 2px 0 0 var(--marinho); }
.carrossel-seta:focus-visible {
  outline: 3px solid var(--marinho);
  outline-offset: 2px;
}
.secao-painel .carrossel-seta:focus-visible { outline-color: var(--dourado); }
.carrossel-chevron {
  display: block;
  width: 10px;
  height: 10px;
  margin: auto;
  border-left: 3px solid var(--marinho);
  border-bottom: 3px solid var(--marinho);
  transform: rotate(45deg);
}
.carrossel-seta-proximo .carrossel-chevron { transform: rotate(-135deg); }
```

O `:active` não pode tirar a seta da viewport. Se o `transform` do active substituir o de posição, compor os dois (o deslocamento de 1 px fica no chevron, não no botão).

Medidas que o e2e exige, em 390, 768, 1024 e 1440:

- Caixa do botão ≥ 44 × 44 e inteira em `[0, viewportWidth]`.
- Centro vertical dentro da caixa vertical do trilho.
- Anterior: o centro horizontal fica a no máximo 24 px do `left` do trilho. Próximo, o espelho no `right`.
- Interseção vazia com `.titulo-livro`, `.preco`, `.autor`, `h3`, `.destaque-botoes` e `a.btn`.
- `document.documentElement.scrollWidth <= clientWidth + 1`.

Não há estado `:disabled`.

## Pontos

Manter o alvo de 44 px e o disco de 10 px já existentes. Ativo: `aria-current="true"` pinta `--dourado` no painel e `--laranja-tinta` na faixa de papel, como hoje. Grupo centrado debaixo do trilho, não debaixo das setas.

## Emenda a colar no fim de `design/design-spec.md`

```markdown
## Emenda 2026-12-01 — setas e loop contínuo

Esta emenda prevalece sobre as frases da emenda "refino do carrossel" que tiravam Anterior e Próximo, que só davam três cartões à estante a partir de 1200 px e que alargavam os cartões sobrando na última página. O resto daquela emenda continua: sem barra de rolagem, sem Pausar movimentação, pausa no ponteiro e no foco, cartaz alinhado à fileira de cães (tolerância de 1 px), só cartões inteiros, megafone com a frase marcada a pelo menos 24 px em 390 px, um cartaz inteiro por vez e a regra de quem entra no cartaz. PNG da Opção A, figma-fonte/ e as imagens op3 não mudam. Não há quadro novo do Figma; este texto é a referência.

- Anterior e Próximo ficam um de cada lado do trilho, na altura do meio do trilho, não numa barra acima. Selo redondo de 48 px (alvo de pelo menos 44), fundo creme, borda marinho de 2 px, sombra chapada 3×3 px marinho sem desfoque, marca em marinho. Hover com fundo dourado. Foco com contorno de 3 px: marinho no claro e dourado no painel. Não cobrem título, preço, Reservar, nome do cão nem os botões do cartaz. Não criam rolagem horizontal. Somem quando não há o que girar; nunca ficam desabilitadas.
- A estante anda um livro por passo e mostra sempre cartões inteiros: 1 abaixo de 768 px, 2 de 768 a 1023 px, 3 a partir de 1024 px, também na volta. A fileira de cães anda um cartão e continua com 1, 2 e 3 abaixo de 768, de 768 a 1199 e a partir de 1200 px.
- A volta do último ao primeiro desliza para a frente; a do primeiro ao último, para trás. Um ponto por item: "Mostrar a partir de {título}" na estante, "Mostrar a partir de {nome}" na fileira, "Mostrar {nome}" no cartaz.
```

## `design/frontend.json`

No objeto `refinoCarrossel`, substituir `semBotoes` e `cartoesPorPagina` por:

```json
"cartoesCaes": { "ate767": 1, "de768a1199": 2, "de1200": 3 },
"cartoesEstante": { "ate767": 1, "de768a1023": 2, "de1024": 3 },
"passo": 1,
"setas": ["Anterior", "Próximo"],
"semBotoes": ["Pausar movimentação", "Continuar movimentação"],
"alvoSetaMinPx": 44
```

Manter `viewportsPx`, `grito390MinPx` e os intervalos. Não é obrigatório desenhar PNG novo.

## O que não muda

Tokens, fontes, megafone, fita "Procura um lar", botão fantasma para `/adocao`, etiqueta Disponível para adoção, contraste dos botões já aprovados.
