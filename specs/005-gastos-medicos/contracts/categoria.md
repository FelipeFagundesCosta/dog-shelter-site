# Contract: rótulo Gastos médicos

Superfícies que mostram o nome da categoria. O implementador não cria rota nova.

## Rótulo

| Superfície | Onde está hoje | Texto depois | Código enviado ou gravado |
| --- | --- | --- | --- |
| Barra na home | `BarrasMes` em `src/pages/index.astro` | Gastos médicos | lê `castracao` |
| Barra em `/doar` | `BarrasMes` com `iconePainel` | Gastos médicos | lê `castracao` |
| Barras em `/transparencia` | `BarrasMes` em `src/pages/transparencia.astro` | Gastos médicos | lê `castracao` |
| Seletor do painel | `select#categoria` em `src/pages/admin/transparencia/index.astro` | option "Gastos médicos" | `value="castracao"` |
| Lista do painel e linhas do relatório | descrição do item | a linha `t2` da suíte vira "Gastos médicos (exemplo)" | categoria da linha continua `castracao` |

Fonte única do rótulo: `CATEGORIA_LABEL.castracao` em `src/lib/text.ts`. `src/lib/transparencia.ts` só reexporta. Não duplicar o mapa.

## Ícone

- Chave nova em `src/components/Icone.astro`: `cross`.
- Path `d` (Lucide Static 0.544.0, ícone `cross`):

```text
M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z
```

- O invólucro continua o dos outros ícones de traço: `viewBox="0 0 24 24"`, `fill="none"`, `stroke` com a cor recebida, `stroke-width="2"`, `aria-hidden="true"`. Sem `data:`. Sem atributo `style`.
- `BarrasMes.astro`: `castracao: "cross"`. A união de nomes inclui `"cross"`. `tamanho={22}` permanece.
- Cor: `var(--marinho)` (`#0f2a48`) na home e na transparência; `var(--pessego)` (`#f8ce99`) em `/doar`.
- A tesoura (`scissors`) fica no componente. Nenhuma barra a usa.

## Seed da suíte

Em `scripts/seed-e2e.sql`, só a descrição da linha `t2`:

```text
('t2', 2025, 6, 'castracao', 'Gastos médicos (exemplo)', 30000, ...)
```

Não alterar ano, mês, categoria, valor nem as outras linhas.

## Testes

`tests/unit/categoria-gastos-medicos.test.ts`:

- `CATEGORIA_LABEL.castracao` é exatamente `"Gastos médicos"`.
- As chaves são exatamente `alimentacao`, `castracao`, `medicamentos`, `cuidados`, `outros`.
- Nenhum valor do mapa é `"Castração"`.
- Não existe chave `gastos_medicos`.
- O texto de `src/components/BarrasMes.astro` contém `castracao: "cross"`.
- O texto de `src/components/Icone.astro` contém o começo do path `M4 9a2 2 0 0 0-2 2v2`.

`tests/e2e/transparencia.spec.ts`, teste "soma e categorias":

- Em `/transparencia`, `main.getByText("Gastos médicos", { exact: true })` visível.
- `main` não contém `"Castração"`.
- Continuam: "Alimentação" exato, "lançados manualmente", `/800/`, `/junho de 2025/i`.
- Em `/` e em `/doar`, o texto "Gastos médicos" também está visível (o mês mais recente da suíte é junho de 2025, que tem essa categoria).

`tests/e2e/admin-categoria.spec.ts`:

- `page.goto("/admin")` e esperar `.admin-corpo`, como em `tests/e2e/adocao.spec.ts`. Não ler `.dev.vars`.
- Em `/admin/transparencia`, `select#categoria option[value="castracao"]` tem texto "Gastos médicos".
- Nenhuma `option` tem texto "Castração".
- A lista mostra "Gastos médicos (exemplo)".
- Preencher ano `2025`, mês `4`, categoria `castracao`, descrição `Consulta extra (exemplo)`, valor `10`, e enviar o botão "Incluir".
- Depois, `/transparencia` mostra "Consulta extra (exemplo)" e "Gastos médicos".
- Junho de 2025 continua com texto que casa `/800/` (o lançamento novo é abril, não junho).

Não editar `tests/e2e/hero-fio.spec.ts`, `tests/e2e/home-contato.spec.ts` nem `tests/e2e/adocao.spec.ts`.

## Emenda em design/design-spec.md

Não alterar PNG, `design/figma-fonte/` nem `design/frontend.json`.

Na seção "Emenda 2026-11-21", trocar a frase "A categoria **Castração** nas barras de transparência permanece." por:

```text
A categoria de gasto permanece nas barras; o rótulo visível deixa de ser **Castração** e passa a **Gastos médicos** (emenda seguinte).
```

Acrescentar em seguida:

```markdown
## Emenda 2026-11-21 — gastos médicos

Esta emenda prevalece sobre o cartaz em `design/referencias/` e em `figma-fonte/` só no rótulo e no ícone da barra que o cartaz chama de "Castração". PNG, `figma-fonte/` e `design/frontend.json` não mudam. A emenda de animais para adoção continua valendo.

- Nas barras de "Para onde vai cada real" (home, `/doar` e `/transparencia`), o rótulo é **Gastos médicos**. A ordem não muda. As porcentagens não mudam.
- O ícone dessa barra é uma cruz médica, 22 px, traço 2. Cor `--marinho` (`#0f2a48`) na faixa clara e `--pessego` (`#f8ce99`) no painel escuro. Sem `data:` e sem `style=`.
- Marca-texto do hero, rodapé e histórias que falam de castração não mudam.
- O quarto cartão continua "animais para adoção". A expressão "castrações pagas" continua ausente.
```

## Fora do contrato

- Não mostrar a categoria numa coluna nova da lista do painel. A lista já mostra a descrição.
- Não validar de outro jeito o POST. O `value` da option continua o código, e o `CHECK` continua a barreira.
- Não alterar o retângulo da barra (`fill="#d35013"`) nem o `style="padding-block: 48px"` que já existe em `transparencia.astro`.
