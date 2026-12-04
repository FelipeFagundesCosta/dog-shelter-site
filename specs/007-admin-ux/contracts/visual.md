# Contrato: emenda visual

Não editar `design/referencias/*.png`, `design/figma-fonte/*.txt` nem `design/frontend.json`. As rotas de admin já estão em `frontend.json`. Não há quadro novo no Figma. A emenda abaixo prevalece sobre o cartaz nestes pontos do painel. As emendas de animais para adoção, Gastos médicos e adoção continuam valendo, inclusive o Sair pêssego.

## Texto a acrescentar no fim de `design/design-spec.md`

```markdown
## Emenda 2026-11-21 — painel admin

Esta emenda prevalece sobre o cartaz em `design/referencias/` e em `figma-fonte/` só no miolo do painel, nas caixas, no grupo de arquivo, na lista de transparência e na separação de Configurações. PNG, `figma-fonte/` e `design/frontend.json` não mudam. A emenda de adoção (Sair pêssego) continua valendo.

- O miolo de `/admin` não repete Livros, Cães, Transparência, Equipe, Configurações e Histórico. Mostra o H1 **Painel**, a frase **Resumo do que está cadastrado.** e três cartões: número em Lilita One laranja (`--laranja`) e a legenda **livros cadastrados**, **cães cadastrados** ou **lançamentos**. Cartão: fundo `--creme-claro`, borda 2 px `--marinho`, raio 18. Os cartões não são links. A barra lateral não muda.
- Checkbox do painel (Publicado, Disponível para adoção): caixa de 20 px, cor de acento `--marinho`, rótulo Nunito 800 maiúsculo na mesma linha, gap 8 px. Não usa o visual de campo de texto (sem largura total, sem raio 12).
- Grupo de arquivo (Capa, Nova capa, Foto, Nova foto): rótulo maiúsculo, pelo menos 8 px, e a pílula **Escolher arquivo** já aprovada (Nunito 800, raio 999, texto branco, margem superior 0 na pílula). O nome do arquivo só aparece depois da escolha. Se já existe mídia pública, a edição mostra uma prévia de no máximo 96 px no lado maior, com texto alternativo.
- Transparência: **Incluir** fica a pelo menos 16 px abaixo de **Valor (R$)**. Cada lançamento é uma linha (descrição, valor alinhado, **Excluir**). O Excluir da lista é compacto: texto 14 px, preenchimento vertical 6 px, e continua fantasma com texto `--laranja-tinta`. Há pelo menos 12 px até o Excluir seguinte.
- Configurações: **PIX** e **Doação de livros** têm uma linha de 1 px `--marinho` e pelo menos 32 px entre a base do campo anterior e o topo do título. **Contato** não ganha essa linha acima. Os campos de cada bloco não mudam.
- Nenhum texto de botão usa a cor do próprio fundo. Sair permanece como na emenda de adoção.
```

## O que o tester de front-end compara

| Superfície | Referência | O que não é divergência |
| --- | --- | --- |
| `/admin` | Esta emenda e `pipeline/entrada/CQ-009-refs/admin-sair-contraste.png` (o defeito) | O miolo deixa de ser a lista da captura. Não há quadro novo no Figma. |
| Editar livro | Esta emenda e `admin-editar-livro.png` | A barra vazia de Publicado some. A pílula permanece. |
| Editar cão | Esta emenda e `admin-editar-cao.png` | As duas barras vazias somem. |
| `/admin/transparencia` | Esta emenda e `admin-transparencia.png` | Incluir separado do valor; Excluir menor e com folga. |
| `/admin/configuracoes` | Esta emenda e `admin-configuracoes.png` | Linha e respiro antes de PIX e de Doação de livros. Os campos por dentro continuam. |
| Sair | Emenda de adoção | Esta tarefa não o redesenha. |

Larguras obrigatórias: 1440, 768 e 390 px. Faltar qualquer linha da emenda reprova.
