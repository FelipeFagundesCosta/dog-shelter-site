# Contrato: miolo de `/admin`

Arquivo: `src/pages/admin/index.astro`. A barra continua em `src/layouts/Admin.astro` e não muda.

## O que sai

- O elemento `ul.atalhos` e os seis links do miolo (Livros, Cães, Transparência, Configurações, Equipe, Histórico).
- O `<style>` scoped dessa página que só servia a `.atalhos`.

## O que fica no `main`

Um `h1` com o texto `Painel`.

Um parágrafo com a classe `resumo-ola` e o texto exato `Resumo do que está cadastrado.`

Uma `div.resumo-grade` com exatamente três `article.resumo-cartao`, nesta ordem:

| `data-resumo` | Número | Legenda (texto exato) |
| --- | --- | --- |
| `livros` | `numeroResumo` de `SQL_RESUMO_LIVROS` | livros cadastrados |
| `caes` | `numeroResumo` de `SQL_RESUMO_CAES` | cães cadastrados |
| `lancamentos` | `numeroResumo` de `SQL_RESUMO_LANCAMENTOS` | lançamentos |

O número fica num `p.resumo-numero`. A legenda fica num `p.resumo-legenda`. Nenhum cartão é `<a>`. O `main` não contém link.

## Visual (só tokens já existentes)

- `.resumo-grade`: grade, 1 coluna, `gap: 16px`. De 768 px em diante, 3 colunas iguais.
- `.resumo-cartao`: fundo `var(--creme-claro)`, borda `2px solid var(--marinho)`, `border-radius: 18px`, padding `16px` abaixo de 768 e `24px` de 768 em diante. Sem sombra e sem gradiente.
- `.resumo-numero`: `var(--fonte-titulo)`, `var(--laranja)`, `line-height: 1`, `2rem` abaixo de 768 e `2.5rem` de 768 em diante.
- `.resumo-legenda`: `var(--fonte-texto)`, peso 700, `1.125rem`, `var(--marinho)`.
- `.resumo-ola`: `var(--fonte-texto)`, `1.125rem`, `var(--marinho)`.

## O que o teste enxerga

Com o seed da suíte, os três `[data-resumo]` mostram `4`, `4` e `3`. Em 1440, 768 e 390 px, `main a` tem contagem 0, `ul.atalhos` tem contagem 0, o `h1` é `Painel`, e `documentElement.scrollWidth <= clientWidth + 1`. A barra desktop (`.admin-nav-desktop`) em 1440 px continua com os hrefs `/admin/livros`, `/admin/caes`, `/admin/transparencia`, `/admin/equipe`, `/admin/configuracoes`, `/admin/historico`, nessa ordem.
