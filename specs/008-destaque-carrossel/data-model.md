# Data model: Destaque para adoção e carrossel na home

Não há entidade nova nem migração. O que muda é quais linhas entram em cada região da home e a ordem delas.

## Cão (tabela `caes`, já existente)

Colunas usadas: `id`, `slug`, `nome`, `historia`, `custeado`, `foto_chave`, `publicado`, `disponivel_para_adocao`, `ordem`.

Fora do cartaz e da fileira: `sexo`, `porte`, castração, vacina. Essas colunas não existem e não serão criadas.

Regras:

- Publicado: `publicado = 1`. Rascunho nunca aparece na home, mesmo com a marca de adoção.
- Disponível para adoção: publicado e `disponivel_para_adocao = 1`.
- História tem entre 1 e 5000 caracteres. O cartaz mostra no máximo 180, cortando no último espaço antes do limite e acrescentando `…`. Se não houver espaço, corta nos 180. Se a história tiver até 180, mostra inteira, sem reticências.
- `custeado` continua só no `CaoCard` da fileira. O cartaz não mostra "O sebo custeou".

## Ordem na home

Função pura `ordenarCaesHome` em `src/lib/carrossel.ts`. A página ordena depois da consulta (SQLite não tem collation pt-BR).

1. Quem tem `disponivel_para_adocao = 1` vem antes de quem tem `0`.
2. No mesmo grupo, `ordem` crescente.
3. Na mesma ordem, `nome` com `localeCompare('pt-BR', { sensitivity: 'base' })`.

O cartaz é essa lista filtrada em `disponivel_para_adocao === 1`, na mesma ordem. O primeiro é o que aparece ao abrir.

A página `/adocao` não usa essa função. Continua `SQL_CAES_ADOCAO`: publicados com a marca, `ORDER BY ordem ASC, nome ASC`.

## Consultas

- `SQL_CAES_HOME`: publicados, sem `LIMIT`, traz `disponivel_para_adocao`. O `WHERE` não filtra a marca. A ordem exibida é a função, não a ordem do SQL.
- `SQL_CAES_ADOCAO_HOME`: deixa de existir. A home não faz a segunda consulta.
- `SQL_CAES_ADOCAO`: intocada. Serve `/adocao`.
- `SQL_ESTANTE_HOME`: continua `publicado = 1 AND status = 'disponivel'`, `ORDER BY numero DESC`, `LIMIT 8` (hoje é 4). Reservado, vendido e rascunho continuam de fora.

## Rótulo do segundo botão

`rotuloVerAdocao(n)`:

- `n === 1` → `Ver a adoção`
- `n > 1` → `Ver os ${n} para adoção`
- `n < 1` não é chamado: o cartaz não existe.

`n` é o tamanho da lista do cartaz (publicados com a marca), não conta rascunho.

## Quando o script anda sozinho

`deveAutomatizar({ itens, transborda, reduzMovimento, pausaUsuario })` é verdadeiro só se `itens > 1` e `transborda` e não `reduzMovimento` e não `pausaUsuario`.

`transborda` no DOM: `trilho.scrollWidth > trilho.clientWidth + 1`. No modo `pagina`, dois slides de 100% transbordam. No modo `faixa`, três cartões que cabem inteiros não transbordam.

## Seeds (só linhas de exemplo)

`scripts/seed-exemplo.sql`, no `INSERT` de `caes`, acrescentar Nino sem colocá-lo no `UPDATE` da marca:

- id `ex-c5`, slug `nino-exemplo05`, nome `Nino (exemplo)`, história `Chegou adulto (exemplo)`, custeado `Consulta (exemplo)`, `publicado = 1`, `ordem = 5`, datas `2025-03-01T00:00:00Z`.

Ficam como já estão: Mel `ex-c1` e Thor `ex-c2` publicados com marca, Luna `ex-c3` publicada sem marca, Bidu `ex-c4` rascunho com marca.

`scripts/seed-e2e.sql`:

- Cão `c5`, slug `luna-e2e00005`, nome `Luna (exemplo)`, história `História curta (exemplo)`, custeado `Ração e vet (exemplo)`, `publicado = 1`, `ordem = 5`, sem `UPDATE` da marca.
- Livro `e2e-l5`, código `CQ-0005`, `numero = 5`, título `Vidas Secas (exemplo)`, autor `Graciliano Ramos (exemplo)`, gênero Romance, normas em minúsculas sem acento no padrão dos outros inserts, conservação `bom`, preço `1800`, status `disponivel`, `publicado = 1`, `capa_chave` NULL, data `2025-01-01T00:00:00Z`.
- `UPDATE sequencias SET valor = 5 WHERE nome = 'livro'`.

Não editar `scripts/seed-admin.sql` nem `scripts/seed-e2e-admin.sql`.

Ordem esperada no e2e, na fileira: Rex (c1, ordem 1, marca), Nina (c3, ordem 3, marca), Thor (c4, ordem 4, sem marca), Luna (c5, ordem 5, sem marca). Oculto (c2) não aparece. Cartaz: Rex, depois Nina. Botão: `Ver os 2 para adoção`.

Ordem esperada no exemplo: Mel, Thor, Luna, Nino. Cartaz: Mel, depois Thor. Bidu não aparece.
