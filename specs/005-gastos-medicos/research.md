# Research: Categoria de gasto Gastos médicos

## Decision: manter a chave `castracao`

**Decision**: O código gravado e o `CHECK` continuam `castracao`. Só o rótulo em `CATEGORIA_LABEL` muda para "Gastos médicos". Não há arquivo `migrations/0004_*.sql`.

**Rationale**: `migrations/0001_init.sql` define `categoria IN ('alimentacao', 'castracao', 'medicamentos', 'cuidados', 'outros')` e o índice `idx_transparencia_mes`. SQLite 3.45.1 (o binário local) responde `syntax error` a `ALTER TABLE ... DROP CONSTRAINT`. Trocar o token exigiria criar outra tabela, copiar as linhas, apagar a antiga, renomear e recriar o índice. Um erro nessa cópia some com lançamento. A spec pede que os lançamentos antigos continuem visíveis. Com a chave estável, a barra soma as linhas velhas e as novas no mesmo grupo, porque `BarrasMes.astro` agrupa por `item.categoria`.

**Alternatives considered**: Migrar para `gastos_medicos` com tabela nova. Rejeitada: o ganho é só um nome de coluna interno, e o risco é o dado publicado. Reescrever `0001_init.sql` foi proibido, porque bancos já aplicados não relêem essa migração.

## Decision: cruz médica `cross`, sem pacote

**Decision**: Acrescentar a chave `cross` em `src/components/Icone.astro` com o path do ícone `cross` do Lucide Static 0.544.0 (ISC), um único `<path>`. `BarrasMes.astro` aponta `castracao` para `"cross"`. A tesoura permanece no mapa de ícones e deixa de ser usada nessa barra.

**Rationale**: O desenho da tesoura contradiz o nome novo. O componente já monta SVG com `viewBox="0 0 24 24"`, `fill="none"`, `stroke`, `stroke-width="2"`. O path do Lucide encaixa nesse invólucro. Não é `data:`. Não pede dependência. Tamanho continua 22. Cor continua `var(--marinho)` na faixa clara e `var(--pessego)` quando `iconePainel` é verdadeiro (`/doar`).

**Alternatives considered**: Manter a tesoura. Rejeitada: a pessoa continuaria lendo a barra como castração. Instalar `lucide`. Rejeitada: o projeto não tem esse pacote e a constituição pede dependência mínima. Usar coração ou pílula. Rejeitada: coração já é outro ícone; pílula já é Medicamentos.

Path (só o `d`, sem aspas de atributo SVG em volta do componente):

```text
M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z
```

Fonte primária: `https://unpkg.com/lucide-static@0.544.0/icons/cross.svg`, conferido em 2026-11-21.

## Decision: uma descrição de seed muda; a história do cão não

**Decision**: Em `scripts/seed-e2e.sql`, a linha `t2` troca a descrição `Castração (exemplo)` por `Gastos médicos (exemplo)`. Categoria continua `'castracao'`, valor continua `30000`. `scripts/seed-exemplo.sql` não muda: `Mutirão (exemplo)`, `Duas cirurgias (exemplo)` e `Castração e vacinas (exemplo)` ficam.

**Rationale**: A página `/transparencia` imprime `valor — descrição`. Na suíte, "Castração (exemplo)" é o nome antigo da categoria na lista do mês. No exemplo longo, as descrições não são o nome da categoria, e o custeio da Mel é narrativa permitida pela spec.

**Alternatives considered**: Trocar também "Castração e vacinas (exemplo)". Rejeitada pela FR-008. Deixar "Castração (exemplo)". Rejeitada: a transparência da suíte ainda mostraria Castração.

## Decision: emenda na design-spec, cartaz intacto

**Decision**: O implementador acrescenta uma emenda em `design/design-spec.md` e ajusta a frase da emenda de 21/11/2026 que ainda diz que a categoria Castração permanece. PNG, `design/figma-fonte/` e `design/frontend.json` não mudam.

**Rationale**: O Tester de Front-end compara com a design-spec. O cartaz ainda desenha tesoura e "Castração" (`figma-fonte/opcao-a-home-desktop.txt`, `SPLIT`). A feature 004 já estabeleceu que uma emenda escrita prevalece sobre o cartaz sem redesenhar PNG.

**Alternatives considered**: Atualizar os PNG. Rejeitada: fora do pedido e a emenda anterior explicitamente não mexe nos quadros.

## Decision: harness

**Decision**: Harness iniciado depois do specify e verificado depois do plano. A incerteza era a chave interna e o ícone, não a escolha de framework.

**Rationale**: A stack já está fixada no repositório. As afirmações que mudariam o desenho (CHECK, mapa único, seed, Lucide) foram conferidas na fonte primária. Ver `harness/verification.md`.

**Alternatives considered**: Pular o harness. Rejeitada: a troca de CHECK era a única decisão que podia quebrar dado publicado.
