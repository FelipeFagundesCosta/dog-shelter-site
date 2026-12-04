# Research: Login via Cloudflare Access

## 1. Onde a prova chega e como ela é assinada

- **Decision**: Ler só o cabeçalho `Cf-Access-Jwt-Assertion`. Verificar RS256 com a JWK cujo `kid` está em `keys` de `https://<hostname>/cdn-cgi/access/certs`. Exigir `iss === https://<hostname>`, `aud` contendo `ACCESS_AUD`, `exp` e `nbf` com folga de 60 s, e `type === "app"`. O e-mail vem do claim `email`.
- **Rationale**: A documentação do Access diz para validar esse cabeçalho em vez do cookie `CF_Authorization`, porque o cookie não é garantido. O exemplo de token de aplicação traz `aud` como lista, `email`, `exp`, `nbf`, `iss` com `https://` e `type: "app"`. A arquitetura de borda manda não buscar chaves numa URL tirada do próprio token.
- **Alternatives considered**: Confiar no cookie `CF_Authorization` (a própria doc desaconselha). Aceitar qualquer `iss` que termine em `cloudflareaccess.com` (permitiria prova de outro time). Usar só `public_cert` (a doc avisa que um cache velho entrega chave vencida).

Fonte: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/ e https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/application-token/ e https://developers.cloudflare.com/reference-architecture/design-guides/identity-gated-edge/

## 2. Não usar `ctx.access` nem a biblioteca `jose`

- **Decision**: Implementar a verificação com WebCrypto no middleware Astro. Não adicionar dependência.
- **Rationale**: O exemplo oficial em Worker importa `jose` e, quando o Access está na frente, sugere `ctx.access`. As duas saídas foram recusadas. `wrangler.jsonc` deste repositório declara `assets.directory` e o binding `ASSETS`. A doc de Workers diz que o roteador interno de assets estáticos não repassa `ctx.access` ao Worker do usuário; o cabeçalho JWT continua completo. `jose` é dependência nova, e o enunciado pede WebCrypto e nada pesado. A amostra oficial ainda devolve `error.message` no 403; esta feature não copia isso.
- **Alternatives considered**: `ctx.access.getIdentity()` (indisponível com assets estáticos, e ausente no `wrangler dev` sem Access). Pacote `jose` (peso e dependência a mais para uma verificação RS256).

Fonte: https://developers.cloudflare.com/workers/configuration/cloudflare-access/ (seção `ctx.access` limitations) e o `assets` em `wrangler.jsonc`.

## 3. Cabe em 10 ms de CPU

- **Decision**: Uma `verify` RS256 por visita, chaves em cache, uma leitura D1 do membro. Sem KDF, sem laço de hash, sem aumentar `cpu_ms`.
- **Rationale**: No plano Free o limite é 10 ms de CPU por visita HTTP. Espera de `fetch` e de consulta ao banco não entra na conta. O PBKDF2 de 40.000 iterações é CPU pura e é o motivo da troca. A rotação da chave do Access é cerca de 6 semanas, com a chave anterior válida por 7 dias: cache de 1 hora, com nova busca se o `kid` não estiver no cache, e reuso de cache de até 7 dias se a rede falhar.
- **Alternatives considered**: Subir `limits.cpu_ms` (proibido: mexe em `wrangler.jsonc` e só existe no plano pago). Cache eterno da chave (quebra na rotação). Buscar as chaves em toda visita (funciona, mas gasta uma subrequisição sem necessidade; o limite Free é 50 subrequests, ainda assim o cache é o caminho simples).

Fonte: https://developers.cloudflare.com/workers/platform/limits/ (tabela Workers Free, CPU time).

## 4. Formato da variável do time

- **Decision**: `ACCESS_TEAM_DOMAIN` guarda o hostname, sem esquema. O código recusa valor que não seja um hostname terminado em `.cloudflareaccess.com`.
- **Rationale**: O enunciado escreve a URL como `https://<ACCESS_TEAM_DOMAIN>/cdn-cgi/access/certs`. A doc chama de team domain a URL inteira `https://<time>.cloudflareaccess.com` e usa essa URL como `iss`. Guardar só o hostname e prefixar `https://` atende os dois textos e impede `https://https://...`. Restringir o sufixo impede que um valor errado faça o Worker buscar chaves num host arbitrário.
- **Alternatives considered**: Guardar a URL com `https://`, como o exemplo `TEAM_DOMAIN` da doc (aí o enunciado ficaria com esquema duplicado se alguém seguisse a frase ao pé da letra). Aceitar qualquer hostname (SSRF de configuração).

## 5. Sessão e CSRF

- **Decision**: Não há linha de sessão nem cookie de login. O CSRF passa a ser cookie `__Host-cq_csrf` de submissão dupla, comparado ao campo `csrf` com a função de tempo constante já existente.
- **Rationale**: O enunciado manda confiar na prova a cada visita e manter a proteção contra pedido forjado. Sem tabela de sessão, o token sincronizado antigo não tem onde morar. Cookie HttpOnly + o mesmo valor renderizado no formulário pelo servidor continua barrando outro site, que não lê o cookie. O teste e2e atual já prova que o Chromium guarda cookie `Secure` em `http://127.0.0.1`.
- **Alternatives considered**: Só checar `Origin` (mais fraco, e o enunciado pede manter a proteção que já existe). Guardar o token no D1 sem chamar de sessão (escreve no banco em toda visita à toa).

## 6. Logout

- **Decision**: O controle Sair é um link para `/cdn-cgi/access/logout`, sem `returnTo` e sem rota intermediária.
- **Rationale**: A doc de sessão do Access documenta `<domínio da aplicação>/cdn-cgi/access/logout` como o logout que o próprio botão da aplicação deve usar. O enunciado pede esse caminho. No `wrangler dev` essa URL não é servida pelo site; o teste só confere o `href`.
- **Alternatives considered**: POST em `/admin/logout` que grava auditoria e redireciona (o enunciado pede o caminho direto, e a spec diz que sair não gera linha de histórico).

Fonte: https://developers.cloudflare.com/cloudflare-one/access-controls/access-settings/session-management/

## 7. O que não entra no `wrangler.jsonc`

- **Decision**: Ler `ACCESS_TEAM_DOMAIN`, `ACCESS_AUD` e `ACCESS_DEV_BYPASS_EMAIL` do ambiente em tempo de execução, tipados na interseção `AppEnv` de `src/env.d.ts`. Não declará-los em `wrangler.jsonc`. Quem publica em preview e produção é o Felipe, pelo painel ou por um arquivo que esta feature não altera.
- **Rationale**: O enunciado proíbe mexer nos blocos `env`, bindings e IDs. `.dev.vars` já alimenta o `wrangler dev` (é assim que `PASSWORD_PEPPER` aparece no `worker-configuration.d.ts` sem estar no `wrangler.jsonc`). Gerar os tipos com `.dev.vars` presente sujaria o arquivo commitado com chaves da máquina local. O `typecheck` do CI roda `wrangler types` sem esse arquivo.
- **Alternatives considered**: Colocar as variáveis em `vars` (proibido pelo enunciado). Tratar `PASSWORD_PEPPER` como ainda obrigatório (o código deixaria de compilar no CI no dia em que o `.dev.vars` local não estivesse presente, e a senha saiu).

## 8. Tela de recusa

- **Decision**: Reusar o cartão central do login (creme claro, borda 2 px, raio 24, logo, um `h1`), com o título "Acesso negado", um parágrafo e o link "Voltar ao início". Sem campos. Duas frases, um mesmo layout.
- **Rationale**: A design-spec não tem quadro separado para esta tela; o único bloco desenhado para a porta do painel é esse cartão. A spec manda segui-lo. O `h1` dentro de `.pagina-login` já é 2.75 rem (44 px) a partir de 1200 px, e o e2e atual mede isso.
- **Alternatives considered**: Página no layout público, igual à 404 (h1 de 5.5 rem, outro ritmo). Cartão com formulário escondido para o auditor de front preencher senha (contradiz a spec e mantém a senha na interface).
