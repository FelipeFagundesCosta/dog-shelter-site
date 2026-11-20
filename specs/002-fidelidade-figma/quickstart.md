# Quickstart: conferir a fidelidade visual

Pré-requisito: checkout em `002-fidelidade-figma`, `node_modules` já instalado (não adicionar pacote). Node 20.19 ou mais novo.

## Portões

Na raiz do repositório:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

`test:e2e` sobe o Wrangler sozinho (porta 4321), aplica a suíte Playwright, inclusive `tests/e2e/design-fidelity.spec.ts`, e em seguida o Lighthouse de `/`, `/catalogo` e `/contato`. Cada categoria precisa ficar ≥ 0,90. Não reutilizar um `npm run dev` já aberto na mesma porta enquanto o Playwright sobe o servidor com `CI=1`.

## Olho na home de exemplo (não é a suíte)

Outro terminal, estado local de desenvolvimento (seed de exemplo, não o e2e):

```bash
npm run dev:local
```

Abrir `http://127.0.0.1:4321/` e conferir, contra `design/referencias/A-desktop-home.png`, `A-detalhe-hero.png` e `A-mobile-home.png`:

- Ordem: faixa, navegação, hero, quatro números, estante, como doar, cães, transparência, megafone, rodapé.
- Com o seed de exemplo intacto: 1 livro vendido, R$ 21,00 arrecadados, 3 animais atendidos, 2 castrações pagas.
- Quatro livros disponíveis mais recentes: Cinco Minutos, Memórias de um Sargento de Milícias, A Moreninha, Senhora (todos com "(exemplo)" no nome).
- Três cães: Mel, Thor, Luna. Sem valor em reais inventado.
- Transparência de novembro de 2025, total R$ 680,00, barras 29 / 47 / 8 / 4 / 12 por cento.
- Nenhum "412", "3.480" ou "37" na página.

Estante: `design/referencias/A-desktop-catalogo.png`. Busca `quixote` ainda acha Dom Quixote.

## Menu

DevTools em 390 px de largura: cabeçalho fechado com altura ≤ 140 px, botão com `aria-expanded="false"`. Clique abre. Esc fecha. Em 1440 px o botão não aparece e os cinco links aparecem.

## Auditoria do pipeline

Com `npm run dev:local` no ar:

```bash
node /home/felipe/Documents/WebDev/.orquestracao/pipeline/frontend/auditar-front.mjs --repo . --out /tmp/auditoria
```

## O que não precisa migrar

Nenhum SQL novo. Se quiser ver três cartões de passo na home de desenvolvimento, o seed de exemplo pode ganhar quebras de linha em `doacao_passos`, `doacao_aceitos` e `doacao_recusados`. O seed `scripts/seed-e2e.sql` fica com uma linha cada.
