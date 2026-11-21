# Contrato: emenda visual e rota de auditoria

Não editar `design/referencias/*.png` nem `design/figma-fonte/*.txt`. O cartaz não desenha a aba Adoção. A emenda abaixo prevalece sobre o cartaz nesses pontos.

## Texto a acrescentar no fim de `design/design-spec.md`

```markdown
## Emenda 2026-11-21 — adoção

Esta emenda prevalece sobre o cartaz em `design/referencias/` e em `figma-fonte/` só nos pontos abaixo. PNG e `figma-fonte/` não mudam. As emendas de animais para adoção e de Gastos médicos continuam valendo.

- A navegação de 1024 px em diante inclui **Adoção** (`/adocao`) entre **Cães ajudados** e **Transparência**. Abaixo de 1024 px o item entra no menu hambúrguer. O vão de 56 px entre a marca e **A estante** não muda. Se a linha não couber sem rolagem horizontal, só o espaço entre os links pode cair até 16 px. O botão **Quero doar livros** não encolhe.
- A página `/adocao` não tem quadro no Figma. Segue a página interna clara: kicker, um H1 **Disponíveis para adoção**, cartões de cão já especificados e o botão primário **Falar com o sebo** para `/contato`. Sem lista, o aviso é o cartão de estado vazio, não uma grade vazia.
- A home ganha, depois de **Cães que estamos ajudando** e antes de **Para onde vai cada real**, a seção clara **Disponíveis para adoção**, com até três cartões e o botão marinho **Ver todos** para `/adocao`. Sem nenhum disponível, a seção não é desenhada. A seção **Cães que estamos ajudando** permanece.
- O terceiro cartão da faixa de impacto diz **animais ajudados** (não "animais atendidos"). O quarto continua **animais para adoção**.
- Em `/doar-livros`, a folga entre as caixas Aceita/Não aceita e **Entrega**, e entre **Entrega** e o megafone, é a mesma folga que já existe entre o último passo e as caixas. As duas caixas continuam do mesmo tamanho.
- Na barra escura do painel, o botão **Sair** tem texto `--pessego` e borda `--pessego` em repouso, hover, foco, ativo e visitado. No hover e no ativo o fundo do botão é `--painel`. O anel de foco continua 3 px `--pessego`. Nenhum rótulo de botão usa a cor do próprio fundo.
```

## `design/frontend.json`

Acrescentar na lista `rotas`, depois da entrada `caes` e antes de `cao`:

```json
{ "nome": "adocao", "path": "/adocao" }
```

Sem chave `referencias`: não há PNG. As larguras da auditoria continuam 1440, 768 e 390. `menuMobile` não muda.

## O que o tester de front-end compara

| Superfície | Referência | O que não é divergência |
| --- | --- | --- |
| Menu em 1440 | `design-spec.md` seção Navegação, mais esta emenda | Item Adoção a mais em relação ao PNG |
| `/adocao` | Esta emenda e os tokens da seção 1 | Ausência de quadro no Figma |
| Home, seção nova | Esta emenda; cartão de cão da seção 2 | A seção não está no PNG da home |
| Home, resto | PNG e emendas anteriores | A seção Cães que estamos ajudando continua |
| `/doar-livros` | Folga medida, não o PNG | As caixas continuam iguais entre si |
| Sair | Esta emenda | O PNG do cartaz não mostra o painel |
