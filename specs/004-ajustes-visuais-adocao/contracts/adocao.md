# Contrato da marca de adoção

## Migração

Arquivo: `migrations/0003_adocao.sql`

```sql
ALTER TABLE caes ADD COLUMN disponivel_para_adocao INTEGER NOT NULL DEFAULT 0
  CHECK (disponivel_para_adocao IN (0, 1));
```

Não editar `migrations/0001_init.sql` nem `migrations/0002_acesso.sql`.

Aplicar no local com o script que já existe:

```bash
npm run db:migrate:local
```

A suíte aplica sozinha em `tests/e2e/global-setup.ts` (`wrangler d1 migrations apply`). Não criar outro comando.

## Gravação

`src/lib/caes.ts`

- `DadosCao.disponivel_para_adocao: number` (0 ou 1).
- `INSERT` e `UPDATE` incluem a coluna.
- Quem chama (`novo.astro`, `[id].astro`) faz `form.get("disponivel_para_adocao") === "1" ? 1 : 0`.

Formulário, nos dois arquivos, ao lado de Publicado:

```html
<label>
  <input class="campo" name="disponivel_para_adocao" type="checkbox" value="1" />
  Disponível para adoção
</label>
```

Na edição, `checked` quando o valor gravado é 1. Na criação, sem `checked`.

Lista `src/pages/admin/caes/index.astro`: o `SELECT` traz a coluna e a tabela ganha uma coluna "Adoção" com "Sim" ou "Não".

## Leitura pública

| Lugar | Consulta passa a incluir | Etiqueta |
| --- | --- | --- |
| `SQL_CAES_HOME` em `src/lib/impacto.ts` | `disponivel_para_adocao` | via `CaoCard` |
| `src/pages/caes/index.astro` | a mesma coluna | via `CaoCard` |
| `src/pages/caes/[slug].astro` | a mesma coluna | ao lado do nome, fora do `h1` |

`CaoCard` ganha a prop opcional. Só renderiza `<span class="tag tag-adocao">Disponível para adoção</span>` quando o valor é 1. O link do nome continua só com o nome (o teste de Rex procura o link `/Rex/`).

## Indicador

`src/lib/impacto.ts`

- Apagar `SQL_CASTRACOES` e `castracoesPagas`.
- Exportar `SQL_ANIMAIS_ADOCAO` com `WHERE publicado = 1 AND disponivel_para_adocao = 1`.
- `IndicadoresImpacto.animaisParaAdocao: number`.
- `buscarIndicadores` devolve `animais?.n ?? 0` dessa consulta.

`src/pages/index.astro`, quarto cartão:

- número: `indicadores.animaisParaAdocao`
- rótulo: `animais para adoção`
- legenda: `disponíveis`

Ordem dos quatro cartões inalterada nas três primeiras posições.

## Testes que mudam de texto

`tests/e2e/home-contato.spec.ts`: deixar de exigir "castrações pagas". Exigir "animais para adoção". Continuar exigindo "alimentação", "castração", "medicação" e "cuidados" no `.causa`.

`tests/e2e/transparencia.spec.ts`: na época desta feature, continuar exigindo "Castração" e não editar para "adoção". Superado pela feature 005: o teste passa a exigir "Gastos médicos" e não "Castração". Não voltar o rótulo antigo.

Nenhum arquivo em `src/` ou `tests/` fica com a substring `castrações pagas` ou `castracoesPagas`.
