# Data Model: Categoria de gasto Gastos médicos

Nenhuma coluna nova. Nenhuma migração. O modelo de `transparencia_itens` permanece o de `specs/001-site-v1/data-model.md`, com a emenda de rótulo abaixo.

## transparencia_itens.categoria

| Código gravado | Rótulo que a pessoa lê | Ícone da barra | Muda nesta feature? |
| --- | --- | --- | --- |
| `alimentacao` | Alimentação | `food` | não |
| `castracao` | Gastos médicos | `cross` | só rótulo e ícone |
| `medicamentos` | Medicamentos | `pill` | não |
| `cuidados` | Cuidados básicos | `sparkle` | não |
| `outros` | Outros | `box` | não |

O `CHECK` continua:

```text
categoria IN ('alimentacao', 'castracao', 'medicamentos', 'cuidados', 'outros')
```

Não existe código `gastos_medicos`. Inserir esse código falha no banco. O seletor não pode oferecê-lo.

Ordem das barras, inalterada: `alimentacao`, `castracao`, `medicamentos`, `cuidados`, `outros`.

Porcentagem, inalterada: `Math.round(somaDaCategoria * 100 / total)`. Categoria com soma 0 ou ausente não desenha barra. Cada inteiro é arredondado sozinho; a soma pode dar 99 ou 101.

## Valores que não mudam

Exemplo longo (`scripts/seed-exemplo.sql`), novembro de 2025, total 68000 centavos (R$ 680,00):

| Código | Centavos | Porcentagem | Descrição que permanece |
| --- | ---: | ---: | --- |
| `alimentacao` | 20000 | 29% | Ração de novembro (exemplo) |
| `castracao` | 32000 | 47% | Duas cirurgias (exemplo) |
| `medicamentos` | 5500 | 8% | Anti-inflamatório (exemplo) |
| `cuidados` | 2500 | 4% | Banho e tosa (exemplo) |
| `outros` | 8000 | 12% | Caixa de transporte (exemplo) |

Suíte (`scripts/seed-e2e.sql`), junho de 2025, total 80000 centavos (R$ 800,00):

| Código | Centavos | Porcentagem | Descrição |
| --- | ---: | ---: | --- |
| `alimentacao` | 50000 | 63% | Ração (exemplo) |
| `castracao` | 30000 | 38% | Gastos médicos (exemplo) |

Maio de 2025 da suíte continua só `medicamentos` / "Remédios (exemplo)" / 20000 centavos. Essa barra não se chama Gastos médicos.

## O que não é categoria

| Texto | Onde | Destino |
| --- | --- | --- |
| alimentação, castração, medicação & cuidados básicos | marca-texto do hero | permanece |
| alimentação, castração e cuidados | rodapé | permanece |
| Castração e vacinas (exemplo) | custeio da Mel no exemplo longo | permanece |
| castrações pagas | indicador antigo | continua ausente |

## Estado

Não há transição de estado. Um lançamento não muda de código por causa do nome novo. Lançamento novo com a opção "Gastos médicos" grava `castracao` e entra na mesma soma.
