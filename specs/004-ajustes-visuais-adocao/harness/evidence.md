# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: `a:visited` forces `--boina` over `.btn-prim` white.
- Source: src/styles/global.css:123-131 and src/styles/global.css:216-238
- Locator: rules `a:visited` and `.btn-prim`
- Excerpt: "a:visited { color: var(--boina); }" and ".btn-prim { color: var(--branco); }"
- Supports: plan.md research 1 / mission 1

## E002
- Claim: Contrast of the palette tokens used on buttons.
- Source: src/styles/global.css:8-21 plus the contrast function run on those hex values
- Locator: `:root` custom properties `--laranja`, `--boina`, `--marinho`, `--branco`
- Excerpt: "--laranja: #d35013; --boina: #284c7a; --marinho: #0f2a48; --branco: #ffffff"
- Supports: spec.md FR-002 / plan.md constraints

## E003
- Claim: Donation boxes are gridded on the home only, with unequal margins.
- Source: src/pages/index.astro:197, src/pages/doar-livros.astro:34-55, src/styles/global.css:2054-2089
- Locator: `.par-caixas` usage and `.caixa-aceita` margin
- Excerpt: "home wraps both sections in par-caixas; doar-livros does not"
- Supports: research.md section 2

## E004
- Claim: The fourth home number counts castration ledger rows.
- Source: src/lib/impacto.ts:12-44 and src/pages/index.astro:136-139
- Locator: `SQL_CASTRACOES` and the fourth `.stat-card`
- Excerpt: "COUNT categoria castracao; rotulo castrações pagas"
- Supports: contracts/adocao.md

## E005
- Claim: There is no adoption column in the applied schema.
- Source: migrations/0001_init.sql:95-106 and migrations/0002_acesso.sql
- Locator: `CREATE TABLE caes`
- Excerpt: "publicado INTEGER NOT NULL DEFAULT 0; no disponivel_para_adocao"
- Supports: data-model.md

## E006
- Claim: SQLite documents ADD COLUMN with a CHECK constraint.
- Source: https://www.sqlite.org/lang_altertable.html
- Locator: section on adding columns with CHECK
- Excerpt: "When adding a column with a CHECK constraint"
- Supports: research.md section 6

## E007
- Claim: Hero, nav and book-card layout match the stated causes.
- Source: src/styles/global.css:704-767, src/styles/global.css:1315-1370, src/components/LivroCard.astro:59-68
- Locator: `#menu-principal a.nav-cta`, `.hero-grade`, `hr.fio-card`
- Excerpt: "margin-left auto at 1024; hero minmax 520px; hr inside a plain div"
- Supports: research.md sections 3, 4 and 5

## E008
- Claim: Seeds and the transparency test constrain the safe data change.
- Source: scripts/seed-exemplo.sql:61-65, scripts/seed-e2e.sql:7 and :37, tests/e2e/transparencia.spec.ts:7, tests/e2e/home-contato.spec.ts:49
- Locator: INSERT caes, instagram_url NULL, getByText Castração, Ainda não informado count 4
- Excerpt: "three published dogs; e2e instagram null; transparency expects Castração"
- Supports: data-model.md seeds
