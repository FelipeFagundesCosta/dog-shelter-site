# Research: CQ-016

## 1. Cookie CSRF em http fora de localhost

- **Decision**: `politicaCsrf(ambiente, protocolo)` em `src/lib/auth/csrf.ts`. Se `ambiente === "local"` e `protocolo === "http:"`, o nome é `cq_csrf`, sem `Secure` e sem prefixo `__Host-`. Em qualquer outro caso o nome continua `__Host-cq_csrf` com `Secure`. Sempre `HttpOnly; SameSite=Lax; Path=/`, sem `Domain`. O middleware lê e grava só o nome dessa política. Sair apaga os dois nomes.
- **Rationale**: O prefixo `__Host-` exige `Secure`, e o Chrome não guarda cookie `Secure` em `http://` cujo host não é localhost. Foi o que o Felipe viu no IP da rede: o POST gerava outro token e `csrfDoForm` respondia Forbidden. Em `https:` e em produção o cookie restrito permanece. Preview, mesmo em http, não entra na folga (clarificação da spec).
- **Alternatives considered**: Manter `__Host-` e só documentar que a rede não salva — rejeitado, o salvamento tem que funcionar. Tirar `Secure` também em produção — rejeitado. Usar a folga em todo ambiente que não seja produção — rejeitado, preview http ficaria frouxo sem o enunciado pedir isso para o cookie.

## 2. O middleware reemite o cookie

- **Decision**: Em `/admin/sair` o middleware não acrescenta um `Set-Cookie` novo. A rota é quem manda os dois cookies com `Max-Age=0`. Nas outras rotas `/admin/**` o comportamento atual permanece: se o request não trouxe o cookie, gera um e anexa na resposta.
- **Rationale**: `src/middleware.ts` copia os headers da rota e, se `cookies.get` veio vazio, faz append de um cookie novo. Num Sair isso desfaz o `Max-Age=0`, porque o cookie do request ainda está vazio no momento da limpeza.
- **Alternatives considered**: Limpar o cookie só no middleware — a rota ficaria sem um lugar óbvio para o redirect. Não limpar cookie nenhum — o enunciado pede a limpeza.

## 3. Destino de Sair

- **Decision**: Função pura `destinoSaida(ambiente)`. `producao` → `/cdn-cgi/access/logout`. `local`, `preview` e qualquer outro valor → `/`. A rota `GET /admin/sair` responde 303 para esse destino, depois de apagar os cookies. O botão aponta sempre para `/admin/sair`.
- **Rationale**: O preview local (`wrangler dev`, `AMBIENTE=local`) e o env `preview` não têm Access na frente. O endereço `/cdn-cgi/access/logout` devolve 403 "Invalid Host header" no IP e 404 no localhost. Produção continua no Access. `identidadeBypass` não muda: só `local`, como `tests/unit/bypass.test.ts` já exige. Não se cria sessão.
- **Alternatives considered**: Sair em preview continuar no Access — reproduz o 403. Estender o bypass ao preview — quebra o teste de unidade e alarga o atalho.

## 4. SQL de configurações

- **Decision**: Reescrever o UPDATE para `?1`…`?14`, na mesma ordem dos 14 valores já passados a `.bind`. `WHERE id=1` continua literal. Livros, cães e equipe não mudam.
- **Rationale**: D1/SQLite exige um binding por índice até o maior `?N`. Hoje o maior é 15 e só há 14 valores (`D1_ERROR: Wrong number of parameter bindings`). Conferência: `atualizarLivro` tem `?1`…`?13` e 13 valores; `atualizarCao` tem `?1`…`?10` e 10; `SQL_DESATIVAR` e o UPDATE de reativar têm `?1` e `?2` com 2 valores. O furo é só em configurações.
- **Alternatives considered**: Passar um valor vazio como `?1` e manter `?2`…`?15` — funciona, mas deixa o buraco. Renumerar os outros UPDATEs “por simetria” — risco sem bug.

## 5. 403 que não seja a palavra Forbidden

- **Decision**: `respostaProibida(voltar: string)` em `src/lib/admin/proibido.ts` devolve `text/html; charset=utf-8`, status 403. O HTML usa `public/admin-proibido.css` (mesmo recurso estático que `public/acesso-negado.css` usa para a recusa de acesso). Sem `style=` inline, por causa do CSP `style-src 'self'`. `csrfDoForm`, `exigeCsrf` e `src/pages/admin/transparencia/[id]/excluir.ts` passam a usar essa função. O link volta para o pathname do envio se começar com `/admin` e não for `/admin/sair`; senão `/admin`.
- **Rationale**: Um `Response` no frontmatter do Astro não recebe o CSS hasheado do bundle. A página de acesso negado já resolve isso com CSS em `public/`. O status 403 permanece.
- **Alternatives considered**: Redirect 303 para uma página de erro — perderia o 403. Embutir o layout Admin.astro — a resposta antecipada não renderiza o template.

## 6. Pix e cabeçalho grudado

- **Decision**: Tirar o `<a href="/doar">Doe via PIX</a>` de `.faixa-topo-extra`. No menu, um `<span class="nav-acoes">` envolve o Pix novo (`btn btn-prim nav-cta nav-pix`, href `/doar`) e o "Quero doar livros" já existente. De 1024 px em diante, `.nav-acoes` é `inline-flex` com `margin-left: auto` e os dois botões não levam `margin-left: auto` individual (hoje `#menu-principal a.nav-cta` tem, e dois botões se afastariam). Abaixo de 1024 px, `.nav-acoes` é `display: contents` e `.nav-pix` é `display: none`; permanece o `.nav-pix-mobile`. O cabeçalho ganha `position: sticky; top: 0; z-index: 30` só de 1024 px em diante. `html` ganha `scroll-padding-top: 15rem` nessa mesma media, para o skip e as âncoras não entrarem debaixo do cabeçalho. `z-index` do skip continua 1000.
- **Rationale**: Dois `nav-cta` com `margin-left: auto` não ficam lado a lado. O par pode cair para a linha de baixo do menu (`flex-wrap: wrap` em `#menu-principal`) se não couber em 1024 px; a página não pode ganhar rolagem horizontal. O Instagram e a regra `.faixa-topo-extra a { inline-flex }` ficam, porque `tests/unit/faixa-nav.test.ts` exige essa regra e o `margin-left: 44px` de `#menu-principal`.
- **Alternatives considered**: Pix só na faixa, com o botão duplicado no menu — o enunciado tira o Pix da faixa. Encolher a fonte do botão — a emenda de adoção diz que "Quero doar livros" não encolhe.

## 7. Borda única em Como doar

- **Decision**: Token `--borda-card: 2px` em `:root`. Uma regra só, sob `.pagina-doar-livros`, aplica `border-width: var(--borda-card)`, `border-style: solid` e `border-color: var(--marinho)` em `.passo-card`, `.caixa-aceita`, `.caixa-recusa`, `.cartao` e `.megafone-box`. Especificidade (0, 2, 0) ganha da media de 1200 px que põe 3 px no megafone global. A home não usa `.pagina-doar-livros`, então o megafone de lá continua 2,5 px / 3 px.
- **Rationale**: Passo e recusa já são 2 px. O card global é 1,5 px (computa 1 px) e o megafone desktop é 3 px. "A gente aceita" não tem borda; passa a ter 2 px marinho sobre fundo marinho, para a medida bater, sem mudar a cor de preenchimento nem o raio.
- **Alternatives considered**: 1,5 px para todos — deixa a maioria mais fina e o subpixel continua instável. 3 px para todos — engrossa passos e recusa, que o desenho marca como 2 px. Mudar o token global de `.cartao` — vazaria para o resto do site.

## 8. Folga do topo em Transparência

- **Decision**: Trocar `style="padding-block: 48px"` por a classe `pagina-padrao`, que já é `padding-block: 48px` em `global.css`. Não somar outro padding. O e2e compara a distância cabeçalho → kicker com `/doar-livros` (tolerância 1 px) em 1440, 1024 e 390, com rolagem zero.
- **Rationale**: O fonte atual já declara 48 px, o mesmo número de `.pagina-doar-livros`, e `main.cheia` zera o padding do `main`. A classe compartilhada impede que um inline se perca e deixa os dois mecanismos iguais. Se a medida ainda divergir, o ajuste é igualar o padding computado de `.pagina-doar-livros`, não inventar um terceiro valor.
- **Alternatives considered**: Padding fixo de 96 px “para garantir ar” — deixaria Transparência diferente de Como doar, e o critério é a igualdade.

## 9. Régua das seções do painel

- **Decision**: Uma regra só:

```css
.secao-seguinte,
form.config-secoes > h2:not(:first-of-type) {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid var(--marinho);
}
```

Classe `secao-seguinte` em "Nova pessoa", em "Novo lançamento" e em cada `h2` de mês. "Contato" não ganha a classe e continua o primeiro `h2` sem linha.

- **Rationale**: O seletor antigo não pega o único `h2` de Equipe nem o primeiro `h2` de Transparência do painel. Juntar os seletores evita copiar 32 / 16 / 1 px.
- **Alternatives considered**: Duplicar o bloco CSS nas páginas — o enunciado proíbe valores soltos.

## 10. Teste do host que não é localhost

- **Decision**: O e2e de salvamento abre um Chromium com `--host-resolver-rules=MAP lan.cq.test 127.0.0.1` e usa `http://lan.cq.test:4321`, além do fluxo normal em `http://127.0.0.1:4321`. O servidor do Playwright continua `--ip 127.0.0.1`. Não se muda `playwright.config.ts` para escutar em `0.0.0.0`.
- **Rationale**: Cookie `Secure` é guardado em localhost e descartado num host http qualquer. `lan.cq.test` reproduz a rede sem depender de um IP físico, que o CI não tem. O POST que o Felipe fez pelo IP da LAN chegou na aplicação (a resposta foi Forbidden do app, não Invalid Host). O host mapeado deve ser aceito do mesmo jeito.
- **Alternatives considered**: Exigir o IP 192.168.* no CI — não existe lá. Só teste de unidade do cookie — não prova que o navegador guarda e que o POST grava.

## 11. Emenda visual

- **Decision**: Acrescentar em `design/design-spec.md` uma emenda datada de 2026-12-03, no mesmo formato das anteriores: prevalece sobre o cartaz nestes pontos; PNG, `figma-fonte/` e `design/frontend.json` não mudam. Texto da emenda está em `contracts/publico.md`.
- **Rationale**: O desenho ainda diz que o Pix fica na faixa azul e que o megafone tem borda de 3 px. Sem a emenda, o Tester de Front-end reprova a correção pedida.
- **Alternatives considered**: Editar os PNG — fora do escopo e contra o precedente das emendas.
