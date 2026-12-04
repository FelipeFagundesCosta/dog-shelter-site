# Quickstart: Aba e página de adoção

Roteiro de verificação. Não substitui `tasks.md`.

## Pré-requisitos

Na raiz `/home/felipe/Documents/WebDev/dog-shelter-site`, branch `006-adocao`:

```sh
npm ci
npm run db:migrate:local
npm run seed:exemplo
```

Não imprimir `.dev.vars`.

## O que olhar com o exemplo longo

`npm run dev:local` e abrir `http://127.0.0.1:4321`.

- Menu: A estante, Como doar, Cães ajudados, Adoção, Transparência, Contato, Quero doar livros.
- `/adocao`: Mel (exemplo) e Thor (exemplo), com a etiqueta Disponível para adoção. Sem Luna. Sem Bidu. Botão Falar com o sebo para `/contato`. Um só `h1`.
- Ficha da Mel: o menu marca Cães ajudados.
- Home: terceiro cartão "animais ajudados" com 3; quarto "animais para adoção" com 2. Seção Disponíveis para adoção com Mel e Thor e Ver todos. Cães que estamos ajudando ainda mostra Luna.
- `/doar-livros`: as caixas não encostam em Entrega, e Entrega não encosta no megafone.
- Não aparece "animais atendidos", "castrações pagas" nem o nome de categoria "Castração". Gastos médicos continua na transparência.

## Suíte

```sh
CI=1 npm test
CI=1 npm run test:e2e
```

`npm run test:e2e` sobe o Wrangler sozinho na porta 4321 com `.wrangler/e2e-state`. Se a porta estiver ocupada ou a suíte cair com `ERR_CONNECTION_REFUSED` em `127.0.0.1:4321`, liberar a porta e rodar de novo. Não tratar esse erro como falha de produto na primeira ocorrência isolada.

A suíte espera Rex e Nina em `/adocao`, Thor publicado fora dessa lista, Oculto em lugar nenhum público.

## Portões

```sh
bash /home/felipe/Documents/WebDev/.orquestracao/pipeline/gates.sh /home/felipe/Documents/WebDev/dog-shelter-site /tmp/gates-006
```

Os scripts `lint`, `typecheck`, `test`, `build` e `test:e2e` já existem. Não criar `.gates`.

## Fora deste roteiro

Não dar push, não abrir PR, não editar workflow nem `wrangler.jsonc`, não reescrever as migrações 0001–0003.
