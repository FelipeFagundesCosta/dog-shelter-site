# Research: Site v1 do Cão Quixote

Decisões da Fase 0. Cada item fecha um ponto que mudaria o desenho se estivesse errado. Fontes conferidas em 2026-11-20.

## 1. Versão do Astro e do Node

- **Decision**: Astro `5.18.2` com `@astrojs/cloudflare@12.6.13`. Node de build e CI: `20.19` (`.nvmrc` com `20`, `engines.node` `>=20.19.0`). TypeScript `5.9.3`.
- **Rationale**: O `ci.yml` já usa Node 20 e o `gates.sh` exige Node ≥ 20. O `npm view astro@5.18.2 engines` declara `18.20.8 || ^20.3.0 || >=22.0.0`. O guia da Cloudflare (Astro em Workers) afirma que Astro 6 e 7 exigem Node `22.12.0` ou mais novo, e que o adapter 12 é o par do Astro 5. ESLint 10 exige Node `^20.19.0`; por isso o CI deve fixar `20.19`, não um 20.0 antigo.
- **Alternatives considered**: Astro 6/7 com adapter 13/14. Recusado: quebra o Node 20 do pipeline. TypeScript 7. Recusado: `typescript-eslint@8.73.0` aceita TypeScript `<6.1.0`. Vitest 5. Recusado: engines `^22.12.0 || ^24 || >=26`. Fica Vitest `4.1.12` (`^20 || ^22 || >=24`). Lighthouse 13. Recusado: engines `>=22.19`. Fica `lighthouse@12.8.2` (`>=18.16`).

## 2. Onde o HTML público é gerado

- **Decision**: Astro com `output: 'server'` no adapter Cloudflare. Páginas públicas que leem o D1 são renderizadas no Worker. CSS, fontes, ícones e arquivos de `public/` saem como Static Assets (pedido ilimitado e grátis). Capas e fotos saem de um bucket R2 público, sem passar pelo Worker.
- **Rationale**: O status "reservado" precisa aparecer em até 60 segundos (FR-015, SC-004). Rebuild via GitHub Actions leva minutos e, em repositório privado, consome a franquia de Actions (cerca de 2.000 minutos/mês no GitHub Free, medidos em dólares de compute). Pagefind indexa o HTML no build e fica velho até o próximo deploy. Worker Free: 100.000 invocações/dia e 10 ms de CPU; pedido a Static Asset não conta. Um sebo não chega perto de 100.000 HTML/dia. Imagem pelo Worker contaria: 24 capas numa página queimariam a cota. R2: 10 GB-mês, egress grátis, 1 milhão de escritas classe A e 10 milhões de leituras classe B por mês.
- **Alternatives considered**: Site 100% estático + `repository_dispatch` a cada gravação. Recusado pela latência e pelos minutos. Pagefind. Recusado pelo índice velho. Proxy de imagem no Worker. Recusado pela cota de pedidos. Workers Cache (produto novo, cache na frente do Worker). Recusado: está em outro modelo de cobrança, passa a tarifar asset estático, e o changelog do adapter marca o provider `cacheCloudflare()` como beta. Usar a Cache API (`caches.default`) com TTL de 30 segundos. O Worker ainda executa para consultar o cache (o pedido conta), mas a CPU e a leitura D1 caem no acerto. O cache da Cache API não replica entre datacenters; o TTL, e não um purge global, é o que garante os 60 segundos.

## 3. CPU, senha e o que não fazer no pedido

- **Decision**: PBKDF2-SHA-256 via `crypto.subtle.deriveBits`, 40.000 iterações, sal de 16 bytes por pessoa, 256 bits, formato `pbkdf2-sha256$40000$<sal hex>$<hash hex>`. Segredo `PASSWORD_PEPPER` (wrangler secret / `.dev.vars`) entra antes da derivação e não vai para o D1. Comparação em tempo constante. Hash só no login e na troca de senha, nunca em cada página.
- **Rationale**: Workers Free corta em 10 ms de CPU por invocação (espera de rede e D1 não conta). Medidas públicas de PBKDF2-SHA-256 com 100.000 iterações ficam em torno de 20 ms e estouram o limite de forma consistente. O runtime também rejeita uma única chamada acima de 100.000 iterações, então o número OWASP de 600.000 não cabe numa chamada. 40.000 iterações cabe com folga para o resto do login. O pepper torna um vazamento só do D1 inútil para ataque offline. A pausa de 5 falhas em 15 minutos limita tentativa online. Argon2 em WASM estoura CPU e tamanho. Não há plano pago no orçamento.
- **Alternatives considered**: 100.000 iterações porque a página de limites admite folga quando o estouro é infrequente. Recusado: login é estouro consistente, e o mesmo documento diz que aí a invocação é encerrada (erro 1102). 600.000 em várias chamadas. Recusado: continua acima de 10 ms. E-mail de reset. Recusado: exige serviço de envio.

## 4. Sessão, CSRF e primeiro acesso

- **Decision**: Cookie `__Host-cq_session`; `HttpOnly`; `Secure`; `SameSite=Lax`; `Path=/`; sem `Domain`. Valor: 32 bytes aleatórios em base64url. No D1 guarda-se só o SHA-256. Expira 12 horas após a última atividade, com renovação no máximo a cada 1 hora para não escrever em todo clique. CSRF: token de 32 bytes na linha da sessão, campo oculto `csrf` em todo POST. Logout apaga a linha. Não usar `Astro.session` (o adapter 12 guarda sessão em KV; o KV grátis tem 1.000 escritas/dia).
- **Rationale**: O guia do Astro 5 mostra bindings em `Astro.locals.runtime.env` e avisa que sessão do framework pede um namespace KV. D1 já está no desenho e sobra cota de escrita para um punhado de logins. `SameSite=Lax` não substitui o CSRF exigido pela spec.
- **Alternatives considered**: JWT no cookie. Recusado: não dá para revogar no logout sem lista de bloqueio. Setup por URL com token de uso único. Recusado: superfície pública e condição de corrida para "ser o primeiro admin". O primeiro admin nasce de `scripts/seed-admin.mjs` + `wrangler d1 execute --local|--remote`, que recusa se já existir admin ativo. A mesma ferramenta, com `--redefinir-email`, é a recuperação quando só existe uma pessoa.

## 5. Busca

- **Decision**: Busca e filtros são a própria página `/catalogo` com query string, SQL no D1, sem JavaScript de busca. Colunas `titulo_norm`, `autor_norm`, `genero_norm` gravadas na edição (minúsculas, sem acento). `LIKE` com curingas escapados, termo cortado em 40 caracteres (o D1 limita o padrão `LIKE` a 50 bytes). Página de 24. Ordenação: publicado mais recente primeiro. Filtro inicial: `disponivel`.
- **Rationale**: 500 livros é uma leitura barata se a query não varre texto gigante. HTML completo ajuda SEO e Lighthouse. URL compartilhável cumpre FR-008 e FR-009.
- **Alternatives considered**: Pagefind. Recusado no item 2. Endpoint JSON + filtro no navegador. Recusado: lista vazia para quem não executa JS e pior para o índice.

## 6. PIX e QR

- **Decision**: Payload EMV estático, sem a tag 54 (valor). GUI `br.gov.bcb.pix`. Nome e cidade em ASCII maiúsculo, 25 e 15 caracteres. CRC16/CCITT-FALSE (polinômio `0x1021`, inicial `0xFFFF`) no campo 63. QR em SVG com `uqr@0.1.3` (`renderSVG`), sem `sharp` e sem canvas. A chave também aparece em texto selecionável.
- **Rationale**: Doação sem valor fixo (premissa da spec). `sharp` não roda no Worker. Vetor de teste travado no contrato `contracts/pix.md`.
- **Alternatives considered**: API de um PSP. Recusado: custo e dado de terceiro. Biblioteca `qrcode` com binding nativo. Recusado pelo risco de API de Node no Worker.

## 7. Imagens

- **Decision**: Upload valida magic bytes (JPEG, PNG, WebP) e tamanho ≤ 5 MB. Grava o original no R2 com chave `livros/<id>/<aleatorio>.<ext>` ou `caes/...`, `Cache-Control: public, max-age=31536000, immutable`. A URL pública é `R2_PUBLIC_BASE_URL` + chave. Não transcodifica no pedido.
- **Rationale**: Transcodificar estoura os 10 ms. A URL com aleatório muda quando a imagem muda, então o cache longo é seguro. O teste de Lighthouse usa fixture pequena; o painel avisa quando o arquivo passa de 300 KB, sem recusar até os 5 MB da spec.
- **Alternatives considered**: Cloudflare Images. Recusado: pago.

## 8. Ferramentas de qualidade

- **Decision**: ESLint `10.15.0` + `typescript-eslint@8.73.0` + `eslint-plugin-astro@3.2.1` + `eslint-plugin-jsx-a11y@6.10.2`. Prettier `3.10.1` dentro do script `lint`. Vitest `4.1.12` (`vitest run`). Playwright `@playwright/test@1.65.1` e `@axe-core/playwright@4.14.0`. Lighthouse `12.8.2` no script `test:lighthouse`, chamado no fim de `test:e2e`, contra o build (`wrangler dev`), nas rotas `/`, `/catalogo` e `/contato`, perfil mobile, mínimo 90 em performance, accessibility, best-practices e seo.
- **Rationale**: O `gates.sh` só enxerga `lint`, `typecheck`, `test`, `build` e `test:e2e`. Lighthouse precisa estar dentro de `test:e2e` para reprovar o ciclo. Rodar Lighthouse no `astro dev` (Vite) não chega a 90; o alvo é o build.
- **Alternatives considered**: só axe, Lighthouse manual. Recusado: a constituição e o SC-006 exigem a nota, e o que não entra no gate não segura a entrega.

## 9. O que o repositório já tem

- **Decision**: Não há aplicação. O CI em `.github/workflows/ci.yml` permanece o portão (checkout, Node, Playwright chromium se existir config, `scripts/gates.sh`). Deploy novo vai em `.github/workflows/deploy.yml`, disparado quando o workflow CI termina com sucesso. Produção só a partir da `main`, no GitHub Environment `production` com revisor. Preview no mesmo fluxo para as outras branches. Nada de Vercel, GitHub Pages ou Netlify.
- **Rationale**: Lido no próprio `ci.yml` e no `docs/contexto.md` (projeto sem feature em produção).
