# Quickstart: verificar a UX do painel

Pré-requisito: checkout em `007-admin-ux`, dependências já instaladas (`npm ci` se `node_modules` não existir). Não imprimir `.dev.vars` nem o e-mail do bypass. Não subir servidor à mão na porta 4321 enquanto `CI=1`: o Playwright sobe o dele.

## Unidade

```bash
npm run test -- tests/unit/resumo-painel.test.ts
```

Esperado: as três SQL são `COUNT(*)` das tabelas `livros`, `caes` e `transparencia_itens`, sem `WHERE`. `numeroResumo(null)` é 0, `numeroResumo(4)` é 4, `numeroResumo("3")` é 3, `numeroResumo("x")` é 0.

## Ponta a ponta

```bash
npm run test:e2e -- tests/e2e/admin-ux.spec.ts tests/e2e/design-fidelity.spec.ts tests/e2e/admin-sair.spec.ts
```

O `npm run test:e2e` completo (com Lighthouse) é o que o portão roda. Este recorte cobre a feature e as regressões da pílula e do Sair.

Entrar no painel é `page.goto("/admin")` sem o cabeçalho `x-cq-ignorar-bypass`, como `tests/e2e/admin-livros.spec.ts`. Não colar o e-mail de bypass no teste.

Esperado no seed da suíte:

- `/admin`: frase "Resumo do que está cadastrado.", números 4, 4 e 3, nenhum link no `main`.
- `/admin/livros/e2e-l1` e `/admin/caes/c1`: caixa de 16 a 24 px, rótulo na mesma linha, pílula "Escolher arquivo", `setInputFiles` funciona, nome aparece depois.
- `/admin/transparencia`: Incluir a ≥ 16 px de `#valor`; Excluir compacto (14 px, padding vertical 6 px) com ≥ 12 px até o próximo.
- `/admin/configuracoes`: ≥ 32 px de `#horario` até o título PIX, com borda superior de 1 px marinho. Contato sem essa borda.
- `admin-sair.spec.ts` continua verde. O teste "pilula de arquivo no painel admin" continua verde.

Se o servidor da suíte recusar conexão em `127.0.0.1:4321`, liberar a porta e rodar de novo. Não tratar esse erro como falha da feature.

## Acessibilidade

O spec de `tests/e2e/admin-ux.spec.ts` roda axe em `/admin`, `/admin/livros/e2e-l1`, `/admin/caes/c1`, `/admin/transparencia` e `/admin/configuracoes`. Zero violações `serious` ou `critical`.

## Olho (opcional, com `npm run dev:local`)

Abrir as cinco rotas em 1440, 768 e 390. Comparar com as capturas em `pipeline/entrada/CQ-009-refs/` e com a emenda em `contracts/visual.md`. As capturas mostram o defeito; a emenda mostra o certo.
