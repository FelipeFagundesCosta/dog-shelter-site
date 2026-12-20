# Quickstart: validar CQ-020

## Pré-requisitos

```bash
cd /home/felipe/Documents/WebDev/dog-shelter-site
git branch --show-current   # 016-ajustes-contato-admin
npm ci
npx playwright install chromium
```

Não rode migration remota. Não use a porta 4400.

## Portões

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

`test:e2e` aplica migrations no estado `.wrangler/e2e-state`, seed e2e e sobe wrangler em `127.0.0.1:4321`.

Falha pré-existente aceita só se for **apenas** `tests/e2e/cabecalho-disposicao-cq019c.spec.ts` na barra rolada a 1024 px (folga < 24 px). Qualquer outra falha reprova.

O `gates.sh` do pipeline ainda marca `e2e` como FAIL enquanto esse caso falhar; os critérios da spec (SC-009) aceitam a exceção isolada. Correção de layout do cabeçalho fica em CQ-019c, não nesta branch.

## Aceitação protegida

```bash
npx playwright test tests/e2e/cq020-contato-instagram.spec.ts tests/e2e/cq020-animais.spec.ts tests/e2e/cq020-admin-animal.spec.ts tests/e2e/cq020-transparencia-autor.spec.ts
npm test -- tests/unit/instagram-url.test.ts
```

## Checagens manuais rápidas

1. `/catalogo/CQ-0001` — botão Instagram, aviso do código, sem `wa.me`.
2. `/contato` — sem Endereço/Horário; WhatsApp presente.
3. `/animais` e `/caes` — 200 e 404.
4. `/admin/animais/novo` — accept restrito, aviso 5 MB.
5. `/transparencia` — Transporte e Hospedagem se lançados.
6. Ficha do livro — autor maior que antes, menor que o título.

## Fora

Push, PR, merge, deploy, `.dev.vars`, workflows, `wrangler.jsonc`.
