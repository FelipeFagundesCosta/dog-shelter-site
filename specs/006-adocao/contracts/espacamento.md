# Contrato: folga em Como doar livros

## O que medir

Na página `/doar-livros`, com o seed da suíte (um passo, as duas caixas, Entrega e o megafone, porque `whatsapp_e164` está preenchido).

Três distâncias, em cada largura 1440×900, 768×1024 e 390×844:

1. Referência: borda de baixo do último `.pagina-doar-livros .passo-card` até a borda de cima de `.pagina-doar-livros .par-caixas`.
2. Caixas → Entrega: borda de baixo de `.par-caixas` até a borda de cima de `.pagina-doar-livros .cartao`.
3. Entrega → megafone: borda de baixo desse `.cartao` até a borda de cima de `.pagina-doar-livros .megafone-box`.

Cálculo: `proximo.getBoundingClientRect().top - anterior.getBoundingClientRect().bottom`.

Aprovado quando, nas três larguras, as distâncias 2 e 3 diferem da referência em no máximo 2 px, e as três são maiores que 0. A referência esperada com o CSS atual é 28 px (colapso de `margin-bottom: 1rem` do passo com `margin-top: 28px` das caixas). O teste compara com a referência medida na hora, não com um número solto, para continuar válido se a folga de cima mudar junto.

## CSS permitido

Só dentro de `.pagina-doar-livros`, em `src/styles/global.css`:

```css
.pagina-doar-livros .par-caixas {
  margin-bottom: 28px;
}

.pagina-doar-livros .cartao {
  margin-bottom: 28px;
}
```

Não alterar:

- `.par-caixas` global (`margin-top: 28px`, `gap: 28px`, colunas iguais de 768 px em diante)
- `.par-caixas > * { height: 100% }`
- `.caixa-aceita` e `.caixa-recusa` (tamanho, borda, alinhamento)
- `.passo-card`
- `.megafone` e `.megafone-box` (o padding de baixo do megafone fica)
- a seção Como doar seus livros da home

Se o teste mostrar que a distância 3 ficou maior que a referência porque o `padding-top` de `.megafone` não é zero, não aumente o padding. Ajuste só a margem do cartão dentro de `.pagina-doar-livros` até as três distâncias coincidirem dentro de 2 px.

## O que não fazer

Não envolver os blocos num container com `gap` que também separe o passo das caixas por um valor novo: a referência tem de continuar sendo a folga que já existe. Não usar `style=`. Não mudar o texto do megafone nem o botão de WhatsApp.
