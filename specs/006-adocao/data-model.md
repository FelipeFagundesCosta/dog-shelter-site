# Data Model: Aba e página de adoção

Não há entidade nova nem coluna nova. A coluna já está em `migrations/0003_adocao.sql`:

```sql
ALTER TABLE caes ADD COLUMN disponivel_para_adocao INTEGER NOT NULL DEFAULT 0
  CHECK (disponivel_para_adocao IN (0, 1));
```

Não editar `0001_init.sql`, `0002_acesso.sql` nem `0003_adocao.sql`.

## Quem aparece onde

| publicado | disponivel_para_adocao | `/adocao` e a seção nova | `/caes`, ficha e Cães que estamos ajudando | animais ajudados | animais para adoção |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | sim | sim | conta | conta |
| 1 | 0 | não | sim | conta | não conta |
| 0 | 1 | não | não | não conta | não conta |
| 0 | 0 | não | não | não conta | não conta |

Ordem das duas listas de adoção: `ORDER BY ordem ASC, nome ASC`. A seção da home acrescenta `LIMIT 3`. A página não limita.

Queries a exportar em `src/lib/impacto.ts`, sem alterar `SQL_ANIMAIS` nem `SQL_ANIMAIS_ADOCAO`:

```sql
-- SQL_CAES_ADOCAO
SELECT id, slug, nome, historia, custeado, foto_chave, disponivel_para_adocao
FROM caes
WHERE publicado = 1 AND disponivel_para_adocao = 1
ORDER BY ordem ASC, nome ASC

-- SQL_CAES_ADOCAO_HOME
SELECT id, slug, nome, historia, custeado, foto_chave, disponivel_para_adocao
FROM caes
WHERE publicado = 1 AND disponivel_para_adocao = 1
ORDER BY ordem ASC, nome ASC
LIMIT 3
```

`SQL_CAES_HOME` continua sem o filtro da marca e com `LIMIT 3`. O campo TypeScript `animaisAtendidos` pode manter o nome: não é rótulo visível. O texto visível muda.

## Exemplo longo (`scripts/seed-exemplo.sql`)

O `UPDATE` passa a ser:

```sql
UPDATE caes SET disponivel_para_adocao = 1 WHERE id IN ('ex-c1', 'ex-c2', 'ex-c4');
```

| id | nome | publicado | marca | Efeito |
| --- | --- | --- | --- | --- |
| ex-c1 | Mel (exemplo) | 1 | 1 | adoção, ajudados, etiqueta |
| ex-c2 | Thor (exemplo) | 1 | 1 | adoção, ajudados, etiqueta |
| ex-c3 | Luna (exemplo) | 1 | 0 | só ajudados e a lista geral |
| ex-c4 | Bidu (exemplo) | 0 | 1 | oculto |

Conta do exemplo longo: livros vendidos 1, arrecadados R$ 21,00, animais ajudados 3, animais para adoção 2.

A seção da home mostra Mel e Thor (ordens 1 e 2). Cães que estamos ajudando continua mostrando Mel, Thor e Luna.

## Suíte (`scripts/seed-e2e.sql`)

Manter Rex e Oculto. Acrescentar Nina e Thor com ids estáveis:

| id | slug | nome | publicado | marca | ordem |
| --- | --- | --- | --- | --- | --- |
| c1 | rex-e2e00001 | Rex (exemplo) | 1 | 1 | 1 |
| c2 | oculto-e2e0002 | Oculto (exemplo) | 0 | 1 | 2 |
| c3 | nina-e2e00003 | Nina (exemplo) | 1 | 1 | 3 |
| c4 | thor-e2e00004 | Thor (exemplo) | 1 | 0 | 4 |

História curta de Nina e de Thor: um texto de exemplo, no mesmo formato de Rex (`História curta (exemplo)` / `Ração e vet (exemplo)`), para o cartão ter o que mostrar. Não usar nome de animal real.

Conta da suíte: animais ajudados 3 (Rex, Nina, Thor), animais para adoção 2 (Rex, Nina).

`/adocao` mostra Rex e Nina, não Thor e não Oculto. `/caes` mostra Rex, Nina e Thor, não Oculto. A home, seção nova, mostra Rex e Nina. Cães que estamos ajudando mostra os três publicados (o limite é 3).

O teste do aviso vazio executa, no estado `.wrangler/e2e-state`, `UPDATE caes SET disponivel_para_adocao = 0` e, no `finally`, `UPDATE caes SET disponivel_para_adocao = 1 WHERE id IN ('c1', 'c2', 'c3')`. O `c4` permanece 0.

## Rótulos visíveis

| Antes | Depois | Onde |
| --- | --- | --- |
| animais atendidos | animais ajudados | faixa da home e qualquer outra ocorrência visível |
| animais para adoção | animais para adoção | não muda |
| Cães ajudados | Cães ajudados | não muda |
| Cães que estamos ajudando | Cães que estamos ajudando | não muda |
| Gastos médicos | Gastos médicos | não muda |
| castracao (chave) | castracao | não muda |

A legenda do terceiro cartão continua "publicados". A do quarto continua "disponíveis".
