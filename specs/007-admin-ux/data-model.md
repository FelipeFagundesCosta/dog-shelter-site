# Data model: UI e UX do painel admin

Não há entidade nova, coluna nova nem migração. Os números do miolo são calculados na leitura.

## Resumo do painel

Três contagens, cada uma uma linha `{ n: number }`.

```sql
-- SQL_RESUMO_LIVROS
SELECT COUNT(*) AS n FROM livros

-- SQL_RESUMO_CAES
SELECT COUNT(*) AS n FROM caes

-- SQL_RESUMO_LANCAMENTOS
SELECT COUNT(*) AS n FROM transparencia_itens
```

Regras:

- Sem `WHERE`. Rascunho entra. Não filtrar `publicado` nem `disponivel_para_adocao`.
- Não contar `admins`, `site_settings` nem auditoria. O miolo não resume Equipe, Configurações nem Histórico.
- `numeroResumo(valor)` devolve um inteiro ≥ 0. `null`, `undefined` e texto que não é número viram 0. Número e string numérica viram inteiro (`Number` truncado com `Math.trunc` só se for finito; senão 0). Negativo não ocorre em `COUNT`; se ocorrer, devolver 0.

No seed de `scripts/seed-e2e.sql` (o que a suíte aplica): 4 livros, 4 cães (c2 é rascunho e entra), 3 lançamentos. No `scripts/seed-exemplo.sql`: 16 livros, 4 cães, 12 lançamentos. A página mostra o banco da execução, não um desses números escrito à mão.

## O que não muda

- `livros.publicado`, `caes.publicado`, `caes.disponivel_para_adocao`: mesmo significado e mesmos `name` (`publicado`, `disponivel_para_adocao`) e `value="1"`.
- `livros.capa_chave` e `caes.foto_chave`: a prévia só lê. O POST de upload continua como está.
- `transparencia_itens`: a exclusão continua `POST /admin/transparencia/{id}/excluir` com `csrf` e `confirmar=sim`.
- `site_settings`: os campos de Configurações não mudam de nome nem de ordem.

## Apresentação (não persistida)

- Cartão de resumo: número + legenda. Não é link.
- Caixa: controle já existente, outra aparência.
- Linha de lançamento: descrição, valor já formatado por `centavosParaReais`, botão compacto.
- Seção de configuração: os três `h2` já existentes, com separação visual entre o segundo e o terceiro e o bloco anterior.
