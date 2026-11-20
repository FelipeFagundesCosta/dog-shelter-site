# Implementation Plan: Site v1 do Cão Quixote

**Branch**: `001-site-v1` | **Date**: 2026-11-20 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-site-v1/spec.md`

## Summary

Site público em português e painel da equipe para o sebo solidário Cão Quixote. A visitante acha um livro e reserva pelo WhatsApp; doa dinheiro com PIX estático; lê cães ajudados e a transparência do mês. A equipe entra com e-mail e senha e mantém o acervo.

Stack presa ao plano gratuito e ao Node 20 do pipeline: Astro 5.18.2 em Cloudflare Workers com Static Assets, D1 e R2. O HTML que depende do banco é renderizado no Worker e cacheado por 30 segundos. Assim o status "reservado" aparece dentro de 60 segundos sem um deploy a cada edição. Pesquisa e alternativas em [research.md](./research.md).

## Technical Context

**Language/Version**: TypeScript 5.9.3, `strict`, Astro 5.18.2. Node `>=20.19.0` (`.nvmrc` = `20`, CI `node-version: "20.19"`).

**Primary Dependencies**: `@astrojs/cloudflare@12.6.13`, `wrangler@4.165.0`, `@fontsource/lilita-one@5.3.0`, `@fontsource/alegreya@5.3.0`, `@fontsource/nunito@5.3.0`, `uqr@0.1.3`. Dev: Vitest `4.1.12`, Playwright `1.65.1`, `@axe-core/playwright@4.14.0`, ESLint `10.15.0`, `typescript-eslint@8.73.0`, `eslint-plugin-astro@3.2.1`, `eslint-plugin-jsx-a11y@6.10.2`, Prettier `3.10.1`, Lighthouse `12.8.2`.

**Storage**: D1 (livros, cães, transparência, admins, sessões, tentativas, auditoria, settings). R2 Standard (capas e fotos; egress grátis; URL pública fora do Worker).

**Testing**: `vitest run` em funções puras (senha, PIX, busca, CSRF, último admin). Playwright contra `astro build` + `wrangler dev` com D1/R2 locais, incluindo axe. Lighthouse 12 mobile no fim de `test:e2e`.

**Target Platform**: Cloudflare Workers + Static Assets. Ambientes: local (Miniflare via Wrangler), preview e produção com D1 e R2 separados. Não usar Vercel, GitHub Pages nem Netlify.

**Performance Goals**: Lighthouse ≥ 90 em performance, accessibility, best-practices e SEO nas páginas públicas, perfil mobile. Sem diretiva `client:*`. Um módulo de script só na página de copiar a chave PIX.

**Constraints**: Workers Free, 10 ms de CPU e 100.000 invocações/dia. Custo alvo: domínio (~R$ 40/ano). Status público em ≤ 60 s. WCAG 2.2 AA. Sem segredo no git.

**Scale/Scope**: até 500 livros, 100 cães, 36 meses de transparência, menos de 10 admins. Nove páginas públicas e o painel.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Resultado |
| --- | --- |
| I. Spec-driven | Este plano nasce da spec `001-site-v1`. Stack justificada em research.md. |
| II. TypeScript strict | `strict: true`. ESLint `--max-warnings 0`. Prettier no script `lint`. Sem `any` e sem `@ts-ignore` sem comentário. |
| III. Testes | Vitest não interativo e Playwright nos fluxos públicos e do painel, com D1 local. |
| IV. Portões | Scripts `lint`, `typecheck`, `test`, `build`, `test:e2e`. Lockfile `package-lock.json`. O CI existente chama `scripts/gates.sh`. |
| V. WCAG 2.2 AA | Semântica, um `h1`, `lang`, contraste documentado abaixo, foco, teclado, alt, label. axe sem `serious`/`critical`. |
| VI. Performance e SEO | HTML pronto, imagem com tamanho, fonte `font-display: swap` (padrão do fontsource), title, description, Open Graph, robots e sitemap. |
| VII. Segurança | `.dev.vars` e `.env` fora do git; `.dev.vars.example` e `.env.example` no git. Validação de entrada. CSP e demais cabeçalhos no middleware. Sem `set:html` com dado do banco. |

Revisão depois do desenho: os mesmos itens continuam verdadeiros. Sessão em D1 em vez de KV evita estourar a cota grátis de escrita do KV e não adiciona serviço. Nenhuma violação a justificar.

## Project Structure

### Documentation (this feature)

```text
specs/001-site-v1/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── http.md
│   ├── auth.md
│   └── pix.md
├── checklists/requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── components/          # Cabecalho, Rodape, Pular, LivroCard, EstadoVazio
├── layouts/             # Publico.astro, Admin.astro
├── lib/
│   ├── auth/            # password.ts, session.ts, csrf.ts, rate-limit.ts
│   ├── db.ts
│   ├── text.ts          # norm, dinheiro, datas
│   ├── settings.ts
│   ├── catalogo.ts
│   ├── pix.ts
│   └── whatsapp.ts
├── pages/               # rotas públicas e admin, robots.txt.ts, sitemap.xml.ts
├── styles/global.css
├── middleware.ts
└── env.d.ts
migrations/0001_init.sql
scripts/seed-admin.mjs
scripts/lighthouse.mjs
tests/unit/
tests/e2e/
tests/fixtures/capa.png
public/brand/            # copiados de ~/Documents/WebDev/_brand/cao-quixote/ e otimizados
public/.assetsignore
wrangler.jsonc
astro.config.mjs
playwright.config.ts
vitest.config.ts
```

**Structure Decision**: um único projeto Astro na raiz. Não há pasta `frontend/` + `backend/`: o Worker é o servidor e o D1 é o banco. Bindings em `Astro.locals.runtime.env` (documentação do Astro 5, adapter Cloudflare). O implementador confirma o nome do campo no tipo `Runtime` da versão instalada se o tipo divergir.

## Architecture

```text
visitante → CDN/Static Assets (CSS, fonte, marca: grátis, ilimitado)
         → Worker (HTML) → Cache API 30s → D1
         → R2 público (capa e foto; o HTML só aponta a URL)
equipe    → Worker /admin (sem cache) → D1
          → upload → R2 (binding MIDIA)
```

`astro.config.mjs`:

- `output: 'server'`
- `adapter: cloudflare({ platformProxy: { enabled: true, persist: { path: './.wrangler/state/v3' } } })`
- `image.service` que não chame `sharp` no runtime. Capas usam `<img>`, não `<Image>`.
- zero `client:*`

`wrangler.jsonc`:

- `name`: `cao-quixote`
- `main`: `@astrojs/cloudflare/entrypoints/server`
- `compatibility_date`: `2026-11-20`
- `assets.directory`: `./dist`, binding `ASSETS`
- D1 binding `DB`, `migrations_dir`: `migrations`
- R2 binding `MIDIA`
- `vars.R2_PUBLIC_BASE_URL` (origem pública do bucket) e `vars.AMBIENTE` (`local` na raiz, `preview` e `producao` nos envs)
- `env.preview` e `env.production` com `database_name` / `database_id` e bucket próprios
- sem flag `nodejs_compat` até uma dependência provar que precisa
- `public/.assetsignore` contém `_worker.js` e `_routes.json` (o guia do Astro 5 para Workers pede isso)

`PASSWORD_PEPPER` é secret (`wrangler secret put`), nunca `vars`. Local: `.dev.vars`.

O Worker consulta `caches.default` só quando `vars.AMBIENTE` é `producao`: GET público fora de `/admin`, resposta 200, sem `Set-Cookie`, TTL de 30 segundos, `Cache-Control: public, max-age=30`, `ctx.waitUntil` no `put`. Local usa `AMBIENTE=local` e preview usa `AMBIENTE=preview`, os dois sem esse cache, porque o e2e roda o build de produção no `wrangler dev` (onde `import.meta.env.PROD` já é verdadeiro e não serve para distinguir). O requisito de 60 segundos é o teto em produção; 30 segundos de TTL o cumpre mesmo quando outro datacenter ainda não viu a escrita.

### Rotas

Públicas e do painel, métodos e frases: [contracts/http.md](./contracts/http.md).

Menu público: Início, Catálogo, Doar livros, Doar, Cães, Transparência, Contato. O painel não entra nesse menu.

### Busca e atualização

Não há Pagefind e não há deploy a cada edição. A busca é SQL na página `/catalogo` (ver contrato). Colunas normalizadas na gravação. Motivo e números de cota: [research.md](./research.md) itens 2 e 5.

### Deploy

- `.github/workflows/ci.yml` continua sendo só o portão. Ajuste único: `node-version` de `20` para `"20.19"`.
- `.github/workflows/deploy.yml` novo, `workflow_run` do CI com `conclusion == success`:
  - branch `main` → GitHub Environment `production` (revisor: Felipe) → `wrangler d1 migrations apply DB --remote --env production` → `wrangler deploy --env production`
  - outras branches → Environment `preview` → migração e deploy `--env preview`
- Token da Cloudflare no secret do Environment, escopo mínimo: editar o Worker, o D1 e o R2 da conta. Não usar Global API Key.
- Proteção da branch `main` (status check do CI obrigatório, sem push direto) é configuração manual do Felipe no GitHub; o agente não altera isso.
- Ids de D1 e nomes de bucket entram no `wrangler.jsonc` quando a conta existir. Enquanto forem placeholder `00000000-0000-0000-0000-000000000001`, o deploy remoto deve falhar de propósito. O `--local` funciona assim mesmo.
- **Segurança do `deploy.yml` (revisão do orquestrador)**: `workflow_run` roda no contexto do repo base, com acesso aos secrets. Como o repo é público, o job só pode rodar quando `github.event.workflow_run.head_repository.full_name == github.repository` (nunca branch de fork) e faz checkout exatamente de `github.event.workflow_run.head_sha`. `permissions: contents: read` no topo; `pull-requests: write` só no job de preview; `concurrency` por branch com `cancel-in-progress` no preview e sem cancelamento em produção. Proibido `pull_request_target`.
- **Preview por PR**: em vez de sobrescrever um único Worker de preview, o job de preview usa `wrangler versions upload --env preview --preview-alias pr-<número>` (Preview URLs do Workers) e comenta no PR a URL capturada do stdout desse comando junto com o alias `pr-<número>`. Uma frase fixa sem URL não cumpre o contrato. O D1 e o R2 de preview são compartilhados entre PRs (dado de teste, nunca de produção). Se a versão do Wrangler não suportar alias, cair para `wrangler deploy --env preview` e registrar no README.
- **Acesso público ao R2**: o subdomínio `r2.dev` é limitado em taxa e a Cloudflare não o recomenda para produção. Produção usa **domínio próprio no bucket** (ex.: `midia.<dominio>`), o que exige o DNS do domínio na Cloudflare (plano Free). Preview pode usar `r2.dev`. `R2_PUBLIC_BASE_URL` muda por ambiente.

## Authentication

Desenho fechado em [contracts/auth.md](./contracts/auth.md). Resumo das escolhas:

- **Hash**: PBKDF2-SHA-256, 40.000 iterações, sal por pessoa, pepper em secret. Cabe nos 10 ms. 100.000 iterações medem ~20 ms e não servem no plano grátis. Argon2 WASM também não.
- **Sessão**: cookie `__Host-cq_session` HttpOnly, Secure, SameSite=Lax, Path=/. A string é a mesma com `AMBIENTE=local`: o Chromium do e2e trata `http://127.0.0.1` como origem confiável e grava `Secure`. Não existe cookie `cq_session` sem `Secure`. No D1 só o hash do id. 12 horas de inatividade. Logout apaga a linha.
- **CSRF**: token na sessão, campo oculto em todo POST. 403 se faltar ou não bater.
- **Pausa**: 5 falhas / 15 min por e-mail; 20 / 15 min por hash de IP. Mensagem única: "E-mail ou senha inválidos."
- **Reset**: outro admin emite senha temporária (72 h, troca obrigatória). Sem e-mail. Único admin esquecido: `scripts/seed-admin.mjs --redefinir-email` na máquina de quem tem Wrangler. Sem rota pública de setup, porque um token na internet é superfície a mais e o `wrangler d1 execute` já é o passo privilegiado.
- **Último admin**: o `UPDATE` só grava se `COUNT(ativo) > 1`.
- **Auditoria**: mesma `batch` da mutação. Leitura de 24 meses no painel. Sem senha nem token no resumo.
- **LGPD**: nome e e-mail da equipe. IP só como hash com pepper. Sem formulário público. Página `/privacidade`.

## Visual design and contrast

Referência: Figma opção A "Pôster vintage" (home desktop, home mobile, catálogo). As outras páginas reusam cabeçalho, rodapé, paleta e tipo. O MCP do Figma não foi aberto nesta rodada; o implementador confere os três quadros e não inventa uma home diferente.

Tokens em `src/styles/global.css`:

| Token | Hex | Uso |
| --- | --- | --- |
| --creme | `#F9E9C8` | fundo da página |
| --creme-claro | `#FBF3E2` | cartão |
| --papel | `#F2DCB5` | faixa alternada |
| --marinho | `#0F2A48` | texto e filete |
| --painel | `#16335C` | faixa escura, texto claro em cima |
| --boina | `#284C7A` | link sublinhado |
| --laranja | `#D35013` | fundo de CTA |
| --laranja-escuro | `#B8460F` | texto branco pequeno quando o laranja queimado não alcança 4,5:1 |
| --pessego | `#F8CE99` | marca-texto atrás de texto marinho |
| --dourado | `#EAA526` | enfeite ou texto sobre marinho |

Fontes auto-hospedadas pelo fontsource, `font-display: swap`: Lilita One nos títulos em caixa-alta, Alegreya no texto, Nunito em rótulo e botão. Ícones são SVG de contorno 2 px no próprio componente (não o pacote `lucide` no cliente). A pata preenchida marca o nome.

O CSP de `contracts/http.md` não lista `data:` nem `unsafe-inline`. O Vite, no padrão, embute arquivo pequeno como `data:` e o Astro embute o módulo de copiar a chave quando ele cabe em `assetsInlineLimit` (4 kB). Os dois quebram `font-src 'self'` e `script-src 'self'`. Por isso `vite.build.assetsInlineLimit` é `0`: `.woff2` e o script saem como arquivos em `/_astro/`. O QR PIX é `GET /doar/qr` (`image/svg+xml`) num `<img src="/doar/qr">`, não um `data:image/svg+xml`. Não afrouxar o CSP para “consertar” a imagem, a fonte ou o botão.

Contraste calculado por luminância relativa WCAG (script local em 2026-11-20). AA normal = 4,5:1. AA texto grande = 3:1. Texto grande = ≥ 24 px ou negrito ≥ 18,67 px. Por isso o branco no laranja usa negrito de pelo menos 19 px (o 16 px pedido no briefing não é texto grande e o par dá 4,26:1, abaixo de 4,5).

| Texto | Fundo | Razão | Uso |
| --- | --- | --- | --- |
| marinho | creme | 12,12 | corpo |
| marinho | creme-claro | 13,16 | corpo em cartão |
| marinho | papel | 10,85 | corpo em faixa |
| marinho | pêssego | 9,88 | texto no marca-texto |
| painel | creme | 10,54 | texto secundário |
| boina | creme | 7,28 | link, sempre sublinhado |
| branco negrito ≥ 19 px | laranja | 4,26 | CTA. Passa como texto grande. Proibido abaixo disso |
| branco | laranja-escuro | 5,36 | botão com texto menor que 19 px |
| dourado | marinho | 6,86 | texto decorativo sobre faixa escura |
| dourado | creme | 1,77 | proibido |
| pêssego | creme | 1,23 | proibido como texto |
| laranja | creme | 3,56 | proibido como texto corrido |

Foco visível: anel 2 px marinho, offset 2 px, nos fundos claros; anel creme nos fundos escuros.

Assets (o implementador copia e otimiza; esta rodada não commita):

| Origem em `~/Documents/WebDev/_brand/cao-quixote/` | Destino |
| --- | --- |
| `assets/logo_600.png` | `public/brand/logo.webp` |
| `assets/dog_panel.png` | `public/brand/cao-lendo.webp` |
| `assets/cta_box.png` | `public/brand/caixa-megafone.webp` |
| `assets/post-instagram-1.png` | `public/brand/og.webp` (Open Graph) |

`logo.jpg` e `post1.png` são duplicatas menores; preferir os arquivos de `assets/`. Largura e altura no `<img>` iguais às intrínsecas (cão 314×400; logo cabeçalhos em torno de 64 px de altura, arquivo fonte 600). `loading="lazy"` fora do hero; o hero não é lazy.

## Testing

| Script | Comando | Gate |
| --- | --- | --- |
| lint | `eslint . --max-warnings 0 && prettier --check .` | sim |
| typecheck | `wrangler types && astro check` | sim |
| test | `vitest run` | sim |
| build | `astro build` | sim |
| test:e2e | `playwright test && node scripts/lighthouse.mjs` | sim |

Playwright `webServer`: `npx wrangler dev --persist-to .wrangler/e2e-state --port 4321`. Sem `--local` nesse comando: no Wrangler 4 o `dev` já é local e a flag foi removida. `globalSetup` apaga e recria `.wrangler/e2e-state`, aplica a migração com `--local --persist-to .wrangler/e2e-state` e semeia o admin de teste. O uso local continua em `.wrangler/state`. O Wrangler lê o `PASSWORD_PEPPER` de `.dev.vars` na raiz, não da pasta de persistência: o setup pode gravar o pepper do e2e nesse arquivo só enquanto o Playwright roda, e o `globalTeardown` devolve o arquivo anterior (ou apaga, se não existia) antes de `scripts/lighthouse.mjs`. O pepper de quem usa o site local não fica substituído.

Casos de unidade e de ponta a ponta estão nas tasks e nos contratos. Lighthouse só contra o build, rotas `/`, `/catalogo`, `/contato`, form factor mobile, categorias performance, accessibility, best-practices, seo, mínimo 90. Não pular `errors-in-console` nem `inspector-issues`. `is-on-https` pode continuar pulado no HTTP local. Fixture de imagem pequena para não derrubar a nota com um JPEG de 5 MB.

## Risks

| Risco | Efeito | Mitigação |
| --- | --- | --- |
| HTML do Worker passa de 10 ms | erro 1102 | páginas com uma query, sem `sharp`, sem framework no cliente; se estourar, tirar a home do cache miss pesado e simplificar o template antes de cogitar plano pago |
| Login com 40.000 iterações ainda passa de 10 ms em produção | 1102 no login | medir uma vez com `wrangler tail` no preview; se a CPU do login passar de 8 ms, baixar a constante para 30.000 no módulo compartilhado e no seed. Não subir de 40.000 na v1 |
| 100.000 HTML/dia | erro 1027 | assets e R2 fora do Worker; documentar no quickstart. Um sebo não chega perto |
| Cache de 30 s em datacenter diferente | visitante vê o status antigo por até 30 s | dentro dos 60 s da spec. Não depender de purge global |
| Lighthouse no `astro dev` | nota falsa | o script mede o `wrangler dev` do build |
| Ids remotos de D1 ainda não existem | deploy remoto não tem para onde ir | placeholder que falha; local segue |
| Figma não consultado pixel a pixel | home diferente do quadro | tasks mandam abrir os três quadros e usar os tokens daqui |
| Deploy de preview com secrets acionado por branch de fork | vazamento do token Cloudflare | `workflow_run` filtrado por `head_repository == repository`, sem `pull_request_target`, permissões mínimas |
| `r2.dev` em produção | limite de taxa e imagens falhando | domínio próprio no bucket assim que o DNS estiver na Cloudflare |
| Repo privado e Actions | minutos acabam se alguém religar rebuild por edição | proibido no desenho. CI de PR continua, e é pouco para este tamanho |

## Complexity Tracking

Nenhuma violação da constituição. Nada a justificar.
