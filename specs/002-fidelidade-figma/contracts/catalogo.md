# Contrato: parâmetros da estante

Formulário `method="get"` `action="/catalogo"`. Nada de parâmetro novo obrigatório.

## Parâmetros que já existiam

| Nome | Valores | Padrão se ausente |
| --- | --- | --- |
| `q` | texto, no máximo 40 caracteres, trim | vazio (sem filtro de texto) |
| `genero` | `todos` ou o `genero_norm` de um livro publicado | `todos` |
| `conservacao` | `todas`, `otimo`, `bom`, `regular`, `gasto` | `todas` |
| `preco_min` | reais, vírgula ou ponto, convertido por `reaisParaCentavos` | sem mínimo |
| `preco_max` | idem | sem máximo |
| `disponibilidade` | `disponivel`, `reservado`, `vendido`, `todos` | `disponivel` |
| `pagina` | inteiro ≥ 1 | 1 |

A SQL de filtro permanece a de `src/lib/catalogo.ts` (`publicado = 1`, LIKE em título/autor/gênero normalizados, etc.).

## Parâmetro novo

| Nome | Valores aceitos | Efeito |
| --- | --- | --- |
| `ordem` | `recentes` (padrão), `preco_asc`, `preco_desc`, `titulo` | só o `ORDER BY` descrito em `data-model.md` |

Valor desconhecido cai em `recentes`. Paginando, `ordem` é preservada se estiver na query.

## Faixas desenhadas (não são parâmetro próprio)

São links para o mesmo caminho com os outros parâmetros intactos:

| Rótulo | Escrita |
| --- | --- |
| Até R$ 15 | apaga `preco_min`, define `preco_max=15` |
| R$ 15–30 | `preco_min=15` e `preco_max=30` |
| Acima de R$ 30 | `preco_min=30`, apaga `preco_max` |

O estado marcado é igualdade exata com esse par. `preco_min=10&preco_max=30` filtra e não marca faixa nenhuma.

O formulário inclui `preco_min` e `preco_max` ocultos com os valores atuais, para um submit de gênero não limpar o preço. Se estiverem vazios, não entram na query (não mandar string vazia que quebre o parser: omitir o input quando o valor for nulo).

## Atalhos

| Rótulo | href |
| --- | --- |
| Todos | `/catalogo` |
| Novidades | `/catalogo?ordem=recentes` |
| Até R$ 20 | `/catalogo?preco_max=20` |
| Clássicos | `/catalogo?genero=classicos` somente se `listarGeneros` contiver `classicos` |

Ativo = o href equivalente ao endereço atual (Todos ativo quando não há `q`, gênero, estado, preço, ordem diferente de recentes, nem disponibilidade diferente do padrão, e página 1).

## Controles

- Busca: `input` nome `q`, type search, classe de pílula (raio 999, borda 2 px `--marinho`, fundo `--creme-claro`, placeholder "Buscar por título, autor ou gênero").
- Gênero, estado, disponibilidade: `input type="radio"` com `name` igual ao parâmetro. "Todos" / "Qualquer" / "Disponíveis" são as opções padrão. Rótulos visíveis: Ótimo, Bom, Regular, Gasto (não "Marcas de uso" — esse nome é só a classe `.tag-marcas`).
- Ordenar: `select name="ordem"` com `.campo`, `appearance: none`, rótulo visível "Ordenar". Opções: "mais recentes", "menor preço", "maior preço", "título".
- Submit do formulário pode ser o próprio select (`onchange`) mais um botão `.btn-marinho` "Aplicar" dentro do disclosure, para quem não usa script. Não depender só de `onchange`.

## Reserva

Cartão e ficha: link de reserva só se `status === "disponivel"` e `whatsapp_e164` não for NULL. `href` = `urlReserva` atual. Texto visível no cartão desktop: "Reservar". No mobile, botão redondo só com ícone e `aria-label` "Reservar {título}". Na ficha: "Reservar no WhatsApp". Em todos, o texto do elemento inclui "sai do site". `target="_blank"` e `rel="noopener noreferrer"`.
