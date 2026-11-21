# Data Model: Ajustes visuais e animais para adoção

## caes

Coluna nova, só na migração `migrations/0003_adocao.sql`. O `CREATE TABLE` de `migrations/0001_init.sql` não muda. O modelo de referência, já com o campo:

| Campo | Regra |
| --- | --- |
| id, slug, nome, historia, custeado, foto_chave, ordem, criado_em, atualizado_em | iguais à v1 |
| publicado | 0 ou 1, como hoje |
| disponivel_para_adocao | inteiro, só 0 ou 1, `NOT NULL DEFAULT 0` |

Transições:

- Criar sem a caixa marcada → 0.
- Criar com a caixa marcada → 1.
- Editar desmarcando → 0, mesmo que antes fosse 1.
- Ocultar (`publicado = 0`) não apaga a marca, mas tira o cão do site e da conta.
- Republicar devolve a etiqueta se a marca ainda for 1.

Quem entra na conta "animais para adoção": `publicado = 1 AND disponivel_para_adocao = 1`.

Quem mostra a etiqueta: a mesma condição, no cartão da home, no cartão da lista `/caes` e na ficha `/caes/{slug}`.

## Indicadores da home

| Ordem | Rótulo | Legenda | Cálculo |
| --- | --- | --- | --- |
| 1 | livros vendidos | desde o início | `COUNT(*)` de `livros` com `status = 'vendido'` (inclui não publicado) |
| 2 | arrecadados | em vendas | `COALESCE(SUM(preco_centavos), 0)` desses livros, em reais |
| 3 | animais ajudados | publicados | `COUNT(*)` de `caes` com `publicado = 1` |
| 4 | animais para adoção | disponíveis | `COUNT(*)` de `caes` com `publicado = 1` e `disponivel_para_adocao = 1` |

Não existe mais `castracoesPagas` nem `SQL_CASTRACOES`.

Zero é o caractere `0`, não vazio.

## O que não muda

`transparencia_itens.categoria` continua incluindo `castracao`. Emenda 2026-11-21 (005): o rótulo público deixa de ser "Castração" e passa a "Gastos médicos". O código, as barras (exceto o rótulo e o ícone) e os valores dos seeds de gasto permanecem.

## Seeds

`scripts/seed-exemplo.sql` (INSERT de cães já lista colunas; o DEFAULT cobre quem não citar a nova, e um UPDATE liga as duas):

| id | publicado | disponivel_para_adocao | Efeito público |
| --- | --- | --- | --- |
| ex-c1 Mel | 1 | 1 | etiqueta e conta |
| ex-c2 Thor | 1 | 0 | sem etiqueta |
| ex-c3 Luna | 1 | 0 | sem etiqueta |
| ex-c4 Bidu | 0 | 1 | invisível; não entra na conta |

Conta do exemplo: livros vendidos 1, arrecadados R$ 21,00, animais ajudados 3, animais para adoção 2 (Mel e Thor). Emenda 2026-11-21 (`006-adocao`): o rótulo deixou de ser "animais atendidos" e o quarto número deixou de ser 1.

`scripts/seed-e2e.sql`:

| id | nome | publicado | disponivel_para_adocao |
| --- | --- | --- | --- |
| c1 | Rex (exemplo) | 1 | 1 |
| c2 | Oculto (exemplo) | 0 | 1 |

Mais o livro `CQ-0004` / número 4 / status `disponivel` / publicado 1 / preço 900 / gênero Romance / título "Um título comprido de propósito para alinhar a fileira (exemplo)". `UPDATE sequencias SET valor = 4 WHERE nome = 'livro'`. Não alterar CQ-0001, CQ-0002 nem CQ-0003.

O INSERT atual que não cita a coluna continua válido por causa do DEFAULT. Quem deve ligar a marca usa `UPDATE` depois do INSERT, para não reescrever a lista inteira à toa — ou inclui a coluna no INSERT. Os dois jeitos são aceitáveis; o resultado da tabela acima é que o teste confere.
