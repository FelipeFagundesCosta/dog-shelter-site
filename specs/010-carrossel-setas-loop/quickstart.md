# Quickstart: Setas e loop contínuo

Roteiro para provar a feature depois da implementação. Não substitui as contracts.

## Pré-requisitos

- Branch `010-carrossel-setas-loop`, a partir de `cf62603`.
- Dependências já instaladas (`npm ci` se `node_modules` faltar). Sem pacote novo.
- Porta 4321 livre. Se o e2e falhar com `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321`, encerrar só o `wrangler` dessa porta e rodar de novo. Não encerrar o que estiver na 4400.

## Unidade

```bash
npm run test -- tests/unit/carrossel.test.ts
```

Esperado: `vagasEstante(1024) === 3`, `vagasCaes(1024) === 2`, `arcoCurto(0, 2, 4) === 2`, `deslocamentoRepouso(3, 3, 100) === -600`. Os testes de ordem dos cães, trecho, rótulo, 5000/6000 ms e `deveAutomatizar` continuam verdes.

## E2E

```bash
CI=1 npx playwright test tests/e2e/carrossel-home.spec.ts tests/e2e/carrossel-loop.spec.ts
```

O `webServer` do Playwright sobe `wrangler dev` na 4321. Com o seed de e2e:

1. Em 1440, 1024, 768 e 390 há Anterior e Próximo nas três regiões, alvo ≥ 44 px, sem `disabled`, sem cobrir título, preço, Reservar, nome ou botões do cartaz, sem rolagem horizontal.
2. Estante: 3 livros inteiros em 1024 e 1440, 2 em 768, 1 em 390, também quando o primeiro visível é Dom Casmurro.
3. Cães em 1024: 2 cartões. Cartaz alinhado a essa união, ± 1 px.
4. Próximo na última posição da estante diminui `m41` cerca de um passo enquanto `data-fase="animando"`, sem inverter. Ao assentar, o primeiro livro é Vidas Secas (exemplo) e o ponto dele está `aria-current`.
5. Anterior na primeira posição aumenta `m41` um passo e assenta em Dom Casmurro.
6. Cartaz: Próximo leva de Rex a Nina e o seguinte volta a Rex para a frente.
7. `reducedMotion: "reduce"` troca na hora e não arma a troca sozinha.
8. Clone com `inert` e `aria-hidden="true"`, sem `id`, fora do Tab.
9. Sem Pausar movimentação. Hover e foco seguram 5000 ms. Sem JavaScript, `overflow-x: hidden`, um cão inteiro em 390, sem seta.
10. Um só adotável: o cartaz não tem seta nem ponto.

## Portões

```bash
npm run lint && npm run typecheck && npm run test && npm run build
CI=1 npm run test:e2e
```

O `gates.sh` do pipeline repete esses scripts. Axe e Lighthouse já entram em `test:e2e`.

## Fora deste roteiro

Não abrir PR, não dar push, não editar workflow nem `wrangler.jsonc`.
