# Research: Setas e loop contínuo

## 1. As três regiões da home já são carrossel

- **Decision**: Tratar cartaz (`.carrossel-destaque`, `data-modo="pagina"`), fileira Todos os cães ajudados (`.carrossel-caes`, `data-modo="faixa"`) e Na estante agora (`.carrossel-estante`, `data-modo="faixa"`). A página `/caes` segue grade (`.grade-caes` em `src/pages/caes/index.astro`) e não entra nesta tarefa.
- **Rationale**: `src/pages/index.astro` monta as três com `Carrossel.astro`. O enunciado pedia para confirmar a fileira de cães.
- **Alternatives considered**: Deixar a fileira de cães como está (página cheia, sem setas). Rejeitado: o enunciado manda o mesmo passo, as mesmas setas e o mesmo loop se for carrossel.

## 2. O modelo de página da CQ-012 é a causa do print

- **Decision**: Parar de agrupar itens em `.carrossel-folha` e de andar `clientWidth` por passo. O trilho passa a ser uma fila de itens soltos, deslocada por `transform`.
- **Rationale**: `src/scripts/carrossel.ts` (`agrupar`) e `porPagina` em `src/lib/carrossel.ts` cortam em páginas de 2 entre 768 e 1199 px. Com 8 livros e 2 vagas, a última página tem 2 cartões; com 3 vagas, a última teria 2. O Felipe viu isso em cerca de 1024 px. `scrollLeft` que volta a 0 rebobina.
- **Alternatives considered**: Completar a última página com cartões vazios. Rejeitado: não é a fita contínua pedida e o ponto ativo mentiria.

## 3. Vagas diferentes para estante e cães

- **Decision**: Estante: 1 abaixo de 768 px, 2 de 768 a 1023 px, 3 a partir de 1024 px. Cães: manter `porPagina` (1 / 2 de 768 a 1199 / 3 a partir de 1200). Cartaz: sempre 1.
- **Rationale**: O pedido muda a estante em 1024 px. A fileira de cães está aprovada na CQ-012 e o enunciado diz para guardar "a quantidade responsiva já aprovada". O alinhamento cartaz × cães usa as vagas dos cães, não as da estante.
- **Alternatives considered**: Levar os cães também a 3 em 1024 px. Rejeitado: mudaria o alinhamento já medido (em 1024 a união é de 2 cartões) sem o Felipe ter pedido.

## 4. Fita sem fim com cópias e reposicionamento

- **Decision**: Quando `total > vagas`, clonar os últimos `vagas` itens reais no começo e os primeiros `vagas` no fim. Repouso do índice lógico `i` em `translateX(-(vagas + i) * passo)`. Um passo anima só `± passo`. No `transitionend`, tirar a transição e escrever o offset de repouso do índice já em módulo. As duas posições mostram os mesmos cartões.
- **Rationale**: A animação fica monótona e do tamanho de um cartão. O salto grande acontece sem transição e sem mudar o que está visível. Cobre Próximo, Anterior, teclado, arrastar, troca sozinha e o arco mais curto de um ponto.
- **Alternatives considered**: Rodar o DOM (mover o primeiro nó para o fim) e zerar `translateX`. Rejeitado para o teste: o zerar é uma inversão de um passo no valor medido, e o enunciado manda amostrar `translateX` durante a ida do último ao primeiro. Com cópias, a amostra da animação só anda um passo; o reposicionamento fica de fora da fase `animando`.

## 5. CSP: `setProperty` passa, `cssText` e `style=` não

- **Decision**: Posicionar só com `element.style.setProperty("--deslocamento", "<n>px")` e a regra `.carrossel-trilho { transform: translateX(var(--deslocamento, 0px)); }`. A transição é a classe `.carrossel-animando`. Proibido `style=` no HTML, `setAttribute("style", ...)`, `element.style.cssText` e `<style>` inline.
- **Rationale**: A CSP em `src/middleware.ts` é `style-src 'self'`, sem `unsafe-inline`. A MDN (`style-src`, exemplos de violação) diz que atributo `style`, `setAttribute("style")` e `.style.cssText` são bloqueados, e que atribuir uma propriedade direto em `.style` não é. `setProperty` é esse caminho. A pesquisa da CQ-012 tratou todo `element.style` como bloqueado sem medir o CSSOM (`specs/009-carrossel-refino/harness/verification.md`, nota do V009). O enunciado da CQ-013 manda confirmar e autoriza `setProperty`.
- **Alternatives considered**: Uma classe por índice (`i-0` … `i-23`). Rejeitado: a home pode passar de oito livros no futuro (`LIMIT 8` é só o SQL atual) e o passo em px depende da largura medida. Folha de estilo injetada com `insertRule` também é desnecessária; a MDN ainda nota que nenhum navegador bloqueia esses métodos, mas não precisamos deles.

## 6. Sem JavaScript

- **Decision**: `overflow: hidden` no trilho (não `auto`), sem `scroll-snap`. A base flex mostra a primeira janela de cartões inteiros. Setas e pontos nascem no script, então não aparecem sem JS. `scrollbar-width: none` permanece.
- **Rationale**: O fallback da CQ-012 era `overflow-x: auto` com snap, para arrastar sem script. O enunciado desta tarefa aceita trocar o snap por `transform`, desde que sem script a página mostre cartões inteiros e sem barra. `html` já tem `overflow-x: clip`.
- **Alternatives considered**: Manter o snap nativo por baixo do `transform`. Rejeitado: dois mecanismos de posição brigam, e a barra some só com `overflow: hidden` de forma garantida.

## 7. Setas por cima da borda, trilho intacto

- **Decision**: O trilho não encolhe. As setas são absolutas no palco (só a altura do trilho), círculo de 48 px. A partir de 768 px, metade para fora (`translate(-50%, -50%)` e o espelho à direita): 24 px de sobreposição. Abaixo de 768 px, deslocar 4 px para dentro para a seta não sair da viewport (sobreposição de 28 px). O miolo tem padding 20 / 40 / 96 px. Título de livro começa depois do padding do cartão (14 px) e do padding da capa (20 px), aos 34 px. 28 < 34.
- **Rationale**: Encolher o trilho para caber a seta desalinharia o cartaz da fileira quando só uma das regiões girasse (um cão no cartaz e vários na fileira). Sobrepor a borda preserva o ± 1 px.
- **Alternatives considered**: Colunas de 48 px dos dois lados. Rejeitado pelo caso de um cartaz fixo ao lado de uma fileira que gira.

## 8. Pontos e sementes

- **Decision**: N itens reais, N pontos, só quando gira. Rótulos da spec. O `aria-current` é o do primeiro item visível. Home continua `SQL_ESTANTE_HOME` com `LIMIT 8`. Seed de exemplo não muda. Seed de e2e já tem 4 livros `disponivel` (Vidas Secas, o título comprido, Quixote, Dom Casmurro, `numero DESC`) e 4 cães publicados (Rex, Nina, Thor, Luna); cartaz com Rex e Nina. Não há Swiper, Embla nem Keen no `package.json`.
- **Rationale**: Quatro livros bastam para girar com 3 vagas e para a posição em que o primeiro visível é o último. Oito no exemplo cobrem o enunciado ("hoje 8").
- **Alternatives considered**: Aumentar o seed de e2e para 8. Rejeitado: 4 já prova o loop e evita reescrever testes que contam os livros da home.

## 9. Relógio e a amostra da transição

- **Decision**: A troca sozinha usa `setTimeout` (o `page.clock` do Playwright já usado na suíte dispara isso). A amostra monótona do deslize **não** instala o relógio falso: clica a seta (ou dispara o timeout e então solta o relógio) e lê `DOMMatrix.m41` por cerca de 700 ms, só enquanto `data-fase="animando"`. A transição CSS é 400 ms. `prefers-reduced-motion` não anima; o teste desse modo não exige várias amostras.
- **Rationale**: Com `page.clock.install()`, a transição CSS pode não produzir quadros intermediários. O enunciado quer o movimento medido. Separar os dois caminhos evita falso vermelho.
- **Alternatives considered**: Animar no `requestAnimationFrame` à mão. Rejeitado: mais código e a classe CSS já é pausável por `prefers-reduced-motion`.
