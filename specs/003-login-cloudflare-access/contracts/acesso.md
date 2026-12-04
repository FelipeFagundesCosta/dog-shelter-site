# Contrato de acesso ao painel

Vale para toda rota cujo caminho começa com `/admin`. Substitui `specs/001-site-v1/contracts/auth.md`.

## Ambiente

| Nome | Onde vive | Segredo? | Regra |
| --- | --- | --- | --- |
| `AMBIENTE` | já está em `wrangler.jsonc` | não | `local`, `preview` ou `producao`. Não alterar o arquivo. |
| `ACCESS_TEAM_DOMAIN` | `.dev.vars` no local; o Felipe define em preview e produção | não | Hostname minúsculo terminando em `.cloudflareaccess.com`, sem esquema, sem porta, sem caminho. Vazio ou inválido = configuração ausente. |
| `ACCESS_AUD` | idem | não | Tag AUD da aplicação, comparação exata, com diferença de maiúsculas. Vazio = configuração ausente. |
| `ACCESS_DEV_BYPASS_EMAIL` | só `.dev.vars` | não é segredo, mas não vai para o git | Ignorado se `AMBIENTE` não for `local`. |

`.dev.vars.example` documenta os três nomes de Access e não contém `PASSWORD_PEPPER`.

## Ordem em cada visita `/admin/**`

1. Se `AMBIENTE === "local"` e o cabeçalho `x-cq-ignorar-bypass` não for `1` e `ACCESS_DEV_BYPASS_EMAIL` for um e-mail válido: a identidade é esse e-mail. Não ler o JWT.
2. Senão, validar o JWT do cabeçalho `Cf-Access-Jwt-Assertion` com as regras abaixo. Configuração ausente, token ausente ou token recusado: parar na recusa genérica.
3. Buscar `admins` pelo e-mail em minúsculas. Sem linha, ou `ativo = 0`: recusa clara. Não dizer qual dos dois foi.
4. Preencher `locals.admin` com `{ id, email, nome }` e `locals.csrf` com o valor do cookie. Seguir para a página.
5. Apagar `locals.sessao`. Não restar leitura de `sessao`, `trocaObrigatoria` ou `PASSWORD_PEPPER`.

O cabeçalho `x-cq-ignorar-bypass` com `AMBIENTE` diferente de `local` não muda nada.

## JWT

Implementar em `src/lib/auth/acesso.ts`, funções puras testáveis sem rede: a busca das chaves é outra função, injetável.

1. Três segmentos separados por `.`. `alg` do cabeçalho exatamente `RS256`. `kid` string não vazia. Qualquer outro `alg`, inclusive `none`, recusa.
2. Chave: objeto de `keys` com o mesmo `kid`, `kty === "RSA"` e `alg` ausente ou `RS256`. Importar com `crypto.subtle.importKey("jwk", chave, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"])`.
3. `verify` sobre os bytes ASCII de `segmento1.segmento2` e a assinatura base64url do terceiro segmento. Assinatura falsa recusa.
4. `iss` exatamente `https://` + hostname configurado.
5. `aud` string igual a `ACCESS_AUD`, ou lista que contenha esse valor.
6. `exp` e `nbf` numéricos. Com `agora` em segundos e folga de 60: recusar se `agora < nbf - 60` ou `agora >= exp + 60`.
7. `type === "app"`.
8. `email` string, trim, minúsculas, formato com `@` e ponto no domínio, até 254 caracteres. Sem e-mail utilizável: recusa genérica, não a clara.
9. Exceção de parse ou de WebCrypto vira recusa. O corpo da resposta não inclui a mensagem da exceção, o token, o `kid` nem o valor das variáveis.

URL das chaves: `https://<hostname>/cdn-cgi/access/certs`, só se o hostname passou na regra da tabela. Cache de módulo: 1 hora. `kid` ausente no cache: uma nova busca, depois recusa se continuar ausente. `fetch` falho: reusar cache com no máximo 7 dias de idade; senão, recusa genérica. Não seguir um `iss` do token.

## Respostas

| Situação | Status | Corpo |
| --- | --- | --- |
| Recusa genérica | 403 | HTML do cartão. `h1` com o texto `Acesso negado`. Parágrafo exatamente `Não foi possível confirmar o seu acesso.` Sem outros motivos. |
| Recusa clara | 403 | O mesmo cartão. Parágrafo exatamente `Esta conta Google não está autorizada a usar o painel.` O e-mail não aparece. |
| CSRF inválido em gravação | 403 | Texto `Forbidden`, como hoje. Não é o cartão. |
| Pessoa ativa | o da página | Painel normal. |

As duas páginas de recusa:

- `<html lang="pt-BR">`, um `h1`, `title` `Acesso negado — Cão Quixote`, meta description `Acesso da equipe ao painel do Cão Quixote.`, `og:title`, `og:description`, `og:locale` `pt_BR`, `og:image` `/brand/og.webp`, `robots` `noindex`.
- Cartão: classes com as mesmas medidas de `.pagina-login` e `.login-cartao` (pode renomear para `.pagina-acesso` e `.acesso-cartao` e atualizar o CSS no mesmo lugar). Fundo da página `--creme`. Cartão `--creme-claro`, borda 2 px `--marinho`, raio 24 px, largura máxima 400 px. Logo `/brand/logo.webp` 64×64 com `alt=""`.
- `h1` a partir de 1200 px: 2.75 rem (44 px), Lilita One, caixa-alta via o CSS que já existe.
- Parágrafo Alegreya, cor `--marinho`.
- Link `Voltar ao início` para `/`, classe `btn btn-fantasma btn-bloco` (ou a pílula fantasma já usada no painel, largura do cartão).
- Sem `input`, sem `form`, sem a palavra `senha`.

## CSRF

- Cookie `__Host-cq_csrf`. Atributos: `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`, sem `Domain`. Valor: 32 bytes em base64url. Vida: 12 horas. Se o cookie já chegou válido, reutilizar o valor para o campo bater.
- Todo formulário do painel que grava mantém `<input type="hidden" name="csrf">` com `locals.csrf`.
- `csrfValido` continua a comparação por XOR, sem `===` curto.
- `src/lib/admin/csrf-post.ts` lê `locals.admin` e `locals.csrf` em vez de `locals.sessao`.

## Equipe

- Incluir: nome (trim, 2–80) e e-mail (trim, minúsculas, formato). Sem campo de senha. Auditoria `acao=equipe`, `entidade=admin`, resumo `Nova pessoa <email>`.
- Frases de validação: `Informe o nome com 2 a 80 caracteres.` e `Informe um e-mail válido.` e `Já existe uma pessoa com esse e-mail.`
- Desativar e remover: SQL do data-model. Frases literais da spec. Se o id não existir, responder "Pessoa não encontrada." e não usar a frase de último ativo. `changes === 0` com a pessoa existente e ativa é a recusa de último ativo. Confirmação de remover em `src/pages/admin/equipe/[id]/excluir.astro`, no padrão visual de `src/pages/admin/livros/[id]/excluir.astro` (botão de perigo em pílula, cancelar em fantasma).
- Reativar: permanece, botão fantasma `Reativar`.
- Auditoria de desativar, reativar e remover também com `acao=equipe` e o e-mail de quem agiu no campo `admin_email`.

## Sair e topo

Em `src/layouts/Admin.astro`, o e-mail continua visível. O formulário de logout sai. No lugar:

```html
<a class="btn btn-fantasma" href="/cdn-cgi/access/logout">Sair</a>
```

Não criar rota que imite o logout do Access.

## Testes unitários mínimos

Arquivo `tests/unit/acesso.test.ts`, chave RSA gerada no teste com `crypto.subtle.generateKey`, token montado no teste, relógio injetado:

| Caso | Resultado |
| --- | --- |
| Token válido (RS256, `aud` lista contendo a tag, `iss` certo, `exp` no futuro, `nbf` no passado, `type` `app`, e-mail) | devolve o e-mail em minúsculas |
| Assinatura de outra chave | recusa genérica |
| `aud` sem a tag | recusa genérica |
| `exp` mais de 60 s no passado | recusa genérica |
| Token ausente (string vazia ou `null`) | recusa genérica |
| `type` diferente de `app`, ou `iss` de outro host, ou `alg` `none` | recusa genérica |
| E-mail da prova com maiúsculas | normaliza |

Arquivo `tests/unit/bypass.test.ts`:

| `AMBIENTE` | Variável | Cabeçalho `x-cq-ignorar-bypass` | Resultado |
| --- | --- | --- | --- |
| `local` | `pessoa@test.local` | ausente | usa o e-mail |
| `preview` | `pessoa@test.local` | ausente | ignora |
| `producao` | `pessoa@test.local` | ausente | ignora |
| `local` | `pessoa@test.local` | `1` | ignora o bypass (não autentica por ele) |
| `preview` | `pessoa@test.local` | `1` | ignora o cabeçalho e o bypass |

A função que junta prova e linha do banco:

| Prova | Linha | Resultado |
| --- | --- | --- |
| válida | `ativo = 1` | segue |
| válida | `ativo = 0` | frase clara |
| válida | sem linha | frase clara |
| inválida | qualquer | frase genérica, sem consultar necessidade de distinguir |

`tests/unit/ultimo-admin.test.ts`: exportar as sentenças SQL (ou o resultado quando `changes` é 0 ou 1). `changes === 0` na desativação devolve `Não é possível desativar o último acesso ativo.` O análogo da remoção devolve `Não é possível remover o último acesso ativo.` `changes === 1` segue. As sentenças contêm `COUNT(*)` e `ativo = 1`.

Apagar `tests/unit/password.test.ts` e `tests/unit/session.test.ts`.

## e2e

`tests/e2e/global-setup.ts` escreve `.dev.vars` só com `ACCESS_DEV_BYPASS_EMAIL=e2e-admin@test.local` (e pode deixar `ACCESS_TEAM_DOMAIN` e `ACCESS_AUD` vazios). Aplica as migrações no persist `.wrangler/e2e-state`. Insere o admin com `scripts/seed-e2e-admin.sql` via `wrangler d1 execute`. Não chama `seed-admin.mjs`. Não define `PASSWORD_PEPPER`.

Os specs que hoje preenchem e-mail e senha passam a abrir `/admin` direto (o bypass já autentica). O teste de CSRF posta sem o campo e com valor trocado e espera 403; o cookie conferido é `__Host-cq_csrf` (HttpOnly, Secure, SameSite=Lax, Path=/). Limpar cookies não é mais "voltar ao login": com bypass, `/admin` continua abrindo. A prova de que sem identidade o painel fecha é o cabeçalho `x-cq-ignorar-bypass: 1`, status 403 e a frase genérica.

`equipe.spec.ts`: criar a segunda pessoa só com nome e e-mail; não há campo senha; desativar a si mesmo sendo o único ativo mostra a frase; remover a si mesmo na confirmação mostra a frase de remover; o histórico da inclusão mostra `e2e-admin@test.local` e não exige uma célula `login (sessao)`.

`design-fidelity.spec.ts`: o teste do h1 de 44 px aponta para o cartão da recusa (com o cabeçalho que desliga o bypass), não para um botão Entrar. Não resta `senha-local-123`.

`home-contato.spec.ts`: a rota axe `/admin/login` vira a recusa em `/admin` com o cabeçalho de ignorar bypass. axe sem violação `serious` ou `critical`. Um teste de `/privacidade` contém `Cloudflare Access` e `conta Google`.
