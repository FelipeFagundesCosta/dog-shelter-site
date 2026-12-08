# Quickstart: CQ-018 cores do cabeçalho

Base: branch `013-cabecalho-cores-cq018`, criada a partir de `012-menu-opcao-i`. Sem `npm install` novo.

## Provar que ainda falta implementar

```bash
npx vitest run tests/unit/cabecalho-cores-cq018.test.ts
npx playwright test tests/e2e/cabecalho-cores-cq018.spec.ts
```

O unitário falha enquanto `.marca-nome` não tiver `color: var(--marinho)`, enquanto faltar `.marca .marca-texto` com fundo transparente, enquanto faltarem os grupos `a.marca:any-link`, `a.btn-faixa-livros:any-link` e `a.btn-faixa-pix:any-link`, e enquanto `#painel-doar` ainda tiver `nome="heart"` no link de doar livros. O e2e falha na cor do título (hoje `rgb(184, 70, 15)`) e na contagem de `svg.icone` dentro de `#painel-doar a[href="/doar-livros"]`.

## O que implementar

Seguir `contracts/cabecalho-cores.md` e `tasks.md`. Não editar os dois arquivos de teste acima.

## Provar que ficou pronto

```bash
npx vitest run tests/unit/cabecalho-cores-cq018.test.ts
npx playwright test tests/e2e/cabecalho-cores-cq018.spec.ts
npm run lint
npm run typecheck
npm run test
npm run build
```

`npm run test:e2e` (suíte inteira, inclui Lighthouse) entra no portão do harness, não neste quickstart mínimo.

Conferir no navegador, com a home já visitada: nome marinho, «Quero doar livros» branco, «Doe via PIX» pêssego, painel sem coração em «Doar livros», coração ainda no botão «Doar». Larguras 1440 e 1024. Em 390 px a faixa continua sem esses botões e o menu mobile continua com o coração em «Quero doar livros».
