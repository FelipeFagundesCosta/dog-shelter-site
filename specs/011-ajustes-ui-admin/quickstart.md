# Quickstart: CQ-016

Validação local na branch `011-ajustes-ui-admin`. Não instala pacote novo. Não edita `package.json`.

## Pré-requisitos

Node já presente (v24 neste ambiente; o projeto pede `>=20.19.0`). Dependências já instaladas (`node_modules`). Se faltar: `npm ci` na raiz, sem mudar o lockfile.

## Unidade

```bash
npm run test -- tests/unit/csrf.test.ts tests/unit/sair.test.ts tests/unit/sql-settings.test.ts tests/unit/bypass.test.ts tests/unit/faixa-nav.test.ts
```

Esperado: todos verdes. `bypass` continua recusando `preview`. `faixa-nav` continua achando `inline-flex` e `margin-left: 44px`.

## Ponta a ponta

O `test:e2e` sobe `wrangler dev` em `http://127.0.0.1:4321` sozinho. Não subir outro na mesma porta.

```bash
npm run test:e2e -- tests/e2e/cq016-publico.spec.ts tests/e2e/cq016-admin.spec.ts tests/e2e/admin-sair.spec.ts tests/e2e/admin-ux.spec.ts tests/e2e/admin-livros.spec.ts
```

O script completo (`npm run test:e2e` sem filtro) também roda o Lighthouse e o resto da suíte. É o portão. Esperado: verde, incluindo os specs de carrossel que já existiam.

## O que observar à mão se o e2e do host `lan.cq.test` falhar

Abrir o preview local pelo IP da rede (o `wrangler dev` que o Felipe usa na porta 4400, ambiente local). Entrar no painel, salvar Configurações sem editar, e sair. Sucesso é voltar a Configurações e, no Sair, cair em `/` sem "Invalid Host header". Não colar cookie nem `.dev.vars` no log.

## Evidências visuais

Salvar PNG em `/home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-016/ciclo1/evidencias/` (fora do git do site):

- cabeçalho em 1440 depois de rolar, com o Pix no menu
- cards de `/doar-livros` em 1440
- topo de `/transparencia` em 1440
- admin Equipe e admin Transparência em 1440
- Configurações depois de salvar
- a home depois de Sair
- a página 403

## Portões

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

`CI=1`. Sem watch. Qualquer falha reprova.
