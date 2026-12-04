# Quickstart: conferir ajustes visuais e adoção

Pré-requisito: branch `004-ajustes-visuais-adocao`, `node_modules` já instalado. Não adicionar pacote. Node 18 ou mais novo (neste ambiente, v24).

## Portões

Na raiz do repositório, com `CI=1` se for rodar como o harness:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

`test:e2e` sobe Wrangler em `http://127.0.0.1:4321`, aplica as migrações (incluindo `0003`) e o seed da suíte, roda o Playwright e o Lighthouse. Se aparecer `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321` no meio da suíte, liberar a porta 4321 e rodar de novo. Não baixar o limiar de 90.

Não reutilizar um `astro dev` já aberto nessa porta com `CI=1`.

## Olho no exemplo longo

Outro terminal, depois de `npm run db:migrate:local` e `npm run seed:exemplo` se o estado local for antigo:

```bash
npm run dev:local
```

Abrir `http://127.0.0.1:4321/` e conferir:

- Quatro cartões: 1 livro vendido, R$ 21,00, 3 animais atendidos, 1 animal para adoção. Sem a frase "castrações pagas".
- Mel tem a etiqueta "Disponível para adoção". Thor e Luna não. Bidu não aparece.
- Marca-texto do hero ainda contém "castração".
- Em 1440 px, "Doe via PIX", o ícone e `@caoquixote.exemplo` na mesma linha. Vão de cerca de 56 px entre a marca e "A estante".
- Fio do hero no centro do vão, sem o azul por cima.
- Caixas "A gente aceita" e "Não dá pra aceitar" do mesmo tamanho, na home e em `/doar-livros`, de 768 px em diante.
- "Ver a estante" com texto branco, também depois de visitar `/catalogo`.
- Transparência: a barra que esta feature deixou como "Castração" passa a "Gastos médicos" na feature 005. Esta linha não manda restaurar o rótulo antigo.

## Painel

Entrar com o bypass local que a suíte já usa (não imprimir `.dev.vars`). Em `/admin/caes/novo`, a caixa "Disponível para adoção" nasce desmarcada. Gravar um cão sem ela e confirmar que o público não mostra etiqueta. Editar, marcar, gravar e ver a etiqueta. Desmarcar e ver sumir.

## O que não conferir como regressão

Ícones `data:` bloqueados (filtro, ordenação, X de erro) e o visto do PIX antes do clique continuam de fora.
