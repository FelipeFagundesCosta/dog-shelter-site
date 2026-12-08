# Quickstart: Cabeçalho Opção I

Guia de verificação. O comportamento está em [spec.md](./spec.md) e as medidas em [contracts/cabecalho.md](./contracts/cabecalho.md).

## Pré-requisitos

- Branch `012-menu-opcao-i`, a partir de `fe2bb09`.
- Node 20.19 ou mais (`node -v` nesta máquina: v24.22.3).
- Dependências já no `package-lock.json`. Não instalar pacote novo.

```bash
cd /home/felipe/Documents/WebDev/dog-shelter-site
npm ci
```

## Testes automáticos

```bash
npm test
npm run lint
npm run typecheck
npm run build
npx playwright test tests/e2e/cabecalho-opcao-i.spec.ts tests/e2e/cabecalho.spec.ts tests/e2e/cq016-publico.spec.ts tests/e2e/design-fidelity.spec.ts
```

Portões completos, os mesmos do orquestrador:

```bash
bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh /home/felipe/Documents/WebDev/dog-shelter-site /tmp/gates-cq017
```

`CI=1`. Sem watch. Se o HEAD avançar depois do último gate, rodar de novo.

## Olhar no navegador

```bash
npm run dev:local
```

Abrir a home.

| Largura | Scroll | O que ver |
| --- | --- | --- |
| 1440 | 0 | Cabeçalho 146 px. Faixa com a frase, ícone do Instagram se o banco local tiver URL, «Doe via PIX» contornado, «Quero doar livros» laranja. Links no centro. Sem «Como doar» no menu. |
| 1440 | além de 80 px | Barra cerca de 56 px grudada no topo. Sem faixa. Um botão «Doar». O título da página não salta. |
| 1024 | 0 | 130 px, recuo 32 px. |
| 1024 | além de 80 px | Barra cerca de 52 px, só a imagem da marca. |
| 390 | 0 | Hambúrguer. Menu fechado ≤ 140 px. Aberto: cinco links, Pix e Quero doar livros. Sem barra horizontal. Rolar: o cabeçalho sobe junto. |

Dropdown: clique, Enter, Espaço, Esc (foco volta ao botão), clique fora, Tab para fora. Itens vão a `/doar` e `/doar-livros`.

Menos movimento no sistema: a troca de estado é imediata.

JavaScript desligado, desktop: os dois botões da faixa continuam visíveis; não existe um «Doar» obrigatório.

`/admin`: o topo do painel é o de antes (Sair, sem este menu).

## Entrega no pipeline (CQ-017b)

A implementação de produção já está nos commits `37c939c` (feat), `f871eab` (test) e `c9a8fb7` (docs) na branch `012-menu-opcao-i`. Ciclos de retomada **não** reimplementam o cabeçalho; conferem critérios, rodam portões e **gravam pelo menos um commit** na branch (o harness do orquestrador conta commits entre o `BASE_SHA` da tarefa e o HEAD; o commit `style: auto-fix formatação/lint (pipeline)` não conta).

No ciclo do implementador, obrigatório:

```bash
bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh \
  /home/felipe/Documents/WebDev/dog-shelter-site \
  /home/felipe/Documents/WebDev/.orquestracao/tarefas/CQ-017b/cicloN/gates-implementador
```

O SHA registrado em `gates-implementador/gates.md` tem de ser o `git rev-parse HEAD` ao final. Se o HEAD avançar depois do gate, rodar de novo. Opcional com interface: `node .../auditar-front.mjs --out .../auditoria-implementador` com `npm run dev:local`. O adendo do ciclo 1 que dispensava commit e e2e **não vale** — prevalece o harness e o prompt do ciclo 2.

## Fora deste quickstart

Não há migração. Não há variável nova. O seed de e2e deixa o Instagram vazio de propósito; ver a decisão 6 em [research.md](./research.md).
