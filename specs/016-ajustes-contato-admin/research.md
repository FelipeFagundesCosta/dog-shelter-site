# Research: Ajustes de contato, admin e animais

## Decision: manter a stack atual
- **Decision**: Astro 5 + TypeScript strict + D1/R2 no Cloudflare, Vitest e Playwright. Sem dependência nova.
- **Rationale**: o repositório já entrega o site e o painel nessa stack. Node instalado: v24.24.0 (`engines`: `>=20.19.0`).
- **Alternatives considered**: reescrever rotas noutro framework — fora de escopo e contra o código existente.

## Decision: um helper `urlInstagram` em `src/lib/instagram.ts`
- **Decision**: exportar `urlInstagram(valor: string | null | undefined): string | null`. Regras: `null`/vazio/só espaços → `null`; `@usuario` → `https://instagram.com/usuario`; URL `http(s)` que contenha `instagram.com` → a própria URL (https); usuário puro sem espaço e sem `://` → `https://instagram.com/usuario`. Cabeçalho, rodapé, contato, ficha, cartões e megafones importam esse helper. Apagar `instagramHref`/`hrefInstagram` locais.
- **Rationale**: o pedido exige um helper só. A função de contato hoje devolve o valor cru quando não começa com `@`.
- **Alternatives considered**: reutilizar só `rotuloInstagram` — esse arquivo só monta o nome acessível, não a URL.

## Decision: reserva condicionada a `instagram_url`
- **Decision**: `podeReservar = livro.status === "disponivel" && urlInstagram(settings.instagram_url) != null`. Cartões recebem esse href. Megafone aparece se o helper devolver URL.
- **Rationale**: o Instagram não aceita texto pré-preenchido; o código do livro vai na DM, com aviso na ficha e em Como comprar.
- **Alternatives considered**: manter WhatsApp na reserva — contradiz o pedido.

## Decision: seed e2e com Instagram de exemplo
- **Decision**: `scripts/seed-e2e.sql` grava `instagram_url = '@caoquixote.exemplo'`. O teste «contato sem invenção» passa a esperar 1 «Ainda não informado» (e-mail vazio).
- **Rationale**: sem Instagram no seed, os botões somem e o e2e de catálogo quebra. Com Instagram preenchido, restam só o e-mail vazio depois de tirar Endereço e Horário.
- **Alternatives considered**: configurar Instagram só dentro de um teste — o seed padrão deixaria a ficha sem botão e o `catalogo.spec.ts` falharia.

## Decision: `ALTER TABLE caes RENAME TO animais`
- **Decision**: `migrations/0004_animais.sql` só renomeia. Não recria a tabela. UNIQUE de `slug`, CHECKs e a coluna `disponivel_para_adocao` (0003) acompanham o rename no SQLite/D1. Não editar 0001–0003. Consultas passam a `FROM animais` / `INTO animais` / `UPDATE animais`. Seeds também.
- **Rationale**: o pedido manda rename; não há FK apontando para `caes`.
- **Alternatives considered**: criar `animais` e copiar — mais risco e o pedido pede RENAME.

## Decision: recriar `transparencia_itens` em `0005`
- **Decision**: `migrations/0005_transparencia_categorias.sql` cria tabela nova com CHECK incluindo `transporte` e `hospedagem`, copia os dados, apaga a antiga, renomeia e recria `idx_transparencia_mes`. Validar a categoria no POST do admin contra `CATEGORIA_LABEL` (ou lista equivalente) e responder 400 se inválida.
- **Rationale**: SQLite/D1 não altera CHECK existente.
- **Alternatives considered**: editar 0001 — proibido.

## Decision: ordem e ícones das barras
- **Decision**: ordem `alimentacao`, `castracao`, `medicamentos`, `cuidados`, `transporte`, `hospedagem`, `outros`. Ícones: `transporte` → novo ícone simples `truck` (ou `arrow` se o implementador preferir um já existente que leia como deslocamento; preferência: `truck` Lucide traço 2); `hospedagem` → `pin` já existente.
- **Rationale**: categoria fora de `ordem` hoje não aparece. `pin` já existe; transporte pede um ícone distinto.
- **Alternatives considered**: reusar `box` para os dois — pouco distinguível.

## Decision: erros do animal no padrão do livro
- **Decision**: novo e edição renderizam `div.erros` como `src/pages/admin/livros/novo.astro` 58–68. Validar tamanhos no servidor. `accept="image/jpeg,image/png,image/webp"`. Texto visível «JPEG, PNG ou WebP, até 5 MB.» Preservar valores no redisplay. Mover páginas para `src/pages/admin/animais/`.
- **Rationale**: o 400 hoje volta o formulário vazio, sem mensagem.
- **Alternatives considered**: só o `accept` — não cobre POST direto nem o 500 de tamanho.

## Decision: rotas novas, 404 nas antigas
- **Decision**: páginas em `src/pages/animais/` e `src/pages/admin/animais/`. Apagar `src/pages/caes/` e `src/pages/admin/caes/`. Sem redirect. `CaoCard.astro` vira `AnimalCard.astro`. Classes CSS `cao-*` podem ficar.
- **Rationale**: Felipe: sem páginas legadas.
- **Alternatives considered**: redirect 301 — recusado no pedido corrigido.

## Decision: autor da ficha
- **Decision**: `.autor-ficha { font-size: clamp(1.5rem, 2.2vw, 2rem); }`. Em 1440 px isso fica abaixo do h1 da ficha (3,25 rem a partir de 1200 px).
- **Rationale**: o pedido sugere esse clamp; o tester de front confere a hierarquia.
- **Alternatives considered**: 1,5 rem fixo — menos fluido, ainda aceitável se o clamp falhar contraste/hierarquia.

## Decision: design-spec e frontend.json
- **Decision**: emenda em `design/design-spec.md` (rótulos Animais, rotas `/animais`, CTAs Instagram, autor maior, categorias novas, contato sem Endereço/Horário). Atualizar rotas em `design/frontend.json`. PNG e `figma-fonte/` ficam como histórico do Figma.
- **Rationale**: AGENTS.md manda atualizar a referência quando o design muda; a auditoria lê `frontend.json`. PNG do Figma antigo já convive com emendas.
- **Alternatives considered**: redesenhar PNG — o Figma original não muda nesta tarefa.

## Decision: livro com o mesmo furo de tamanho
- **Decision**: registrar. Novo livro tem `maxlength` no HTML, mas o POST não valida teto de título/autor/gênero; edição nem tem `maxlength`. POST direto pode estourar o CHECK e virar 500. Não corrigir nesta entrega.
- **Rationale**: o pedido manda só registrar.
- **Alternatives considered**: corrigir junto — fora de escopo.

## Decision: teste pré-existente do cabeçalho
- **Decision**: não alterar medições de `tests/e2e/cabecalho-disposicao-cq019c.spec.ts`. Se o array `LINKS` citar «Cães ajudados», trocar só essa string para «Animais ajudados». Relatar a falha da folga a 1024 px rolado se ainda ocorrer.
- **Rationale**: o Felipe ainda não decidiu essa folga.
- **Alternatives considered**: afrouxar o mínimo de 24 px — proibido.
