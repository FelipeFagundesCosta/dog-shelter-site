# Quickstart: provar o botão «Ir para a estante»

## Pré-requisitos

- Branch `014-botao-estante`, checkout único em `/home/felipe/Documents/WebDev/dog-shelter-site`.
- Node v24 já instalado. Dependências já no `package-lock.json`. Se `node_modules` faltar: `npm ci`.
- Não é preciso pacote novo.

## Prova automática

O alvo é o spec protegido (não editar):

```bash
npx playwright test tests/e2e/botao-estante-cq019.spec.ts
```

Ele sobe o wrangler de e2e na porta 4321 se ainda não houver servidor. Resultado esperado depois da implementação: todos os testes desse arquivo verdes.

Regressão que não pode afrouxar:

```bash
npx vitest run tests/unit/cabecalho-cores-cq018.test.ts tests/unit/botoes-contraste.test.ts tests/unit/faixa-nav.test.ts
npx playwright test tests/e2e/cabecalho-cores-cq018.spec.ts
```

Os specs antigos do menu (`tests/e2e/cabecalho-opcao-i.spec.ts`, `tests/e2e/design-fidelity.spec.ts`) só passam depois de atualizados para o botão novo. Não apague casos; troque «A estante» por «Ir para a estante» e o fundo pêssego da página atual pelo risco marinho de 2 px.

Portões, no repo:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

`npm run test:e2e` é o conjunto inteiro, incluindo Lighthouse. Rode ao menos o spec novo e os de regressão do cabeçalho antes de encerrar. O orquestrador roda `gates.sh` depois.

## Prova no navegador

Com `npm run dev:local` (ou o wrangler que o Playwright sobe):

1. Home a 1440 e 1024, sem rolar: quatro links no centro; «Ir para a estante» à direita; livro depois do texto; barra 146 px e 130 px.
2. `/catalogo` e `/catalogo/CQ-0001`: botão laranja igual ao de `/adocao`, com risco marinho de 2 px, barra na mesma altura.
3. `/adocao`: «Adoção» com o mesmo risco, sem fundo pêssego.
4. Rolar (scroll 120) a 1440 e a 1024: barra 56 px e 52 px, topo entre 0 e 1 px, botão à esquerda de «Doar», os dois com 36 px. Abrir «Doar» e fechar com Esc.
5. 1024, 1100, 1280, 1440, topo e rolado: uma linha, sem rolagem horizontal.
6. 390 px: menu abre com o botão primeiro e «Quero doar livros» por último; Esc fecha; sem rolagem horizontal.
7. No DevTools, no botão a 1440: `font-size` 19 px, `font-weight` 800, fundo `rgb(211, 80, 19)`, texto `rgb(255, 255, 255)`. Anotar esses três números na emenda do `design/design-spec.md`.

## O que não prova esta feature

Carrossel, admin, Pix, bordas de «Como doar» e a cor do nome «Cão Quixote» não são o assunto. Eles só não podem regredir. A cor do nome se prova com o spec da CQ-018, que continua igual.
