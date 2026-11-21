# Data model: Fidelidade visual (somente leitura)

Não há migração. As tabelas continuam as de `specs/001-site-v1/data-model.md`. Este arquivo descreve leituras derivadas e uma apresentação que não é gravada.

## Capa gerada

Não é coluna. Função pura do `codigo` do livro.

Paleta, nesta ordem, índice 0 a 7:

1. `#284C7A`
2. `#D35013`
3. `#5E7A5A`
4. `#EAA526`
5. `#8C3B2E`
6. `#16335C`
7. `#2E2E2E`
8. `#B8460F`

```text
h = 0
para cada caractere do codigo (charCodeAt, não codePointAt):
  h = (Math.imul(h, 31) + charCodeAt) >>> 0
índice = h % 8
```

Valores travados pelo teste: `CQ-0001` → `#284C7A`; `CQ-0002` → `#D35013`; `CQ-0003` → `#5E7A5A`.

Cor do texto:

| Fundo | Título | Autor |
| --- | --- | --- |
| `#EAA526` | `--marinho` | `--marinho` |
| `#D35013`, `#B8460F` | `--creme` | `--creme` |
| as outras cinco | `--creme` | `--pessego` |

A cor do autor nesses dois fundos não muda. O tamanho é apresentação, não dado: Alegreya 700 a 19 px (FR-036). A 15 px nenhuma cor da paleta atinge 4,5:1 sobre `#D35013`.

A cor do autor nesses dois fundos não muda. O tamanho é regra de apresentação, não dado: Alegreya 700 a 19 px (FR-036). 15 px não atinge 4,5:1 com nenhuma cor da paleta sobre `#D35013`.

Se `capa_chave` não for NULL, a foto pública substitui o bloco e estes textos não aparecem por cima.

## Indicadores de impacto

Não são colunas. Calculados em toda renderização da home.

| Indicador | Cálculo | Formato |
| --- | --- | --- |
| livros vendidos | `COUNT(*)` de `livros` com `status = 'vendido'` | inteiro |
| arrecadados | `COALESCE(SUM(preco_centavos), 0)` desses mesmos livros | `centavosParaReais` |
| animais ajudados | `COUNT(*)` de `caes` com `publicado = 1` | inteiro |
| animais para adoção | `COUNT(*)` de `caes` com `publicado = 1` e `disponivel_para_adocao = 1` | inteiro |

Emenda 2026-11-21 (`004-ajustes-visuais-adocao`): a linha antiga "castrações pagas" (`COUNT(*)` de `transparencia_itens` com `categoria = 'castracao'`) não alimenta mais a home. A categoria `castracao` continua no lançamento de transparência. A coluna `disponivel_para_adocao` entra só na migração `0003`, com padrão 0. Emenda 2026-11-21 (`005-gastos-medicos`): o rótulo público desse código passa a "Gastos médicos". O código e a coluna não mudam. Emenda 2026-11-21 (`006-adocao`): o rótulo visível da terceira linha passa de "animais atendidos" para "animais ajudados". O cálculo não muda.

Inclui livro vendido mesmo se `publicado = 0` (a venda não deixa de contar porque o anúncio saiu). Não inclui reservado.

Conferência do seed de exemplo (`scripts/seed-exemplo.sql`), não do seed da suíte:

- vendidos: 1 (O Guarani, 2100 centavos → R$ 21,00)
- animais ajudados: 3 (Mel, Thor, Luna; Bidu está oculto)
- animais para adoção: 2 (Mel e Thor publicados com a marca; Bidu está oculto mesmo com a marca ligada; Luna está publicada sem a marca). Emenda 2026-11-21 (`006-adocao`): antes era 1, só Mel.

A suíte e2e não tem livro vendido: os dois primeiros indicadores são 0 e R$ 0,00. Emenda 2026-11-21 (`006-adocao`): há 3 cães publicados (Rex e Nina com a marca, Thor sem a marca) e portanto 3 animais ajudados e 2 animais para adoção. Oculto continua rascunho com a marca e não entra. O lançamento de castração da suíte continua na transparência e não entra mais na faixa.

## Estante da home

Até 4 linhas:

```sql
SELECT id, codigo, titulo, autor, genero, conservacao, preco_centavos, status, capa_chave
FROM livros
WHERE publicado = 1 AND status = 'disponivel'
ORDER BY numero DESC
LIMIT 4
```

Cães da home, até 3, a mesma ordem da lista pública:

```sql
SELECT id, slug, nome, historia, custeado, foto_chave
FROM caes
WHERE publicado = 1
ORDER BY ordem ASC, nome ASC
LIMIT 3
```

Não existe valor em reais do cão. `custeado` é o único texto sob "O sebo custeou".

## Mês de transparência em destaque

O mês mais recente é o primeiro de `listarPorMes` (já ordena ano e mês decrescentes). Total = `total_centavos` desse mês.

Porcentagem de uma categoria = `Math.round(somaDaCategoria * 100 / total)`. Categorias sem soma ficam de fora. A ordem das barras é fixa: `alimentacao`, `castracao`, `medicamentos`, `cuidados`, `outros`. Arredondar cada uma sozinha; a soma dos inteiros pode dar 99 ou 101. Emenda 2026-11-21 (005): o rótulo de `castracao` é "Gastos médicos". A ordem e a fórmula não mudam.

Seed de exemplo, novembro de 2025, total 68000 centavos (R$ 680,00): alimentação 29%, gastos médicos 47%, medicamentos 8%, cuidados básicos 4%, outros 12%.

Seed e2e, junho de 2025, total 80000 centavos: alimentação 63%, gastos médicos 38%. A página de transparência continua mostrando todos os meses, não só o mais recente. A descrição desse lançamento na suíte passa a "Gastos médicos (exemplo)".

## Ordenação do catálogo

Campo novo só no objeto `FiltrosCatalogo`, não no banco.

| `ordem` | `ORDER BY` |
| --- | --- |
| ausente ou `recentes` | `numero DESC` |
| `preco_asc` | `preco_centavos ASC, numero DESC` |
| `preco_desc` | `preco_centavos DESC, numero DESC` |
| `titulo` | `titulo_norm ASC, numero DESC` |
| qualquer outro valor | tratar como `recentes` |

`LIMIT 24 OFFSET` não muda. `hrefPaginacao` precisa copiar `ordem` quando o parâmetro estiver presente.

## Orientação de doação

Sem coluna nova. Na renderização:

- `passos = linhas(doacao_passos)` onde `linhas` separa por `\n`, faz trim e descarta vazio.
- O mesmo para aceitos e recusados.
- Se qualquer um dos quatro campos for NULL ou string vazia, `doacaoCompleta` já é falso: mostrar só o aviso, zero cartões.
- O seed e2e tem uma linha em cada campo. O seed de exemplo pode passar a ter várias linhas; isso não é migração de dado real.

## O que não muda

Admins, sessões, tentativas, livros (colunas), cães (colunas), itens de transparência, auditoria, settings, sequência `CQ-`. Reserva não escreve status.

## CQ-006

Nenhuma entidade, coluna ou estado novo. A pílula de arquivo não grava nada: o arquivo continua no mesmo `input` (`capa` ou `foto`) e só muda a apresentação do rótulo visível.
