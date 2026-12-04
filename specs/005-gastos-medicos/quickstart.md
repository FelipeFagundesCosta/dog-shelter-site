# Quickstart: conferir Gastos médicos

Não implementa a feature. Serve para quem testa depois que o código existir.

## Pré-requisitos

- Branch `005-gastos-medicos`.
- Node v24.22.1 (ou `>=20.19.0`). Dependências já instaladas (`npm ci` se `node_modules` faltar). Não adicionar pacote.
- Não imprimir `.dev.vars` nem o e-mail do bypass.

## Portões

Na raiz do repositório, com `CI=1`:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

`test:e2e` sobe Wrangler em `127.0.0.1:4321`, aplica `scripts/seed-e2e.sql` e roda o Lighthouse de `/`, `/catalogo` e `/contato`. Cada uma das quatro notas fica ≥ 0,90. Se a suíte cair com `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321` no meio, liberar a porta 4321 e repetir o mesmo comando. Não editar Playwright, Wrangler, `package.json` nem o banco por causa dessa recusa.

## O que a suíte automática precisa mostrar

Em `http://127.0.0.1:4321/transparencia`:

- Texto exato "Gastos médicos" e "Alimentação".
- Ausência de "Castração".
- "lançados manualmente", junho de 2025 e R$ 800,00.
- Linha "Gastos médicos (exemplo)".
- Maio continua "Remédios (exemplo)", sem virar Gastos médicos.

No painel (`/admin`, depois `/admin/transparencia`):

- A option de valor `castracao` diz "Gastos médicos".
- Nenhuma option diz "Castração".
- Incluir abril de 2025, R$ 10,00, descrição "Consulta extra (exemplo)", nessa option.
- A transparência mostra essa descrição sob "Gastos médicos", e junho continua em R$ 800,00.

Na home da suíte, o `.causa` ainda contém "castração". O quarto cartão ainda é "animais para adoção". Não aparece "castrações pagas".

## O que o exemplo longo precisa mostrar

Com `npm run dev:local` (outro banco, `scripts/seed-exemplo.sql`):

- Home, bloco "Para onde vai cada real": novembro de 2025, barra "Gastos médicos" em 47%, Medicamentos em 8%.
- `/doar`: a mesma barra, ícone pêssego.
- `/caes` ou a ficha da Mel: "Castração e vacinas (exemplo)" continua.
- Marca-texto e rodapé continuam com "castração".
- 390, 768 e 1440 px: sem rolagem horizontal. Menu móvel em 390 px abre e fecha com `aria-expanded`.

## Varredura do nome antigo

```bash
rg -n "Castração" src tests scripts
```

O único acerto permitido é `Castração e vacinas (exemplo)` em `scripts/seed-exemplo.sql`. "castração" minúsculo no hero, no rodapé e nos testes do hero permanece.

## Não fazer nesta conferência

- Não restaurar o rótulo "Castração" para satisfazer texto antigo da feature 004. A emenda 005 já superou esse trecho.
- Não criar migração.
- Não alterar `.github/workflows` nem `wrangler.jsonc`.
