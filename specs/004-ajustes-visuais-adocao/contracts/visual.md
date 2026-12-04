# Contrato visual

Medidas que o implementador aplica em `src/styles/global.css` e que o teste confere. Tokens só de `design/design-spec.md` / `:root`. Sem `style=""`.

## Botões

Seletores com especificidade maior que `a:visited` (0,1,1). Um bloco por família, cobrindo link e `button`, nos estados `:any-link`, `:hover`, `:focus`, `:focus-visible`, `:active`.

| Família | Texto | Fundo em repouso | Fundo no hover |
| --- | --- | --- | --- |
| `.btn-prim` (inclui `.nav-cta`) | `var(--branco)` | `var(--laranja)` | `var(--laranja-escuro)` |
| `.btn-marinho` | `var(--branco)` | `var(--marinho)` | `var(--painel)` |
| `.btn-fantasma` | `var(--marinho)` | transparente | `var(--papel)` |
| `.btn-perigo` | `var(--laranja-tinta)` | transparente | `var(--papel)` |

Anel: `.btn-marinho:focus-visible` usa `outline: 3px solid var(--pessego)` e `outline-offset: 2px`. Os outros botões herdam o anel marinho de 3 px. Não zerar `outline`.

`.btn:active` pode continuar com `translateY(1px)`. Não muda cor de texto.

## Caixas

`.caixa-aceita` e `.caixa-recusa`: `margin: 0`. Espaço no `.par-caixas { gap: 28px; align-items: stretch; }`. Filhos com `height: 100%`.

`/doar-livros` embrulha as duas seções no mesmo `div.par-caixas` que a home já usa. De 768 px em diante, duas colunas `1fr 1fr`. Abaixo, uma coluna.

Cores internas não mudam: título pêssego na caixa marinho; título laranja na caixa com borda.

## Cartão de livro

Só em `@media (min-width: 768px)`:

- `.livro-card` com `height: 100%`
- o miolo (último `div` filho, que já recebe `corpo-linha` na variante linha) em `display: flex; flex-direction: column; flex: 1`
- `.livro-card .fio-card { margin-top: auto; }`

Não aplicar isso dentro do `@media (max-width: 767px)` que põe o cartão em linha. Não cortar `.titulo-livro`.

## Hero

Em `@media (min-width: 1200px)`, substituir as colunas de `.hero-grade` por:

`minmax(280px, 520px) 80px minmax(0, 1fr)`

e `gap: 0`. `.hero-fio-vertical`: `justify-self: center; width: 2px; margin: 0; background: var(--marinho)`. `.hero-painel`: `overflow: hidden; min-width: 0` nessa faixa, sem tirar o padding de 24 px nem a imagem de 430×548.

Abaixo de 1200 px, `.hero-fio-vertical` continua sem ser desenhado.

## Faixa e navegação

Em `@media (min-width: 1024px)`:

- `.faixa-topo-extra a { display: inline-flex; align-items: center; gap: 8px; }`
- `#menu-principal { margin-left: 44px; }` (o `gap: 12px` de `.barra-nav` completa 56 px até "A estante")

Não pôr `margin-left` na nav abaixo de 1024 px. Não mudar `#botao-menu`, `aria-expanded` nem o teto de 140 px.

## Etiqueta

```css
.tag-adocao {
  background: var(--pessego);
  color: var(--marinho);
}
```

O resto vem de `.tag` (Nunito 800, 0.75 rem, caixa-alta, padding 5×11, pílula). No cartão, a etiqueta fica ao lado do nome, fora do link. Na ficha, fora do `h1`.

## Emenda da design-spec

Acrescentar em `design/design-spec.md`, numa seção curta "Emenda 2026-11-21", sem alterar PNG:

- Quarto cartão: "animais para adoção" / "disponíveis", no lugar de "castrações pagas" do cartaz. A categoria de gasto permanece nas barras. Superado pela feature 005 só o rótulo: deixa de ser "Castração" e passa a "Gastos médicos".
- Etiqueta "Disponível para adoção": pílula pêssego/marinho, 12 px.
- Texto de botão primário e marinho: branco em todos os estados. Fantasma: marinho. Anel pêssego no botão marinho.
- Caixas aceita/recusa: mesma largura e, de 768 px em diante, mesma altura, na home e em `/doar-livros`.
- Fio do hero: centro de um vão de 80 px, não coberto pelo painel.
- Faixa: "Doe via PIX", ícone e arroba na mesma linha, de 1024 px em diante.
- Navegação: 56 px entre a marca e "A estante", de 1024 px em diante.

`design/frontend.json` e os PNG não mudam. O cartaz original continua a fonte histórica; esta emenda prevalece nos pontos acima.
