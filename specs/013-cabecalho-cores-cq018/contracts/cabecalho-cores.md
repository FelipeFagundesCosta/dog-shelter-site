# Contrato: cores do cabeçalho CQ-018

Substitui, só nos pontos abaixo, o contrato `specs/012-menu-opcao-i/contracts/cabecalho.md`:

- a frase «O coração de «Doar livros» fica ao lado do título»;
- a cor do título quando o link já foi visitado;
- a cor de `.btn-faixa-livros` e `.btn-faixa-pix` quando o link já foi visitado.

O resto da Opção I permanece.

## 1. CSS em `src/styles/global.css`

Não alterar o bloco `:root`. Valores que já estão lá e devem continuar: `--marinho: #0f2a48`, `--branco: #ffffff`, `--pessego: #f8ce99`, `--laranja: #d35013`, `--laranja-tinta: #a13c0d`, `--boina: #284c7a`.

### Título

Não editar o primeiro bloco `.marca-texto` (o do destaque: `background: var(--pessego)`, `color: var(--laranja-escuro)`). Ele serve ao hero e ao megafone.

No cabeçalho, depois do bloco `.marca`, acrescentar uma regra mais específica que esse destaque:

```css
.marca .marca-texto {
  display: block;
  background: transparent;
  padding: 0;
  border-radius: 0;
  color: var(--marinho);
  font-family: inherit;
  font-weight: 400;
  font-style: inherit;
  font-size: inherit;
}
```

No bloco base `.marca-nome` (o que declara `font-family: var(--fonte-titulo)`), acrescentar:

```css
  color: var(--marinho);
```

Imediatamente depois, fora de media query:

```css
a.marca:any-link,
a.marca:any-link:hover,
a.marca:any-link:focus,
a.marca:any-link:focus-visible,
a.marca:any-link:active {
  color: var(--marinho);
}
```

`.marca-sub` continua com `color: var(--laranja-tinta)` e nada mais nessa regra muda.

Especificidade de `a.marca:any-link` é 0,2,1 e vence `a:visited` (0,1,1). A cor no `span.marca-nome` não herda o visitado.

### Faixa, dentro de `@media (min-width: 1024px)`, depois de `.btn-faixa-livros:hover`

```css
  a.btn-faixa-livros:any-link,
  a.btn-faixa-livros:any-link:hover,
  a.btn-faixa-livros:any-link:focus,
  a.btn-faixa-livros:any-link:focus-visible,
  a.btn-faixa-livros:any-link:active {
    color: var(--branco);
  }

  a.btn-faixa-pix:any-link,
  a.btn-faixa-pix:any-link:hover,
  a.btn-faixa-pix:any-link:focus,
  a.btn-faixa-pix:any-link:focus-visible,
  a.btn-faixa-pix:any-link:active {
    color: var(--pessego);
  }
```

Manter, sem editar o miolo:

- `.btn-faixa-pix`: `border: 2px solid var(--pessego)`, `color: var(--pessego)`, `background: transparent`. Hover só troca o fundo para `--painel`.
- `.btn-faixa-livros`: fundo e borda `--laranja`, `color: var(--branco)`, `font-size: 1.1875rem`. Hover: fundo e borda `--laranja-escuro`, `color: var(--branco)`.

Não criar regra que pinte `.btn-faixa-pix` de branco.

## 2. Markup em `src/components/Cabecalho.astro`

Apagar somente esta linha, a que está dentro de `#painel-doar` no `<a href="/doar-livros">`:

```astro
            <Icone nome="heart" tamanho={16} cor="var(--laranja)" />
```

O item fica assim:

```astro
          <a href="/doar-livros">
            <span class="doar-titulo">Doar livros</span>
            <span class="doar-apoio">Livros parados viram cuidado</span>
          </a>
```

Conservar os outros três `nome="heart"`:

- `.btn-faixa-livros`, `tamanho={16}`, `cor="var(--branco)"`;
- `.nav-livros-mobile`, `tamanho={18}`, `cor="var(--branco)"`;
- `#botao-doar`, `tamanho={16}`, `cor="var(--branco)"`, e o `nome="chevron"` ao lado.

Não editar `src/scripts/menu.ts` nem `src/scripts/cabecalho.ts`.

## 3. Emenda em `design/design-spec.md`

Acrescentar no fim do arquivo, sem mexer em PNG, `design/frontend.json` nem `design/figma-fonte/`:

```markdown
## Emenda 2026-12-08 — cores do lockup e da faixa (CQ-018)

Esta emenda prevalece sobre a cor do título «Cão Quixote» na seção 2 e sobre a frase da emenda Opção I que deixa o coração ao lado de «Doar livros» no dropdown. PNG, `figma-fonte/` e `design/frontend.json` não mudam. O resto da emenda Opção I continua.

- O título «Cão Quixote» na barra creme é `--marinho` (`#0F2A48`) direto sobre o creme, sem tarja pêssego, no topo e na barra compacta quando o nome está visível, também depois de a pessoa ter aberto a página inicial, no hover e no foco. «Sebo solidário» continua `--laranja-tinta`. A imagem do logo não muda. O nome do rodapé continua creme. As frases marcadas do hero e do megafone continuam com fundo pêssego e texto `--laranja-escuro`.
- Na faixa marinho, «Quero doar livros» mantém fundo laranja e texto branco também quando o link já foi aberto, no hover e no foco. «Doe via PIX» mantém texto e borda pêssego nesses mesmos estados. O coração continua nesse botão da faixa e no menu do celular.
- No dropdown «Doar», o item «Doar livros» não tem ícone de coração. O botão «Doar» continua com coração e chevron.
```

## 4. Testes que já existem e não se editam

- `tests/unit/cabecalho-cores-cq018.test.ts`
- `tests/e2e/cabecalho-cores-cq018.spec.ts`
- Expectativas de `.btn-faixa-pix` em `tests/e2e/cabecalho-opcao-i.spec.ts` (cor e borda `rgb(248, 206, 153)`, fundo transparente).

O unitário novo exige os seletores deste contrato e a ausência de `nome="heart"` no trecho de `#painel-doar`. O e2e novo exige `header .marca .marca-nome` com `rgb(15, 42, 72)`, `.btn-faixa-livros` com `rgb(255, 255, 255)` também no hover, PIX pêssego, e `#painel-doar a[href="/doar-livros"] svg.icone` com contagem 0, com `#botao-doar svg.icone` ainda em 2.
