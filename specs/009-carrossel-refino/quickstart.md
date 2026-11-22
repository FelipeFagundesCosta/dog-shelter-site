# Quickstart: refino do carrossel

Guia de verificação. Não implementa a feature. Os comandos rodam na raiz do repositório, na branch `009-carrossel-refino`.

## Pré-requisitos

- Node v24 (o ambiente deste ciclo está em v24.22.1). O `package.json` pede `>=20.19.0`.
- Dependências já instaladas (`npm ci` só se `node_modules` faltar). Não há pacote novo.

## Unitário

```bash
npm run test
```

Esperado: `porPagina` nos limiares 390, 767, 768, 1024, 1199, 1200 e 1440; `paginas(8, 3) === 3`; `INTERVALO_DESTAQUE_MS === 6000`; `INTERVALO_FAIXA_MS === 5000`; `INTERVALO_MS === 5000`. O restante da suíte continua passando.

## Pontos de ponta

Com `CI=1` (a suíte sobe o servidor de teste sozinha):

```bash
CI=1 npm run test:e2e
```

Cenários que este refino acrescenta ou reescreve, em `tests/e2e/carrossel-home.spec.ts` e no grito de `tests/e2e/design-fidelity.spec.ts`:

1. Em 1440, 768, 390 e 1024, a caixa de `.carrossel-destaque .destaque-adocao` e a união dos `.carrossel-caes .cao-card` inteiros diferem no máximo 1 px em `left`, `right` e `width`.
2. Nenhum `.cao-card` nem `.livro-card` dessas fileiras ultrapassa o trilho em mais de 1 px. `offsetHeight - clientHeight` de cada trilho é no máximo 1.
3. `getByRole("button", { name: "Anterior" })` (e Próximo, Pausar movimentação, Continuar movimentação) tem contagem 0.
4. `page.clock.install()` antes do `goto`. `fastForward(6000)` troca o nome do cartaz. `fastForward(5000)` avança a fileira e não troca o nome do cartaz.
5. Com o ponteiro sobre `.carrossel-destaque`, `fastForward(6000)` não troca o nome. Com o foco no trilho dessa região, o mesmo.
6. `emulateMedia({ reducedMotion: "reduce" })` antes do `goto`: `fastForward(6000)` não troca o nome e não aumenta `scrollLeft`.
7. No seed de e2e há 4 livros disponíveis. Em 1440 px a estante tem dois botões, "Página 1 de 2" e "Página 2 de 2". Clicar em "Página 2 de 2" move o trilho cerca de uma largura de página, e o único cartão dessa página encosta nas duas bordas. Não afirmar três pontos: o limite de 8 da consulta não se preenche nesse seed.
8. Com todas as marcas de adoção em 0, a home não mostra "Procura um lar" nem "Quero conhecer", e a fileira de cães continua. Com um só adotável, o cartaz existe e não há ponto "Mostrar".
9. Em 390 px, `.megafone-box .marca-texto.grito` tem `font-size` de 24 px. Em 768 px continua 24 px e peso 400. Em 1440 px continua 40 px.
10. Axe sem violação `serious` ou `critical` na home e em `/adocao`.

## Portões

```bash
npm run lint
npm run typecheck
npm run test
npm run build
CI=1 npm run test:e2e
```

O `gates.sh` do pipeline detecta esses scripts. Não criar `.gates`.

## Fora deste quickstart

Não alterar workflows, `wrangler.jsonc` nem segredos. Não fazer push.
