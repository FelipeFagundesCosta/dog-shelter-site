# Quickstart: validar a v1 do Cão Quixote

Guia de verificação, não de implementação. Os comandos assumem o repo em `/home/felipe/Documents/WebDev/dog-shelter-site` na branch `001-site-v1`, com Node 20.19 ou mais novo.

## Pré-requisitos

- Node que satisfaça `engines` (`node -v` → v20.19 ou superior).
- Dependências instaladas (`npm ci`) e Chromium do Playwright (`npx playwright install chromium`).
- Arquivo `.dev.vars` (não commitado), copiado de `.dev.vars.example`, com `PASSWORD_PEPPER` de pelo menos 32 caracteres.
- Migrações aplicadas no D1 local e um admin criado pelo script. Sem isso o painel não tem como nascer.

```bash
npx wrangler d1 migrations apply DB --local --persist-to .wrangler/state
node scripts/seed-admin.mjs --email admin@example.com --nome "Admin Local" --senha "senha-local-123"
```

A senha de exemplo só vale na máquina local.

## Portões

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

`test` é `vitest run` (termina sozinho). `test:e2e` sobe o build com Wrangler no D1 local, roda Playwright (fluxos e axe) e, no fim, Lighthouse mobile em `/`, `/catalogo` e `/contato`.

## Cenários que provam a feature

1. **Contato sem invenção.** Com settings vazios, `/contato` mostra "Ainda não informado" nos cinco dados. Nenhum telefone ou endereço fictício.
2. **Catálogo.** Publicar um livro disponível no painel. `/catalogo` lista capa ou alternativa, título, autor, gênero, conservação, preço em reais e status. Buscar o título sem acento. Filtrar por preço e conservação. Abrir `/catalogo/CQ-0001`.
3. **Reservar.** O link Reservar começa com `https://wa.me/` e o `text` decodificado contém título, autor e código. O status continua disponível. Marcar reservado no painel e abrir a ficha de novo: sem botão Reservar.
4. **Login.** Senha errada e e-mail inexistente mostram ambos "E-mail ou senha inválidos." `/admin/livros` sem cookie volta para `/admin/login`.
5. **Último admin.** Com uma pessoa ativa, desativar a si mesma mostra "Não é possível desativar o último acesso ativo." e o login seguinte ainda entra.
6. **PIX.** Com a chave `teste@example.com`, nome `CAO QUIXOTE` e cidade `SAO PAULO`, o texto do payload na página é o vetor de `contracts/pix.md` e o SVG existe. Não há tag de valor.
7. **Transparência.** Dois itens no mesmo mês: o total exibido é a soma. Mês sem item não aparece.
8. **Acessibilidade.** axe sem violação serious ou critical nas páginas públicas e em `/admin/login`. Um `h1` por página. Foco visível no teclado.
9. **Lighthouse.** As três rotas do script ficam com nota ≥ 90 nos quatro eixos, no perfil mobile, contra o build.

Detalhe de rota, campo e frase: `contracts/http.md`, `contracts/auth.md`, `contracts/pix.md`.
