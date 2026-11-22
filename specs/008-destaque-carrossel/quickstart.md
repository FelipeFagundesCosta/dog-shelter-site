# Quickstart: validar o destaque e os carrosséis

Não é implementação. Confere o contrato em [home.md](./contracts/home.md), [carrossel.md](./contracts/carrossel.md) e [visual.md](./contracts/visual.md).

## Pré-requisitos

Na raiz do repo, com as dependências já instaladas (`npm ci` se `node_modules` não existir):

```bash
npm run test
npm run typecheck
npm run lint
npm run build
```

E2e (sobe build, aplica `scripts/seed-e2e.sql` em `.wrangler/e2e-state` e usa a porta 4321):

```bash
CI=1 npm run test:e2e
```

Se a suíte cair com `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321` no meio, liberar a porta 4321 e rodar de novo. Não tratar esse flake como defeito do carrossel.

Não imprimir `.dev.vars`.

## O que olhar na home

Com o seed de e2e, em `http://127.0.0.1:4321/` (o Playwright sobe sozinho no `CI=1`):

1. Não há heading "Disponíveis para adoção" na home. Em `/adocao` o `h1` continua esse texto.
2. Dentro de "Cães que estamos ajudando", o cartaz mostra Rex (exemplo), a fita "Procura um lar", "Destaque para adoção", o link "Quero conhecer Rex (exemplo)" para `/caes/rex-e2e00001` e "Ver os 2 para adoção" para `/adocao`.
3. Não há texto Fêmea, Porte, Castrada ou Vacinada.
4. A fileira "Todos os cães ajudados" está na ordem Rex, Nina, Thor, Luna. Rex e Nina têm a etiqueta. Thor e Luna não. Oculto não aparece.
5. `page.clock.install()` antes do `goto`, depois `fastForward(5000)`, o cartaz passa a Nina e o `scrollLeft` do trilho do cartaz é maior que 0.
6. Com o ponteiro sobre a região, o mesmo avanço de relógio não troca o nome.
7. Com `reducedMotion: "reduce"` antes do `goto`, o avanço de relógio não troca o nome e não aumenta `scrollLeft`.
8. "Na estante agora" tem setas, pontos, "Ver estante completa" para `/catalogo`, e as linhas dos cartões alinhadas a 1 px.
9. Contexto com JavaScript desligado: a fileira de cães tem `overflow-x` `auto` ou `scroll` e `scroll-snap-type` contendo `x`. As setas não estão visíveis. O link do cartaz está no HTML.
10. Axe na home e em `/adocao` sem violação `serious` ou `critical`.

Larguras: 1440×900, 768×1024, 390×844.
