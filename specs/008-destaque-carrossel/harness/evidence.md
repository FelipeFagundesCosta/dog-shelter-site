# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: `caes` não tem colunas de sexo, porte, castração ou vacina.
- Source: migrations/0001_init.sql CREATE TABLE caes; migrations/0003_adocao.sql
- Locator: CREATE TABLE caes / ADD COLUMN disponivel_para_adocao
- Excerpt: "ADD COLUMN disponivel_para_adocao INTEGER NOT NULL DEFAULT 0"
- Supports: spec.md FR-009 / mission #1

## E002
- Claim: Não há biblioteca de carrossel instalada.
- Source: package.json dependencies e devDependencies
- Locator: chave dependencies
- Excerpt: "grep swiper|embla|keen-slider|glide não achou ocorrência"
- Supports: plan.md Primary Dependencies / mission #1

## E003
- Claim: As consultas da home limitam cães a 3 e livros a 4.
- Source: src/lib/impacto.ts
- Locator: SQL_CAES_HOME / SQL_ESTANTE_HOME / SQL_CAES_ADOCAO_HOME
- Excerpt: "SQL_CAES_HOME … LIMIT 3; SQL_ESTANTE_HOME … LIMIT 4"
- Supports: data-model.md Consultas

## E004
- Claim: A CSP bloqueia estilo inline e SVG em data.
- Source: src/middleware.ts função csp
- Locator: função csp
- Excerpt: "style-src 'self'; script-src 'self'"
- Supports: plan.md Constraints / mission #1

## E005
- Claim: O relógio do Playwright dispara cada timer uma vez e cobre setInterval.
- Source: node_modules/playwright-core/types/types.d.ts interface Clock
- Locator: Clock.fastForward / Clock.install
- Excerpt: "Only fires due timers at most once"
- Supports: contracts/carrossel.md Relógio no teste

## E006
- Claim: A linha do livro no mobile depende de .grade-livros.
- Source: src/styles/global.css media max-width 767px
- Locator: .grade-livros .livro-card flex-direction
- Excerpt: ".grade-livros .livro-card { flex-direction: row;"
- Supports: research.md decisão 8

## E007
- Claim: Os UPDATEs de marca não incluem a Luna do exemplo nem o Thor do e2e.
- Source: scripts/seed-exemplo.sql; scripts/seed-e2e.sql
- Locator: UPDATE caes SET disponivel_para_adocao
- Excerpt: "WHERE id IN ('ex-c1', 'ex-c2', 'ex-c4')"
- Supports: data-model.md Seeds

## E008
- Claim: Os pares de contraste do cartaz e dos pontos estão medidos nos tokens.
- Source: src/styles/global.css :root; cálculo WCAG a partir desses hex
- Locator: --laranja --laranja-tinta --creme --painel --dourado
- Excerpt: "laranja/creme 3.56; laranja/painel 2.96; laranja-tinta/creme 5.53"
- Supports: contracts/visual.md
