# Evidence Links

Pointers only. An entry records WHERE proof lives, not the proof itself.
Excerpts are capped at 25 words. IDs match curated.md (E001, E002…).

## E001
- Claim: Há três montagens locais de URL do Instagram, não um helper único.
- Source: src/components/Cabecalho.astro:23-27
- Locator: function instagramHref
- Excerpt: "if (url.startsWith(\"@\")) return `https://instagram.com/${url.slice(1)}`"
- Supports: spec.md FR-002 / plan helper único

## E002
- Claim: Contato devolve o valor cru quando não começa com @.
- Source: src/pages/contato.astro:12-15
- Locator: function hrefInstagram
- Excerpt: "if (valor.startsWith(\"@\")) return `https://instagram.com/${valor.slice(1)}`; return valor;"
- Supports: spec.md FR-002

## E003
- Claim: A ficha reserva via WhatsApp se `whatsapp_e164` existe.
- Source: src/pages/catalogo/[codigo].astro:23-26
- Locator: podeReservar / urlReserva
- Excerpt: "livro.status === \"disponivel\" && settings.whatsapp_e164 != null"
- Supports: spec.md FR-001

## E004
- Claim: CHECK de categoria não inclui transporte nem hospedagem; caes tem UNIQUE slug.
- Source: migrations/0001_init.sql:95-114
- Locator: CREATE TABLE caes / transparencia_itens
- Excerpt: "slug TEXT NOT NULL UNIQUE" / "categoria IN ('alimentacao', 'castracao', 'medicamentos', 'cuidados', 'outros')"
- Supports: spec.md FR-009 FR-014

## E005
- Claim: Novo animal não renderiza a lista `erros` no template.
- Source: src/pages/admin/caes/novo.astro:47-71
- Locator: template do formulário
- Excerpt: "Admin title=\"Novo cão\" ... form method=post ... sem div.erros"
- Supports: spec.md FR-007

## E006
- Claim: Seed e2e grava instagram_url NULL.
- Source: scripts/seed-e2e.sql:3-5
- Locator: UPDATE site_settings
- Excerpt: "whatsapp_e164 = '5511999887766', instagram_url = NULL"
- Supports: clarificação seed Instagram

## E007
- Claim: Categoria fora de `ordem` não é desenhada nas barras.
- Source: src/components/BarrasMes.astro:16-17
- Locator: const ordem
- Excerpt: "const ordem = [\"alimentacao\", \"castracao\", \"medicamentos\", \"cuidados\", \"outros\"];"
- Supports: spec.md FR-014

## E008
- Claim: Livro novo limita título/autor/gênero só com maxlength no HTML.
- Source: src/pages/admin/livros/novo.astro:28-29,72-76
- Locator: validação POST vs inputs
- Excerpt: "if (!titulo || !autor || !genero)" / "maxlength=\"160\""
- Supports: edge case livro; fora de correção
