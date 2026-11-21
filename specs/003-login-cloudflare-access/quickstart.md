# Quickstart: conferir o acesso da equipe

Guia de verificação. A implementação está nas tasks. Não há senha para anotar.

## Variáveis locais

Copiar `.dev.vars.example` para `.dev.vars` (arquivo gitignored). Para o computador de desenvolvimento, o mínimo que abre o painel sem o portão real:

```text
ACCESS_TEAM_DOMAIN=
ACCESS_AUD=
ACCESS_DEV_BYPASS_EMAIL=dev-admin@test.local
```

`ACCESS_TEAM_DOMAIN` e `ACCESS_AUD` ficam vazios até o Felipe ter o time e a tag AUD. Não são segredos. Em preview e produção ele configura os dois; esta feature não escreve isso no `wrangler.jsonc`. O bypass só funciona com `AMBIENTE=local`, que o `wrangler.jsonc` já define no topo. Não editar esse arquivo.

## Primeira pessoa (uma vez por ambiente)

Local, estado em `.wrangler/state`:

```bash
npx wrangler d1 migrations apply DB --local --persist-to .wrangler/state
npx wrangler d1 execute DB --local --persist-to .wrangler/state --file scripts/seed-admin.sql
```

O SQL usa `INSERT OR IGNORE` e o e-mail `dev-admin@test.local`, o mesmo do exemplo acima. Rodar de novo não duplica.

Preview ou produção (o Felipe, com `wrangler` já autenticado; trocar o arquivo se o e-mail real for outro — não commitar e-mail pessoal no lugar do exemplo):

```bash
npx wrangler d1 migrations apply DB --remote --env preview
npx wrangler d1 execute DB --remote --env preview --file scripts/seed-admin.sql
```

O mesmo com `--env production` no ambiente de produção. Não há página `/admin/setup`.

## Subir e olhar

```bash
npm run dev:local
```

- `http://127.0.0.1:4321/admin` abre o painel e mostra `dev-admin@test.local` no topo.
- O link Sair tem `href` `/cdn-cgi/access/logout`. No `wrangler dev` esse endereço não é o Access de verdade.
- Sem o bypass (ou com o cabeçalho `x-cq-ignorar-bypass: 1`), `/admin` responde 403 e a frase "Não foi possível confirmar o seu acesso."
- Com bypass apontando para um e-mail que não está na tabela, a frase é "Esta conta Google não está autorizada a usar o painel."

## Testes

```bash
npm test
npm run test:e2e
```

`npm run test:e2e` recria `.dev.vars` do e2e com `ACCESS_DEV_BYPASS_EMAIL=e2e-admin@test.local` e restaura o arquivo anterior no teardown, como a suíte já faz hoje.

Portões, na ordem que o harness usa:

```bash
bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh . /tmp/gates-003
```
