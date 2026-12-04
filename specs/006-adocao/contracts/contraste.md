# Contrato: contraste do Sair e dos botões do painel

## Causa

Em `src/styles/global.css`, `a.btn-fantasma:any-link` (e os estados hover, focus, focus-visible e active) define `color: var(--marinho)`. Essa regra vence `.admin-topo-marinho .btn-fantasma`, que tentava `color: var(--pessego)`, porque tem um elemento a mais na especificidade. A barra `.admin-topo-marinho` tem `background: var(--marinho)`. O texto de Sair fica `#0F2A48` sobre `#0F2A48`.

O hover `.admin-topo-marinho .btn-fantasma:hover` pinta `background: var(--painel)`. Com o texto ainda marinho, o contraste é 1,15:1.

## Correção

Acrescentar, depois do bloco genérico do fantasma, um bloco que vença `a.btn-fantasma:any-link` só na barra:

```css
.admin-topo-marinho a.btn-fantasma:any-link,
.admin-topo-marinho a.btn-fantasma:any-link:hover,
.admin-topo-marinho a.btn-fantasma:any-link:focus,
.admin-topo-marinho a.btn-fantasma:any-link:focus-visible,
.admin-topo-marinho a.btn-fantasma:any-link:active,
.admin-topo-marinho a.btn-fantasma:visited {
  color: var(--pessego);
  border-color: var(--pessego);
  background: transparent;
}

.admin-topo-marinho a.btn-fantasma:any-link:hover,
.admin-topo-marinho a.btn-fantasma:any-link:active {
  background: var(--painel);
  color: var(--pessego);
  border-color: var(--pessego);
}
```

Não remover o bloco genérico `a.btn-fantasma:any-link` com `color: var(--marinho)`. Os fantasmas sobre creme (Como doar, Cancelar, Reativar) continuam marinho.

Manter `.admin-topo-marinho :focus-visible { outline: 3px solid var(--pessego); outline-offset: 2px; }`.

Não mudar o markup de `src/layouts/Admin.astro` além do que for estritamente necessário. O link continua:

```html
<a class="btn btn-fantasma" href="/cdn-cgi/access/logout">Sair</a>
```

## Contraste esperado

Texto Nunito 800 de 16 px é texto normal. O piso é 4,5:1.

| Texto | Fundo | Razão |
| --- | --- | --- |
| `#F8CE99` pêssego | `#0F2A48` marinho (repouso, foco, visitado) | 9,88:1 |
| `#F8CE99` pêssego | `#16335C` painel (hover e ativo) | 8,59:1 |

Não usar marinho, painel nem boina como cor do texto desse botão. Não usar pêssego como fundo do botão.

## Auditoria dos outros botões

Em `tests/e2e/admin-sair.spec.ts`, em 1440, 768 e 390 px, depois de `goto /admin` como os outros testes do painel:

Rotas: `/admin`, `/admin/livros`, `/admin/livros/novo`, `/admin/caes`, `/admin/caes/novo`, `/admin/transparencia`, `/admin/equipe`, `/admin/configuracoes`, `/admin/historico`.

Para cada `a.btn, button.btn` visível:

- Ler `color` e o fundo efetivo (o `backgroundColor` do próprio elemento se não for transparente; senão, o do ancestral visível).
- Calcular a razão WCAG. Tem de ser ≥ 4,5.
- Repetir depois de `hover()` e de `focus()`.
- O estado ativo pode ser lido forçando a pseudoclasse no CSS já coberto pelo bloco acima; no Playwright, `hover` + checagem do bloco CSS basta para o Sair, e o unitário garante `:active` no seletor.

Sair, em especial: o texto computado é `rgb(248, 206, 153)` sobre a barra, o `href` é `/cdn-cgi/access/logout`, e o `outline` no foco não é `none`.

Se algum outro botão falhar a razão, corrigir com token existente (`--branco`, `--marinho`, `--pessego`, `--laranja-tinta`, `--creme`) sem inventar cor. Não trocar botão que já passa. Não reabrir o branco a 19 px dos botões primário e marinho.

## Unitário

Em `tests/unit/botoes-contraste.test.ts`, além das asserções atuais:

- O seletor `.admin-topo-marinho a.btn-fantasma:any-link` existe e o trecho contém `color: var(--pessego)`.
- O mesmo bloco cita `:active` e `:visited`.
- `a.btn-fantasma:any-link` genérico continua com `color: var(--marinho)`.

Não afirmar que todo fantasma é pêssego.
