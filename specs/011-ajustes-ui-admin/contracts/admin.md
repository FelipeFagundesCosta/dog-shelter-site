# Contrato: painel

## Régua compartilhada

Em `src/styles/global.css`, substituir o bloco isolado de `form.config-secoes > h2:not(:first-of-type)` por um seletor duplo, sem repetir os três valores em outro lugar:

```css
.secao-seguinte,
form.config-secoes > h2:not(:first-of-type) {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid var(--marinho);
}
```

Aplicar `class="secao-seguinte"` em:

- o `h2` "Nova pessoa" de `src/pages/admin/equipe/index.astro`
- o `h2` "Novo lançamento" de `src/pages/admin/transparencia/index.astro`
- o `h2` de cada mês nessa mesma página

Não colocar a classe em "Contato".

E2E em `tests/e2e/cq016-admin.spec.ts`, viewport 1440×900 (e repetir 1024 e 390 só a leitura da borda, sem exigir o vão de 32 px se a tabela quebrar de um jeito que o número mude — o vão de 32 px é obrigatório nos três viewports):

- "Nova pessoa": `border-top-width` `1px`, `border-top-style` `solid`, `border-top-color` `rgb(15, 42, 72)`, `padding-top` `16px`. A distância da base da `table.tabela` até o topo do `h2` é ≥ 32.
- "Novo lançamento": os mesmos três valores de borda e padding. Distância da base do `h1` até o topo desse `h2` ≥ 32.
- O primeiro `h2` de mês (o seed tem junho de 2025 e maio de 2025): os mesmos três valores. Distância até o bloco anterior ≥ 32.
- "PIX" em Configurações continua com a linha, e "Contato" continua com `border-top-width` `0px` (o teste que já existe em `admin-ux.spec.ts` não pode quebrar).

## Sair

`src/lib/auth/sair.ts`:

```ts
export function destinoSaida(ambiente: string): string {
  if (ambiente === "producao") return "/cdn-cgi/access/logout";
  return "/";
}
```

`src/pages/admin/sair.ts`: `GET`. Lê `Astro.locals.runtime.env.AMBIENTE`. Responde 303 com `Location` = `destinoSaida(...)`. Headers `Set-Cookie` apagando `cq_csrf` (sem Secure) e `__Host-cq_csrf` (com Secure, Path=/). Os dois com `HttpOnly`, `SameSite=Lax`, `Path=/`, `Max-Age=0`.

`src/middleware.ts`: se `url.pathname === "/admin/sair"`, não executar o append que reemite o cookie. O resto de `/admin/**` continua passando pelo bypass e pelo CSRF como hoje.

`src/layouts/Admin.astro`: o link Sair fica `<a class="btn btn-fantasma" href="/admin/sair">Sair</a>`. Cor pêssego e foco pêssego não mudam (emenda já aprovada). Não mexer no CSS de `.admin-topo-marinho a.btn-fantasma`.

Atualizar:

- `tests/e2e/admin-sair.spec.ts` linha do `href`: esperar `/admin/sair`. Acrescentar um teste que clica em Sair e espera URL final `/`, status da página 200, `.site-cabecalho` visível, e o body sem "Invalid Host header" e sem ser uma página 404.
- `tests/e2e/admin-ux.spec.ts` teste "Sair no painel": `href` `/admin/sair`. A cor `rgb(248, 206, 153)` continua.

Unidade em `tests/unit/sair.test.ts`: `destinoSaida("local")` e `destinoSaida("preview")` são `/`. `destinoSaida("producao")` é `/cdn-cgi/access/logout`. `destinoSaida("outro")` é `/`.

Não alterar `identidadeBypass` nem `tests/unit/bypass.test.ts`.

## Cookie

Em `src/lib/auth/csrf.ts`, além do que já existe:

```ts
export function politicaCsrf(
  ambiente: string,
  protocolo: string,
): { nome: string; secure: boolean } {
  if (ambiente === "local" && protocolo === "http:") {
    return { nome: "cq_csrf", secure: false };
  }
  return { nome: "__Host-cq_csrf", secure: true };
}
```

`cookieCsrf(valor, politica)` monta o header. `secure === false` omite a palavra `Secure`. Nunca incluir `Domain=`. `limparCookiesCsrf()` devolve os dois `Set-Cookie` com `Max-Age=0`.

O middleware usa `new URL(request.url).protocol` e `env.AMBIENTE`. `cookies.get` usa `politica.nome`. O `Set-Cookie` de emissão usa a mesma política. Manter a geração de token novo quando o cookie não veio.

Unidade em `tests/unit/csrf.test.ts` (os casos de `csrfValido` ficam):

| ambiente | protocolo | nome | Secure no header |
|----------|-----------|------|------------------|
| local | http: | cq_csrf | ausente |
| local | https: | __Host-cq_csrf | presente |
| preview | http: | __Host-cq_csrf | presente |
| producao | https: | __Host-cq_csrf | presente |

Todos os headers têm `HttpOnly`, `SameSite=Lax`, `Path=/` e não têm `Domain=`.

`tests/e2e/admin-livros.spec.ts`, teste "csrf no painel": no `http://127.0.0.1` o cookie encontrado passa a ser `cq_csrf`, `httpOnly` true, `secure` false, `sameSite` Lax, `path` `/`. O POST com csrf `errado` continua 403. Se a URL do teste for `https:`, esperar `__Host-cq_csrf` e `secure` true. Não deixar o expect antigo de `secure: true` no http local.

## SQL

Em `src/pages/admin/configuracoes.astro`, o texto do UPDATE fica exatamente:

```sql
UPDATE site_settings SET
 whatsapp_e164=?1, instagram_url=?2, email_publico=?3, endereco=?4, horario=?5,
 pix_tipo=?6, pix_chave=?7, pix_nome=?8, pix_cidade=?9,
 doacao_passos=?10, doacao_aceitos=?11, doacao_recusados=?12, doacao_entrega=?13,
 atualizado_em=?14 WHERE id=1
```

A ordem dos argumentos de `.bind` não muda. São 14.

`tests/unit/sql-settings.test.ts` lê o arquivo `src/pages/admin/configuracoes.astro` como texto, acha o UPDATE e exige que o conjunto de índices seja exatamente 1..14, sem `?15`. Não abre o D1.

Não editar `src/lib/livros.ts`, `src/lib/caes.ts` nem `src/lib/auth/equipe.ts`.

## Página 403

`src/lib/admin/proibido.ts` exporta `respostaProibida(voltar: string): Response`.

- status 403
- `Content-Type: text/html; charset=utf-8`
- `<html lang="pt-BR">`
- um único `<h1>` com o texto `Não deu para confirmar`
- um parágrafo: `Não foi possível confirmar este envio. Volte à página e tente de novo.`
- um link com o texto `Voltar e tentar de novo` e `href` igual ao argumento `voltar`
- `<link rel="stylesheet" href="/admin-proibido.css">`
- `<meta name="robots" content="noindex">`
- `<body class="admin-corpo">` e um `<header class="admin-topo-marinho">` com o texto `Painel`
- sem atributo `style`, sem a palavra isolada que seja o corpo inteiro `Forbidden`
- sem ecoar o token

`public/admin-proibido.css` copia as famílias de `@font-face` já usadas em `public/acesso-negado.css` (arquivos em `/fonts/`, `font-display: swap`). Cores só dos tokens: fundo da página `#f9e9c8`, topo `#0f2a48`, texto do topo `#f9e9c8`, título `#0f2a48`, botão fundo `#d35013` texto `#ffffff` raio 999 px, foco `outline: 3px solid #0f2a48`.

`csrfDoForm` e `exigeCsrf` devolvem `respostaProibida` em vez de `new Response("Forbidden")`. O href é o pathname do `context.url` quando começa com `/admin` e não é `/admin/sair`; senão `/admin`.

`src/pages/admin/transparencia/[id]/excluir.ts` usa a mesma função nos dois ramos que hoje devolvem Forbidden. O ramo de `confirmar` diferente de `sim` continua o redirect 303.

E2E: em `/admin/configuracoes`, trocar o `input[name=csrf]` para `token-invalido`, enviar o formulário, esperar status 403, `content-type` contendo `text/html`, body contendo `Não deu para confirmar` e `Voltar e tentar de novo`, body inteiro diferente de `Forbidden`. O link aponta para `/admin/configuracoes`. Rodar axe nessa página: zero violações `serious` ou `critical`.

## Salvamento

E2E, sem editar campos, nos dois hosts:

1. `http://127.0.0.1:4321/admin/configuracoes` (o `baseURL` do Playwright). Clicar em Salvar. A resposta do POST é 303. A página final tem o `h1` Configurações, URL terminando em `/admin/configuracoes`, sem o texto Forbidden e sem página de erro 500.
2. Chromium lançado com `--host-resolver-rules=MAP lan.cq.test 127.0.0.1`, `goto` `http://lan.cq.test:4321/admin/configuracoes`. O cookie visível ao contexto se chama `cq_csrf` e `secure` é false. Salvar de novo, mesmo sucesso.

O seed de e2e já preenche o Pix. Reenviar esses valores é o caso válido (`pixPreenchido`). Não mudar `scripts/seed-e2e.sql`.

Não imprimir valor de cookie, `.dev.vars` nem e-mail de bypass nos logs do teste.
