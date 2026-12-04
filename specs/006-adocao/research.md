# Research: Aba e página de adoção

## Decisão: reusar o cartão e a coluna que já existem

- **Decision**: `/adocao` e a seção da home renderizam `CaoCard`. O filtro é `publicado = 1 AND disponivel_para_adocao = 1`. Não há migração.
- **Rationale**: `migrations/0003_adocao.sql` já adiciona a coluna. `CaoCard.astro` já mostra foto ou o placeholder com a pata, o nome como link para `/caes/${slug}`, a história e a etiqueta quando a marca é 1. A ficha `src/pages/caes/[slug].astro` já devolve 404 quando o registro não está publicado.
- **Alternatives considered**: Cartão novo só com nome e uma linha de resumo. Rejeitado: a tarefa manda reusar o cartão. Campo novo de resumo. Rejeitado: a história do exemplo já é curta e é o texto que o cartão mostra.

## Decisão: a ficha continua marcando Cães ajudados

- **Decision**: `ativo()` em `src/components/Cabecalho.astro` permanece por prefixo de caminho. `/adocao` marca o item cujo href é `/adocao`. `/caes` e `/caes/{slug}` marcam `/caes`. O cabeçalho não consulta o banco.
- **Rationale**: A função atual é `path === href || path.startsWith(href + "/")`. Um cão disponível e um cão só publicado compartilham o prefixo `/caes`. Consultar a marca no cabeçalho de toda página mudaria o item marcado no meio da ficha, sem a visitante ter trocado de área.
- **Alternatives considered**: Marcar Adoção na ficha quando a marca está ligada. Rejeitado: a mesma URL marcaria itens diferentes conforme o dado, e o cabeçalho passaria a depender de uma leitura extra.

## Decisão: esconder a seção da home quando a lista é vazia

- **Decision**: Se a query da seção devolver zero linhas, `index.astro` não emite a `<section>`. `/adocao` emite o `EstadoVazio` e o botão.
- **Rationale**: A home já tem Cães que estamos ajudando. Um segundo aviso vazio empurra a página sem mostrar animal. Quem clica na aba ainda recebe a explicação.
- **Alternatives considered**: Mostrar o mesmo aviso na home. Rejeitado na clarificação.

## Decisão: a folga de referência é 28 px, e só em `/doar-livros`

- **Decision**: Dentro de `.pagina-doar-livros`, `.par-caixas` ganha `margin-bottom: 28px` e `.cartao` ganha `margin-bottom: 28px`. Não se altera `.par-caixas` global nem `.megafone`.
- **Rationale**: Em `src/styles/global.css`, `.passo-card` tem `margin-bottom: 1rem` (16 px) e `.par-caixas` tem `margin-top: 28px`. Margens verticais vizinhas colapsam no maior valor: 28 px entre a borda de baixo do último passo e a borda de cima das caixas. `.cartao` não tem margem vertical. `.megafone` tem `padding-block: 0 40px`, então o topo do bloco do megafone encosta no cartão de Entrega. A home usa `.par-caixas` dentro de outra seção, sem o cartão Entrega; uma margem global mudaria a home, que esta tarefa não reabre. Em `/doar-livros` os passos não estão em `.grade-passos` (essa classe zera `margin-bottom` do passo). O colapso de 28 px vale nas três larguras.
- **Alternatives considered**: Copiar `1rem` (16 px), lendo só a margem do passo. Rejeitado: a folga visível é a margem colapsada de 28 px, e 16 px seria menor que a referência. `gap` num wrapper novo em volta de todos os blocos. Rejeitado: o passo já tem margem; um wrapper mudaria também a folga de referência.

## Decisão: o texto de Sair perde na especificidade e volta a ser pêssego

- **Decision**: Acrescentar um bloco mais específico que `a.btn-fantasma:any-link`, limitado a `.admin-topo-marinho a.btn-fantasma`, com `color: var(--pessego)` em repouso, hover, foco, foco visível, ativo e visitado. Hover e ativo usam `background: var(--painel)`. A borda continua `var(--pessego)`. O anel `.admin-topo-marinho :focus-visible` (3 px pêssego) permanece. O `href` permanece `/cdn-cgi/access/logout`.
- **Rationale**: `a.btn-fantasma:any-link` (um elemento, uma classe, uma pseudoclasse) vence `.admin-topo-marinho .btn-fantasma` (duas classes) e força `color: var(--marinho)`. A barra é `background: var(--marinho)`. Texto e fundo ficam `#0F2A48` sobre `#0F2A48` (contraste 1:1). No hover a regra atual pinta o fundo `--painel` (`#16335C`) e o texto continua marinho: contraste 1,15:1. Pêssego `#F8CE99` sobre marinho é 9,88:1. Pêssego sobre painel é 8,59:1. Os dois passam de 4,5:1. O botão é Nunito 800 a 16 px, texto normal, não texto grande. A regra genérica do fantasma público (marinho sobre creme) não muda: o override é só na barra.
- **Alternatives considered**: Tirar `color: var(--marinho)` do fantasma genérico. Rejeitado: o botão Como doar e os fantasmas sobre creme precisam desse marinho. Trocar o fundo da barra. Rejeitado: a barra marinho é o painel aprovado. Usar branco. Aceito como alternativa de contraste (14,5:1), mas o pêssego já é a cor de texto sobre essa barra (o e-mail do topo usa `--pessego`) e era a cor que o bloco `.admin-topo-marinho .btn-fantasma` tentava aplicar.

## Decisão: auditar os outros botões do painel sem repintar os que passam

- **Decision**: Um e2e percorre as rotas do painel já listadas em `design/frontend.json` e lê cada `.btn` visível. Se o contraste do texto com o fundo efetivo for menor que 4,5:1 em repouso, hover, foco ou ativo, corrige com token da paleta. Se passar, não muda a cor.
- **Rationale**: Os botões do miolo estão sobre creme. Primário é branco sobre laranja (decisão já aprovada, texto de 19 px). Marinho é branco sobre marinho. Perigo é `--laranja-tinta` sobre creme (5,53:1) e, no hover, sobre papel (4,95:1). O defeito conhecido é o Sair. A auditoria existe para achar outro caso igual, não para redesenhar o painel.

## Decisão: dois publicados disponíveis no exemplo, sem inventar espécie

- **Decision**: No exemplo longo, `disponivel_para_adocao = 1` em `ex-c1` (Mel), `ex-c2` (Thor) e `ex-c4` (Bidu). Luna (`ex-c3`) fica 0. Na suíte, Rex (`c1`) e Nina (`c3`) ficam publicados com marca; Thor (`c4`) publicado sem marca; Oculto (`c2`) rascunho com marca.
- **Rationale**: A tarefa pede pelo menos dois publicados com a marca, um publicado sem a marca e cobertura do vazio. Hoje o exemplo longo só tem Mel publicada com a marca (o quarto cartão é 1). Thor publicado sem marca vira o segundo disponível, e a conta de animais ajudados continua 3. Bidu continua provando que rascunho com marca não entra. Não se cria tabela de gatos.
- **Alternatives considered**: Inserir um quinto cão publicado. Rejeitado: animais ajudados passaria de 3 para 4 e mexeria em mais asserções do que ligar a marca do Thor.

## Decisão: o menu pode apertar o espaço entre links, não o vão da marca

- **Decision**: O alvo continua `gap: 32px` em `#menu-principal` de 1024 px em diante. Se a página rolar na horizontal, uma media query reduz esse `gap` até no mínimo 16 px, só o quanto bastar. `margin-left: 44px` não muda. O corte do hambúrguer continua em 1023 px.
- **Rationale**: Seis rótulos mais o botão Quero doar livros podem passar da largura útil em 1024 px e, pela estimativa de texto, também apertar 1440 px. O teste de vão da CQ-007 mede a marca até A estante (48 a 72 px) em 1440 px e não pode regredir. Abaixo de 1024 px o menu é coluna, então o item novo não cria rolagem.

## Decisão: sem formulário e sem harness de framework

- **Decision**: O CTA é `<a class="btn btn-prim" href="/contato">`. Nenhuma rota de API.
- **Rationale**: A tarefa proíbe formulário novo e integração. A página de contato já existe.

## O que não se pesquisa de novo

Astro, D1, Playwright, axe e a paleta já estão no repositório e nas specs 001–005. Não se troca de framework.
