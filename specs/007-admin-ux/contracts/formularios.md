# Contrato: caixas e arquivo no painel

Vale para estes arquivos, e só eles têm checkbox ou arquivo no painel hoje:

- `src/pages/admin/livros/novo.astro` (rótulo da pílula vizinha: `Capa`; id `capa`)
- `src/pages/admin/livros/[id].astro` (`Nova capa`; id `capa`)
- `src/pages/admin/caes/novo.astro` (`Foto`; id `foto`)
- `src/pages/admin/caes/[id].astro` (`Nova foto`; id `foto`)

## Caixa

Tirar `class="campo"` do checkbox. Colocar `class="caixa-marcar"`. Não mudar `id`, `name`, `value`, `checked` nem o texto do rótulo.

| Página | Controle | id | name | value |
| --- | --- | --- | --- | --- |
| livro novo e livro `[id]` | Publicado | `publicado` | `publicado` | `1` |
| cão novo e cão `[id]` | Publicado | (não tem; não criar) | `publicado` | `1` |
| cão novo e cão `[id]` | Disponível para adoção | (não tem; não criar) | `disponivel_para_adocao` | `1` |

O rótulo continua o `<label>` que já envolve o input (no livro, `for="publicado"` permanece).

CSS em `src/styles/global.css`, sem `data:`:

```css
form label:has(> input.caixa-marcar) {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: auto;
  max-width: 100%;
}

input[type="checkbox"].caixa-marcar {
  appearance: auto;
  accent-color: var(--marinho);
  width: 20px;
  height: 20px;
  min-width: 20px;
  margin: 0;
  padding: 0;
  flex: 0 0 20px;
}
```

A regra `.campo` / `input.campo` que zera `appearance` e força `width: 100%` passa a usar `:not([type="checkbox"])`. O mesmo vale para o `:focus` dessa regra, se o seletor ainda puder alcançar um checkbox.

Em `src/pages/admin/livros/novo.astro`, o estilo scoped deixa de ser `input, select`. Passa a ser `input:not([type="checkbox"]):not([type="file"]), select`. No mesmo `<style>`, além de `form label { display: block }`, acrescentar a regra `form label:has(> input.caixa-marcar)` com `display: inline-flex`, `align-items: center`, `gap: 8px` e `width: auto`. Essa página é a única com `form label { display: block }` scoped; a regra no mesmo bloco não depende de vencer o CSS global. O bloco `form label.arquivo-acao` com `margin-top: 0` permanece.

## Arquivo

Não mudar o input nem a pílula:

- input continua `class="campo"`, `type="file"`, com o `id`, o `name` e o `accept` atuais (`capa` aceita `image/jpeg,image/png,image/webp`; `foto` aceita `image/*`).
- a pílula continua `<label class="btn btn-marinho arquivo-acao" for="...">Escolher arquivo</label>`.
- `label.arquivo-acao` continua com `margin-top: 0`.

Dentro de `.arquivo`, depois da pílula, um `<span class="arquivo-nome" aria-live="polite"></span>` vazio no HTML.

`.arquivo { margin-top: 12px; }` para a folga até o rótulo maiúsculo. Não pôr `margin-top` na pílula.

`src/scripts/arquivo-nome.ts` escuta `change` em `input[type="file"].campo` e copia `files[0].name` para o `.arquivo-nome` do pai, via `textContent`. Sem arquivo, o texto volta a vazio. Sem `innerHTML`. Sem as frases "Nenhum arquivo escolhido", "No file chosen" e "Choose File".

`src/layouts/Admin.astro` ganha um `<script>` processado que importa esse módulo (`import "../scripts/arquivo-nome.ts"`). Sem `is:inline`. Não alterar o link Sair.

## Prévia (só na edição)

Em `livros/[id].astro` e `caes/[id].astro`, antes do `.arquivo`:

- Ler `Astro.locals.runtime.env.R2_PUBLIC_BASE_URL`.
- Se a base for string não vazia e a chave (`capa_chave` ou `foto_chave`) for string não vazia, `urlPublica(base, chave)` de `src/lib/midia.ts`.
- `<img class="arquivo-previa" src={url} alt="Capa atual de {titulo}">` ou `alt="Foto atual de {nome}"`, `width="72"` `height="96"`.
- CSS: `max-width` e `max-height` 96 px, `object-fit: contain`, borda `1.5px solid var(--marinho)`, `border-radius: 8px`.
- Sem base ou sem chave: não renderizar o `img`.

## Folga até Salvar e Excluir

```css
.admin-corpo form:has(input[type="checkbox"]) > button.btn-prim,
.admin-corpo form:has(input[type="checkbox"]) + p {
  margin-top: 16px;
}
```

Isso não alcança o Incluir da transparência nem o Salvar das configurações (esses forms não têm checkbox).

## O que o teste enxerga

- A caixa de `publicado` mede entre 16 e 24 px de largura e de altura.
- O `label` que a contém tem altura ≤ 40 px (rótulo na mesma linha, não uma barra com o texto embaixo).
- A pílula continua passando o teste já existente em `tests/e2e/design-fidelity.spec.ts`.
- A distância da base do `label[for="capa"]` que não é `.arquivo-acao` até o topo da pílula é ≥ 8 px.
- `setInputFiles("#capa", "tests/fixtures/capa.png")` deixa `files.length === 1`, e o `.arquivo-nome` passa a ter texto (o nome do arquivo). Antes do `setInputFiles`, o `body` não contém as três frases proibidas.
- Em `/admin/livros/e2e-l1` e `/admin/caes/c1` não há `img` quebrada. Como o seed e2e não tem chave, `img.arquivo-previa` tem contagem 0.
- Entre a pílula e Salvar, e entre Salvar e o link Excluir na edição, a folga visual é ≥ 16 px.
