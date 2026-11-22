# Contrato: Transparência e Configurações

## Transparência

Arquivo: `src/pages/admin/transparencia/index.astro`.

O `<form method="post">` do novo lançamento ganha a classe `form-lancamento`. Campos, ids e o botão `Incluir` (`btn btn-prim`) não mudam de nome.

```css
form.form-lancamento > button.btn-prim {
  margin-top: 16px;
}
```

A lista de cada mês deixa de ser um `ul` solto com o botão no fluxo do texto. Fica assim:

```html
<ul class="lancamentos">
  <li>
    <span class="lancamento-desc">…descrição…</span>
    <span class="lancamento-valor">…centavosParaReais…</span>
    <form class="form-linha" method="post" action={`/admin/transparencia/${id}/excluir`}>
      <input type="hidden" name="csrf" value={csrf} />
      <input type="hidden" name="confirmar" value="sim" />
      <button type="submit" class="btn btn-perigo btn-compacto">Excluir</button>
    </form>
  </li>
</ul>
```

Não mudar `action`, os hidden nem o texto do botão.

CSS:

```css
.btn.btn-compacto {
  padding: 6px 14px;
  font-size: 0.875rem;
  line-height: 1.2;
  min-height: 24px;
}

.lancamentos {
  list-style: none;
  margin: 1.5rem 0 0;
  padding: 0;
}

.lancamentos li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 7.5rem auto;
  column-gap: 16px;
  row-gap: 12px;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid var(--marinho);
}

.lancamentos .form-linha {
  display: flex;
  margin: 0;
}

@media (max-width: 767px) {
  .lancamentos li {
    grid-template-columns: minmax(0, 1fr) auto;
  }
  .lancamento-valor {
    grid-column: 1;
  }
}
```

`.lancamento-valor` usa `var(--fonte-ui)`, peso 800, `var(--marinho)`. A cor do `.btn-perigo` não muda (texto `var(--laranja-tinta)`).

O link "Excluir livro" e o link "Excluir" do cão não ganham `btn-compacto`.

## Configurações

Arquivo: `src/pages/admin/configuracoes.astro`.

O `<form method="post">` ganha a classe `config-secoes`. Não mudar inputs, selects, textareas, labels, ids, names nem a ordem dos `h2`: Contato, PIX, Doação de livros.

```css
form.config-secoes > h2:not(:first-of-type) {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid var(--marinho);
}
```

O primeiro `h2` (Contato) não recebe borda superior por esta regra.

## O que o teste enxerga

Transparência, nas larguras 1440, 768 e 390:

- `boundingBox` de `#valor` e do botão Incluir: `incluir.y - (valor.y + valor.height) >= 16`.
- No mês que tem dois lançamentos no seed e2e (junho de 2025, "Ração (exemplo)" e "Gastos médicos (exemplo)"), os dois `.lancamento-valor` têm `x` com diferença ≤ 4 px.
- Cada Excluir da lista tem `font-size` `14px`, `padding-top` `6px` e `padding-bottom` `6px`, e carrega as classes `btn`, `btn-perigo` e `btn-compacto`.
- Entre o retângulo de um Excluir e o do seguinte, a folga vertical é ≥ 12 px.
- O `action` do form do primeiro Excluir termina com `/excluir`.

Configurações, nas três larguras:

- `pix.y - (horario.y + horario.height) >= 32`, com `#horario` e o heading `PIX`.
- A mesma conta entre `#pix_cidade` e o heading `Doação de livros`.
- O heading `PIX` tem `border-top-width` `1px`, `border-top-style` `solid` e `border-top-color` `rgb(15, 42, 72)`.
- O heading `Contato` tem `border-top-width` `0px`.
- `#whatsapp_e164` continua existindo. Nenhum campo some.

Sem rolagem horizontal (`scrollWidth <= clientWidth + 1`) nas duas rotas, nas três larguras.
