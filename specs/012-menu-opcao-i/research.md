# Research: Cabeçalho Opção I

## 1. Stack

- **Decision**: Manter Astro 5.18, TypeScript strict, Vitest e Playwright. Nenhuma dependência nova. Node da máquina: v24.22.3; `package.json` pede `>=20.19.0`.
- **Rationale**: A constituição manda não superdimensionar. O cabeçalho é markup, CSS e um script curto no componente que já existe.
- **Alternatives considered**: Biblioteca de headroom ou IntersectionObserver. Rejeitada: o gatilho é um número de pixels de `scrollY`, e ler layout no scroll recriaria o laço que a spec proíbe.

## 2. Como encolher sem CLS e sem laço de rolagem

- **Decision**: Um espaçador (`.cabecalho-espaco`) guarda a altura do estado de topo no fluxo quando `html` tem a classe `js` e a largura é ≥ 1024 px: 130 px de 1024 a 1439, 146 px a partir de 1440. `.site-cabecalho` fica `position: absolute` preenchendo o espaçador no topo e `position: fixed` com altura 52 px ou 56 px quando a classe `compacto` está ligada. O espaçador não anima e não muda de altura ao compactar.
- **Rationale**: Se a altura no fluxo cair, o conteúdo sobe (CLS) e `scrollY` pode cruzar o gatilho de volta. O bug antigo de sticky foi `overflow-x` em `html`/`body` (`src/styles/global.css`, comentário junto de `html`). Esta tarefa não usa `overflow-x` ali; o grude é `fixed`, que não depende de sticky. `main.principal` e `.rodape-site` continuam com `overflow-x: clip`.
- **Alternatives considered**: `position: sticky` com `max-height` animado. Rejeitado: a altura no fluxo muda. Compensar `scrollY` no script. Rejeitado: é o laço que a spec proíbe.

## 3. Histerese

- **Decision**: Função pura `proximoCompacto(compacto, scrollY)`: se não está compacto e `scrollY >= 80`, compacta; se está compacto e `scrollY <= 24`, expande; senão mantém. O listener de scroll é `passive` e só lê `window.scrollY`. Não lê altura do cabeçalho. Na carga, se `scrollY >= 80` e a largura é ≥ 1024, já nasce compacto. Abaixo de 1024 a função pode até dizer compacto, mas o CSS ignora a classe e o script tira `compacto` quando a media query não casa.
- **Rationale**: Limiares fixos, testáveis sem navegador, e o intervalo 25–79 não oscila.
- **Alternatives considered**: Um único limiar em 80 px. Rejeitado: pisca na fronteira, como a spec alerta.

## 4. Contraste

- **Decision**: Letras de «A estante» e «Sebo solidário» usam `--laranja-tinta` (`#A13C0D`, 5,53:1 sobre `#F9E9C8`). Sublinhado 3 px e ícone de livro usam `--laranja` (`#D35013`, 3,56:1, basta para gráfico). Botões laranja de 36 px: fundo `--laranja`, texto `--branco` a 19 px peso 800 (4,26:1, texto grande; desvio 1 já aceito no design). «Doe via PIX» na faixa: texto e borda `--pessego` sobre `--marinho` (9,88:1), 14 px. Linha de apoio do dropdown: `--boina` sólido (7,28:1), sem `opacity`.
- **Rationale**: Medido nesta sessão com a fórmula WCAG. O mockup pinta texto pequeno em `#D35013` e o dropdown usa `opacity: .8`. Os dois falham ou arriscam o AA. Pêssego sobre creme é 1,23:1, então o contorno pêssego não vai para o painel do celular.
- **Alternatives considered**: Fundo `--laranja-escuro` com texto 14 px (branco mede 5,36:1). Rejeitado para não afastar o preenchimento do mockup e do teste de fidelidade, que já espera `rgb(211, 80, 19)` e fonte 19 px no «Quero doar livros».

## 5. Sem JavaScript

- **Decision**: `menu.ts` continua adicionando `js` em `documentElement`. Sem essa classe, o cabeçalho é o de topo e, de 1024 px em diante, `position: sticky; top: 0`. Os links «Doe via PIX» e «Quero doar livros» estão no HTML da faixa, visíveis. `#botao-doar` e `#painel-doar` ficam `display: none` até `html.js .site-cabecalho.compacto`. `public/menu-sem-js.css` continua forçando `#menu-principal { display: flex !important }` abaixo de 1024 px.
- **Rationale**: É o fallback que o layout público já usa (`Publico.astro` carrega `/menu-sem-js.css` no `noscript`). O dropdown não tem como abrir sem script, então não pode ser o único caminho.
- **Alternatives considered**: Renderizar o dropdown aberto sem JS. Rejeitado: ocupa a página e não é o mockup.

## 6. Instagram e o seed e2e

- **Decision**: O ícone só existe se `settings.instagram_url` vier preenchido. Nome acessível numa função pura `rotuloInstagram`. Sem texto visível do arroba. `target="_blank"` e `rel="noopener noreferrer"`. Abaixo de 1024 px a faixa não mostra o ícone (como hoje: `.faixa-topo-extra` está `display: none`). O seed de e2e grava `instagram_url = NULL` (`scripts/seed-e2e.sql`). Os testes e2e afirmam ausência do ícone nesse banco. Não alterar o seed. O rótulo é coberto por Vitest. Quem roda `seed:exemplo` vê `@caoquixote.exemplo`.
- **Rationale**: Mudar o seed acrescenta link no rodapé e em Contato e pode derrubar testes que não são desta tarefa.
- **Alternatives considered**: Ligar o Instagram só no teste, via SQL no spec. Rejeitado: o `global-setup` reaplica o seed nulo.

## 7. Recuo e breakpoint

- **Decision**: Recuo do cabeçalho 64 px a partir de 1440 px e 32 px de 1024 a 1439. `.miolo` não muda (96 / 40 / 20). Medidas de 1440 só em `min-width: 1440px`. De 1024 a 1439 valem as de 1024.
- **Rationale**: O mockup só desenha esses dois quadros. Alinhar o miolo ao cabeçalho mudaria todas as páginas, fora do escopo. O Felipe revê o desalinhamento (logo do cabeçalho mais para fora que a coluna de 96 px).
- **Alternatives considered**: Usar 64 px desde 1200 px, junto do breakpoint do miolo. Rejeitado: 1200 não está no mockup nem na spec.

## 8. Ícones

- **Decision**: Novo nome `livro-aberto` em `Icone.astro` com o path do mockup (`M12 7v14` e o path do livro aberto). Novo nome `chevron` com `m6 9 6 6 6-6`. Não alterar `book` (hero e passos), `heart` nem `insta`. Traço continua 2 px no componente (o site padroniza Lucide em 2 px; o mockup usa 2,2 e 2,6). Ícones decorativos `aria-hidden`.
- **Rationale**: O `book` atual é outro desenho e já está no hero. Trocar o path mudaria páginas que a spec manda conservar.
- **Alternatives considered**: Inline SVG só no cabeçalho, fora do `Icone`. Rejeitado: o cabeçalho já usa `Icone` e o foco/cor passam pela prop `cor`.

## 9. Dropdown

- **Decision**: `<button type="button" id="botao-doar" aria-expanded aria-controls="painel-doar" aria-haspopup="true">`. O painel não usa `role="menu"`. Itens são links. Esc devolve o foco ao botão. `pointerdown` fora do botão e do painel fecha. `focusout` fecha quando o próximo foco sai dos dois. Abrir o estado de topo fecha o painel. Setas não são obrigatórias.
- **Rationale**: `role="menu"` exigiria o padrão completo de setas. A spec marca setas como opcionais. Disclosure cobre o pedido.
- **Alternatives considered**: Os dois destinos sempre visíveis na barra fina. Rejeitado: o mockup rolado tem um botão só.

## 10. Celular

- **Decision**: Abaixo de 1024 px, faixa só com o texto curto, centralizado. `.faixa-acoes` (Instagram e os dois botões do topo) `display: none`. No `#menu-principal` aberto: os cinco links, `.nav-pix-mobile` («Doe via PIX», texto) e o botão laranja de largura total «Quero doar livros» com as métricas atuais (branco, fundo `#D35013`, 19 px, padding 15×26). «A estante» leva o mesmo destaque (cor, peso, ícone, sublinhado). Cabeçalho não é `fixed` nem `sticky`. Altura fechada ≤ 140 px. `#botao-menu` permanece.
- **Rationale**: O mockup não desenha 390 px. O teste `home CTA menu mobile 390` em `design-fidelity.spec.ts` exige esse botão a 19 px, branco, fundo `rgb(211, 80, 19)`. Pêssego no painel creme não tem contraste.
- **Alternatives considered**: Os dois botões da faixa também no celular. Rejeitado: estoura 390 px e o pêssego não contrasta no creme.

## 11. Testes que quebram se ninguém os atualizar

- **Decision**: Reescrever as asserções do menu antigo, sem afrouxar o grude `0 ≤ y ≤ 1` nem as bordas e a folga do kicker em `cq016-publico.spec.ts`. Detalhe em `contracts/cabecalho.md`.
- **Rationale**: `cabecalho.spec.ts` exige vão de 48–72 px entre marca e «A estante» e o CTA na mesma linha que Contato. `cq016-publico.spec.ts` exige, depois de rolar, o Pix visível dentro do menu como `btn-prim` ao lado de «Quero doar livros». `design-fidelity.spec.ts` («home fidelidade 1440») exige padding `15px 26px` nesse link. `faixa-nav.test.ts` exige `margin-left: 44px` em `#menu-principal`.
- **Alternatives considered**: Manter o vão de 56 px. Rejeitado: a grade `1fr auto 1fr` centra os links; o vão deixa de ser o desenho.

## 12. scroll-padding e skip

- **Decision**: Trocar `html { scroll-padding-top: 15rem }` (hoje dentro de `min-width: 1024px`) por 52 px nessa media e 56 px a partir de 1440 px. Abaixo de 1024 px, não reservar a barra de desktop. O skip (`.pular`, z-index já acima do cabeçalho) continua. O teste de skip em `cq016-publico.spec.ts` permanece: depois do Enter, o topo de `#conteudo` é ≥ a base de `.site-cabecalho` menos 1 px.
- **Rationale**: Quem rola vê a barra fina fixa, não os 146 px. 15 rem escondia conteúdo demais e não acompanha a barra nova.
- **Alternatives considered**: Reservar 146 px no `scroll-padding`. Rejeitado: a barra fixa tem 56 px; o resto já está no fluxo.

## 13. O que não entra

- **Decision**: Não editar `src/layouts/Admin.astro`, regras de `.carrossel-seta` / `.secao-painel .carrossel :focus-visible`, `src/scripts/carrossel.ts`, páginas de Pix, bordas de `/doar-livros`, `.github/workflows`, `wrangler`, `.dev.vars`, `design/frontend.json`, `README.md`, `scripts/seed-e2e.sql`. Não substituir os PNG da Opção A. A emenda nova em `design/design-spec.md` prevalece só no cabeçalho público.
- **Rationale**: Leitura desta sessão: admin não usa `Cabecalho.astro`. `frontend.json` não descreve os rótulos do menu. O README não cita o menu. Os PNG da Opção A são o cartaz inteiro da home; a emenda anterior já diz que eles não mudam quando o cabeçalho muda.
- **Alternatives considered**: Atualizar `frontend.json` com um viewport 1024. Rejeitado: o auditor do pipeline lê as chaves `desktop` / `tablet` / `mobile`. Chave nova pode ser lida como rota ou viewport inesperado. O Tester de Front-end desta tarefa mede 1440, 1024 e 390 pelos critérios, não por uma chave nova.
