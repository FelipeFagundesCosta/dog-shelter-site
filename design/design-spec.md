# Design spec — Cão Quixote · Opção A "Pôster vintage"

Fonte da verdade visual do site. Escolhida pelo Felipe em 20/11/2026 entre três opções no Figma
(arquivo `K5SVw2Vrg47VprsiseJOzk`, página "A · Pôster vintage"). A cota do Figma MCP está esgotada,
então a referência versionada é esta pasta:

- `referencias/A-desktop-home.png` — home desktop 1440 px (miniatura, escala ≈ 0,19)
- `referencias/A-detalhe-hero.png` — recorte do hero desktop em boa resolução
- `referencias/A-desktop-catalogo.png` — "A estante" (catálogo) desktop 1440 px (escala ≈ 0,35)
- `referencias/A-mobile-home.png` — home mobile 390 px (miniatura)
- `referencias/identidade-visual.png` — paleta, tipografia, componentes, ícones
- `figma-fonte/*.txt` — **o script exato que gerou os frames no Figma** (cores, fontes, tamanhos,
  paddings, gaps, raios, bordas e textos). Quando a miniatura não for legível, **o script manda**.
  Leitura: `T(texto,{f:fonte,s:estilo,size,c:cor,lh:%,ls:%})` = texto; `AL({d:'H'|vertical,gap,p:[topo,lados,base],r:raio,bg,st:borda,sw:espessura})` = caixa flex;
  `btn(rótulo,'prim'|'navy'|'ghost',ícone)` = botão pílula; `tag()` = etiqueta; `hl()` = marca-texto; `rule(cor,altura)` = fio horizontal; `kicker()` = sobretítulo com pata.

`frontend.json` (nesta pasta) lista rotas, viewports, tokens e o seletor do menu mobile usados pela
auditoria automática do pipeline (`auditar-front.mjs`) e pelo Tester de Front-end.

## 1. Tokens

### Cores (únicas permitidas; qualquer outra cor computada é divergência)

| Token CSS          | Hex       | Uso                                                                                                                                               |
| ------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--creme`          | `#F9E9C8` | fundo padrão das páginas                                                                                                                          |
| `--creme-claro`    | `#FBF3E2` | fundo de cards ("papel") e campos                                                                                                                 |
| `--papel`          | `#F2DCB5` | faixas de seção alternadas (ex.: "Na estante agora"), placeholder de foto, trilho das barras                                                      |
| `--marinho`        | `#0F2A48` | texto principal, fios, bordas, faixa do topo, rodapé, botão secundário                                                                            |
| `--painel`         | `#16335C` | seções escuras (cães ajudados), painel do cão-leitor, círculos de ícone no rodapé                                                                 |
| `--boina`          | `#284C7A` | texto secundário (autor, legendas, "exemplo"), fio do rodapé, capas                                                                               |
| `--laranja`        | `#D35013` | ação: fundo do botão primário, preço, numerais grandes, barras, ornamentos                                                                        |
| `--laranja-escuro` | `#B8460F` | texto laranja ≥ 19 px bold sobre fundos claros; marca-texto; tag "Medicação"; fundo de botão com rótulo < 19 px                                   |
| `--laranja-tinta`  | `#A13C0D` | **ajuste de acessibilidade**: texto laranja pequeno (< 19 px bold / < 24 px regular) — sobretítulos (kicker), rótulos — sobre creme/papel/pêssego |
| `--pessego`        | `#F8CE99` | marca-texto, tags, textos sobre marinho/painel                                                                                                    |
| `--dourado`        | `#EAA526` | acento (tag "Novo na estante", números sobre painel)                                                                                              |
| `--osso`           | `#F7F7F2` | texto corrido sobre marinho (rodapé, "Como comprar")                                                                                              |
| `--branco`         | `#FFFFFF` | rótulo de botões laranja/marinho                                                                                                                  |
| `--marinho-fundo`  | `#0B2046` | (reservado; sombra/fundo profundo)                                                                                                                |

Cores de capa de livro (placeholder pôster, sorteadas de forma determinística pelo código do livro):
`#284C7A`, `#D35013`, `#5E7A5A`, `#EAA526`, `#8C3B2E`, `#16335C`, `#2E2E2E`, `#B8460F`.
Texto da capa: creme sobre capas escuras e `--marinho` sobre `#EAA526`; o título (Lilita 30) precisa de ≥ 3:1 e o autor (15 px) de ≥ 4,5:1 — se o pêssego não atingir sobre a cor da capa, use creme (ou marinho nas capas claras).

Exceção (desvio aceito 5): nas capas `#D35013` e `#B8460F` o autor é Alegreya 700 a 19 px, cor `--creme`. A 15 px nenhuma cor da paleta atinge 4,5:1 sobre `#D35013` (branco fica em 4,26:1, creme em 3,56:1). 19 px negrito é texto grande, limiar 3:1. O título Lilita 30 dessas capas continua creme. Abaixo de 768 px, o título da linha a 12 px peso 400 em creme sobre `#5E7A5A`, `#D35013` e `#B8460F` é o desvio aceito 6.

Contraste medido (WCAG): marinho/creme 12,1:1 · branco/laranja 4,26:1 (só texto grande: ≥ 19 px bold) ·
`#B8460F`/creme 4,47:1 (só texto grande) · `#A13C0D`/creme 5,5:1 e /papel 4,95:1 (qualquer tamanho) ·
laranja/pêssego 2,9:1 (**proibido** para texto) · `#B8460F`/pêssego 3,64:1 (só ≥ 19 px bold ou ≥ 24 px regular) ·
pêssego/marinho 9,9:1 · dourado/painel 6,0:1.

### Tipografia (únicas famílias: Lilita One, Alegreya, Nunito; `font-display: swap`; pesos usados: Lilita 400, Alegreya 400/400 itálico/700, Nunito 400/700/800)

| Papel                              | Desktop 1440                                                                                                           | Mobile 390                       | Regras                                                                   |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------------ |
| Display do hero (h1 home)          | Lilita One 84 px, line-height 0,98, centralizado, largura ≤ 1000 px                                                    | 38 px, lh 1,0                    | MAIÚSCULAS, marinho, ornamento "traços" laranja dos dois lados (desktop) |
| H1 de página interna ("A ESTANTE") | Lilita One 88 px, lh 0,95                                                                                              | 44 px                            | maiúsculas                                                               |
| H2 de seção                        | Lilita One 52 px, lh 1,0                                                                                               | 34 px                            | maiúsculas; acima vai o kicker                                           |
| Kicker (sobretítulo)               | Nunito 800 14 px, maiúsculas, letter-spacing 0,10em, cor `--laranja-tinta`, precedido da pata preenchida laranja 18 px | 13 px, pata 16 px                | sobre painel: pêssego                                                    |
| Lead / chamada                     | Alegreya 700 40 px, lh 1,15                                                                                            | 24 px, lh 1,18                   | marinho                                                                  |
| Marca-texto                        | Alegreya 700 26 px, fundo pêssego, padding 0 6 px, raio 3 px, texto `--laranja-escuro`                                 | 19 px (texto `--laranja-escuro`) | nunca abaixo de 19 px com texto laranja                                  |
| Título de card de livro            | Alegreya 700 21 px, lh 1,15                                                                                            | 17 px                            |                                                                          |
| Título de card de cão              | Lilita One 32 px maiúsculas                                                                                            | 32 px                            |                                                                          |
| Corpo                              | Alegreya 400 17–20 px, lh 1,40–1,45                                                                                    | 15–17 px                         |                                                                          |
| Navegação                          | Nunito 700 16 px, marinho                                                                                              | (menu aberto) Nunito 700 18 px   | ativo = marca-texto pêssego + Nunito 800                                 |
| Botão                              | Nunito 800 16 px (19 px quando o fundo é `--laranja`, por contraste)                                                   | igual, largura total             |                                                                          |
| Tag                                | Nunito 800 12 px maiúsculas, ls 0,04em, padding 5×11, pílula                                                           | igual                            |                                                                          |
| Preço                              | Lilita One 26 px `--laranja`                                                                                           | 20 px                            |                                                                          |
| Numeral de passo                   | Lilita One 64 px `--laranja` ("01", "02", "03")                                                                        | 34 px                            |                                                                          |
| Estatística                        | Lilita One 52 px `--laranja` + Alegreya 700 20 px                                                                      | 30 px + 15 px                    |                                                                          |
| Rótulo de contato (rodapé)         | Nunito 800 12 px maiúsculas ls 0,08em pêssego                                                                          | 11 px                            |                                                                          |
| Copyright                          | Nunito 400 13 px pêssego                                                                                               | 12 px                            |                                                                          |

### Forma, fios e espaçamento

- Container: 1440 px de largura de referência, **padding lateral 96 px** (conteúdo útil 1248 px); tablet 40 px; mobile 20 px.
- Seções: padding vertical 80–96 px desktop, 36–40 px mobile; gap título→conteúdo 40–44 px desktop, 16 px mobile.
- Cards: fundo `--creme-claro`, **borda marinho 1,5 px**, raio 16 px (livro), 20 px (cão, passos, filtros), 18 px (estatística, borda 2 px), 24 px (transparência), 28 px (megafone, borda 3 px).
- Fios: abaixo da navegação, fio marinho 2 px de ponta a ponta; abaixo do display do hero, fio marinho 3 px; fio vertical marinho 2 px entre as colunas do hero; fio marinho 1 px dentro dos cards (antes do preço).
- Botões em pílula (raio 999), padding 15×26, ícone Lucide 18 px à direita, gap 10:
  - **primário**: fundo `--laranja`, rótulo branco (19 px) — ou fundo `--laranja-escuro` com rótulo 16 px;
  - **marinho**: fundo `--marinho`, rótulo branco;
  - **fantasma**: sem fundo, borda marinho 2 px, rótulo marinho.
  - Estados: hover escurece (laranja → `--laranja-escuro`; marinho → `--painel`; fantasma → fundo `--papel`); foco visível 3 px `--marinho` (sobre escuro: `--pessego`) com offset 2 px; ativo desloca 1 px para baixo. Nunca sublinhado.
- Ícones: Lucide, traço 2 px, pontas arredondadas, 16–28 px. A pata preenchida é o marcador da marca.
- Ornamento "traços" (três riscos laranja 4 px) dos dois lados do display do hero (ver `ticks()` no script).
- Textura: chapada, sem gradientes nem sombras difusas (estética de cartaz impresso).

## 2. Componentes

- **Faixa do topo** (todas as páginas públicas): fundo marinho, padding 10×96, texto Nunito 700 14 px creme "Todo livro vendido vira cuidado para um animal comunitário."; à direita ícone Instagram + @ em pêssego. Mobile: centralizada, 12 px, texto curto "Todo livro vendido vira cuidado animal.".
- **Navegação** (desktop ≥ 1024 px): padding 20×96, à esquerda logo circular 64 px + "CÃO QUIXOTE" (Lilita 26) sobre "SEBO SOLIDÁRIO" (Nunito 800 11 px, ls 0,18em, `--laranja-tinta`); ao centro os links **A estante · Como doar · Cães ajudados · Transparência · Contato** (gap 32); à direita botão primário "Quero doar livros" com ícone coração. Rotas: A estante=`/catalogo`, Como doar=`/doar-livros`, Cães ajudados=`/caes`, Transparência=`/transparencia`, Contato=`/contato`, CTA=`/doar-livros`. A página de PIX (`/doar`) fica acessível pelo link "Doe via PIX" na faixa do topo, pelo rodapé e pela seção Transparência. Abaixo: fio marinho 2 px.
- **Menu mobile** (< 1024 px): logo 44 px + nome Lilita 20 + "SEBO SOLIDÁRIO" 9 px; à direita **botão 44×44 com borda marinho 1,5 px, raio 12, ícone "menu"** (`button` dentro do `header`, `aria-controls` apontando para a `nav`, `aria-expanded` false/true, rótulo acessível "Abrir menu"/"Fechar menu"; ícone vira "x" aberto). Fechado: nenhum link visível e o cabeçalho tem uma linha só (≤ 140 px contando a faixa do topo). Aberto: painel creme abaixo do cabeçalho, links Nunito 700 18 px separados por fios marinho 1 px, botão primário "Quero doar livros" em largura total; fecha com Esc, com clique em link e com o botão; foco preso no painel enquanto aberto não é obrigatório, mas a ordem de tabulação deve seguir o visual.
- **Card de livro** (282 px no desktop, grade de 4 na home e 3 no catálogo, gap 40/31): padding 14, raio 16, borda marinho 1,5. Capa 100% × 330 px, raio 8, cor de capa, padding 20, título da capa Lilita 30 maiúsculas creme (lh 0,95) no topo e autor Alegreya 15 pêssego na base (foto real do livro substitui a capa quando existir, com `object-fit: cover`). Nas capas `#D35013` e `#B8460F` o autor é Alegreya 700 19 px --creme (desvio 5). Abaixo: linha com tag de estado (Ótimo = pêssego/marinho; Bom = papel/marinho; Marcas de uso = creme/boina) e, à direita, Nunito 11 boina (só para dados de exemplo: "exemplo"); título Alegreya 700 21; autor Alegreya 15 boina; fio 1 px; linha preço (Lilita 26 laranja) + botão pílula marinho "Reservar" com ícone de conversa (padding 10×16, Nunito 800 14, branco).
- **Linha de livro (mobile)**: card horizontal 350 px, padding 12, raio 14, capa 72×104 raio 6, título Alegreya 700 17, autor + estado Alegreya 14 boina, preço Lilita 20 laranja, botão redondo marinho com ícone de conversa (rótulo acessível "Reservar <título>"). Miolo: padding 8, overflow contido, só o título em Lilita One 12 px maiúsculas alinhado à base. O autor não entra na capa. Abaixo de 768 px, o título da linha a 12 px peso 400 em creme sobre `#5E7A5A`, `#D35013` e `#B8460F` é o desvio aceito 6.
- **Card de cão** (396 px, grade de 3, gap 30): padding 16, raio 20, borda marinho 1,5, fundo creme-claro. Foto 100% × 250 px raio 12 — sem foto: placeholder papel com pata boina 44 px e "foto do cão" Nunito 700 13 boina. Nome Lilita 32 maiúsculas + tag; história Alegreya 17 lh 1,4; fio 1 px; "O SEBO CUSTEOU" Nunito 800 11 ls 0,08em boina + custeio Alegreya 700 17; valor Lilita 26 laranja à direita.
- **Card de passo** (Como doar): padding 28, raio 20, borda marinho 2, numeral "01" Lilita 64 laranja, círculo marinho com ícone creme 28 px à direita, título Lilita 32 maiúsculas, texto Alegreya 18 lh 1,45.
- **Aceita / Não aceita**: caixa marinho (título Lilita 26 pêssego, itens com check pêssego e texto creme 18) + caixa com borda marinho 2 (título Lilita 26 laranja, itens com "x" laranja, nota em itálico boina).
- **Estatística**: borda marinho 2, raio 18, padding 24, fundo creme-claro, número Lilita 52 laranja, rótulo Alegreya 700 20, legenda Nunito 12 boina.
- **Transparência**: coluna esquerda 480 px (kicker, H2, texto, botão fantasma); card direito borda 2, raio 24, padding 36, valor total Lilita 72 laranja, barras por categoria (ícone 22, rótulo Alegreya 700 20, % Lilita 24 laranja; trilho papel 14 px pílula, barra laranja).
- **Megafone** (chamada): caixa borda marinho 3, raio 28, padding 36×48, ícone megafone 96 px marinho, texto Alegreya 700 26 + marca-texto Lilita 40 "nos chama e traz pra gente!", botão primário "Chamar no WhatsApp".
- **Rodapé**: fundo marinho, padding 72×96×40; coluna 360 px com logo 72 + "CÃO QUIXOTE" Lilita 32 creme + texto osso 17; bloco "CONTATO" Lilita 26 pêssego com itens (círculo painel 40 px com ícone pêssego 20, rótulo Nunito 800 12 pêssego, valor Alegreya 18 creme) em duas colunas; fio boina 1 px; copyright Nunito 13 pêssego.
- **Busca** (catálogo): pílula 520 px, padding 16×20, borda marinho 2, fundo creme-claro, ícone lupa 22, placeholder Nunito 16 boina "Buscar por título, autor ou gênero".
- **Filtros** (catálogo): caixa 260 px, padding 24, raio 20, borda marinho 1,5; título "Filtrar" Lilita 24 com ícone funil; grupos (Gênero, Estado, Preço) com título Nunito 800 13 maiúsculas `--laranja-tinta` e opções Alegreya 17 com caixa 20×20 raio 5 borda marinho 1,5 (marcada = fundo marinho + check branco). Atalhos em tags acima da grade (ativo = fundo marinho/texto branco; demais = creme-claro/marinho), "Ordenar: mais recentes ▾" Nunito 700 15 à direita.
- **Paginação**: círculos 44 px, Nunito 800 16; atual = fundo marinho texto branco; demais = borda marinho.
- **Como comprar** (catálogo): caixa marinho raio 24 padding 36, título Lilita 32 pêssego, três passos com ícone pêssego, título Lilita 22 creme e texto osso 16.
- **Campos de formulário** (público e admin): fundo creme-claro, borda marinho 2 px, raio 12, padding 12×16, Nunito 16 marinho, rótulo Nunito 800 13 maiúsculas marinho; foco: borda laranja + anel 3 px pêssego; erro: borda e mensagem `--laranja-tinta` com ícone; sucesso: caixa painel com texto pêssego.

## 3. Páginas

### Com mockup (fidelidade estrita à referência)

- **Home `/`** (`A-desktop-home.png`, `A-detalhe-hero.png`, `A-mobile-home.png`), nesta ordem: faixa do topo → navegação → fio 2 px → **hero pôster** (display centralizado com traços; fio 3 px; grade editorial: coluna 520 px com lead 40 px, fio 2 px, pata 40 px + "Todo dinheiro arrecadado vira", marca-texto "alimentação, castração, medicação & cuidados básicos!", botões "Ver a estante" (primário, ícone livro) e "Como doar" (fantasma); fio vertical; painel `--painel` 600 px de altura com o cão-leitor `/brand/cao-lendo.webp`) → **impacto** (4 estatísticas) → **Na estante agora** (faixa `--papel`, kicker "Livros disponíveis", H2, botão marinho "Ver estante completa", 4 cards de livro, nota boina) → **Como doar seus livros** (3 passos + aceita/não aceita) → **Cães que estamos ajudando** (faixa `--painel`, kicker pêssego, H2 creme, 3 cards de cão, nota pêssego) → **Para onde vai cada real** (transparência) → **megafone** → **rodapé**. Mobile: mesma ordem em coluna (hero 38 px, painel 380 px, botões largura total, estatísticas 2×2, livros em linha, passos horizontais compactos, um cão + pontos de carrossel, barras, megafone centralizado, contato em lista).
- **A estante `/catalogo`** (`A-desktop-catalogo.png`): navegação com "A estante" ativa (marca-texto) → fio → cabeçalho (kicker "Livros disponíveis para compra", H1 "A ESTANTE" 88 px à esquerda e busca pílula à direita, texto 20 px boina com a contagem real de títulos) → conteúdo (filtros 260 px | atalhos + ordenação, grade 3 colunas de cards, paginação em círculos) → "Como comprar" → rodapé compacto (faixa marinho com copyright e contatos). Mobile: busca largura total, filtros recolhidos num botão "Filtrar" (disclosure), linhas de livro.

### Sem mockup (derivar da mesma linguagem — nada de estilo genérico de navegador)

- **Detalhe do livro `/catalogo/<código>`**: grade 2 colunas (capa pôster 1:1,35 com borda/raio do card | kicker com gênero, título Lilita 52, autor Alegreya 20 boina, tag de estado, preço Lilita 52 laranja, botão primário "Reservar no WhatsApp", caixa "Como comprar" compacta). Mobile em coluna. O título pintado na capa sem foto é Lilita One 30 px maiúsculas, entrelinha 0,95. Na capa dourada (#EAA526) o texto é marinho.
- **Cães `/caes` e `/caes/<slug>`**: lista = seção `--painel` em altura total com kicker/H2 creme e grade de cards de cão; detalhe = foto grande raio 20 + nome Lilita 52 + história + bloco "O sebo custeou" + CTA "Ajude com PIX" (primário) e "Doe livros" (fantasma).
- **Como doar livros `/doar-livros`**: kicker "Doe livros", H1 Lilita, 3 cards de passo, aceita/não aceita, ponto de coleta e horário (componente de contato sobre creme), megafone com WhatsApp.
- **Doar via PIX `/doar`**: kicker "Apoie a causa", H1, card creme-claro borda 2 raio 24 com o QR (moldura marinho), chave e "copia e cola" em campo, botão primário "Copiar código PIX" com estado copiado (ícone check + "Copiado!" anunciado via `aria-live`), card `--painel` com o destino do dinheiro (barras do componente Transparência).
- **Contato `/contato`**: kicker + H1; lista de contatos no padrão do rodapé (círculo com ícone + rótulo + valor) em cards creme-claro; aviso de saída do site nos links externos.
- **Transparência `/transparencia`**: componente Transparência por mês (card com total e barras), lista de meses em cards; links de comprovante como botão fantasma.
- **Privacidade e 404**: kicker + H1 Lilita + texto Alegreya em coluna de 720 px; 404 com o cão-leitor e botões "Ver a estante" / "Voltar ao início".
- **Admin `/admin/*`** (equipe interna; mesma marca, densidade maior): topo marinho com logo 44 + "PAINEL" Lilita creme e e-mail do usuário + "Sair" (botão fantasma claro); navegação lateral (desktop) ou disclosure (mobile) com os itens Livros, Cães, Transparência, Equipe, Configurações, Histórico (ativo = marca-texto); conteúdo em creme com H1 Lilita 44; tabelas com cabeçalho Nunito 800 13 maiúsculas e linhas separadas por fio marinho 1 px, sobre card creme-claro borda 1,5 raio 16; **todos os botões no padrão pílula** (primário/marinho/fantasma; ação destrutiva = fantasma com borda e texto `--laranja-tinta`); formulários no padrão de campos acima; mensagens de sucesso/erro conforme os componentes. Acesso negado (sem prova válida): mesmo card central creme-claro borda 2 raio 24 com logo, H1 "ACESSO NEGADO", parágrafo com a frase da spec e link fantasma "Voltar ao início" (sem campos de senha).

## 4. Responsividade

- Breakpoints: ≥ 1200 desktop (valores acima); 768–1199 tablet (padding 40, grades de 2 colunas, menu mobile abaixo de 1024); < 768 mobile (padding 20, uma coluna).
- **Nunca** pode haver rolagem horizontal em 390, 768 ou 1440 px.
- Alvos de toque ≥ 44 px no mobile.

## 5. Desvios aceitos em relação ao Figma (não são divergência)

1. Rótulo branco sobre `--laranja` com 19 px (o Figma usa 16 px) — exigência de contraste AA; alternativa: fundo `--laranja-escuro` com 16 px. Pendente de aprovação final do Felipe.
2. Texto laranja pequeno usa `--laranja-tinta #A13C0D` e o marca-texto usa `--laranja-escuro` — o laranja do Figma sobre creme/pêssego não passa AA.
3. Textos de exemplo do Figma ("· exemplo", números fictícios) vêm dos dados de exemplo do banco; a contagem/valores reais substituem os do mockup.
4. Fotos reais (livros/cães) substituem os placeholders quando existirem.
5. Autor nas capas `#D35013` e `#B8460F`: Alegreya 700, 19 px, `--creme`. Motivo: 15 px não atinge 4,5:1 com a paleta. As outras capas continuam com o autor a 15 px peso 400.
6. Título da linha de livro abaixo de 768 px: Lilita One 12 px, peso 400, `--creme` sobre `#5E7A5A` (3,97:1), `#D35013` (3,56:1) e `#B8460F` (4,47:1). Motivo: 12 px pede 4,5:1; nenhuma cor da paleta atinge 4,5:1 sobre `#D35013` (branco fica em 4,26:1); 12 px negrito continua texto pequeno; 24 px ou 19 px negrito cortam o título na caixa de 72×104. As outras capas e o título a 30 px não entram neste desvio.

## Emenda 2026-11-21

Esta emenda prevalece sobre o cartaz em `design/referencias/` e em `figma-fonte/` nos pontos abaixo. PNG e `design/frontend.json` não mudam.

- Quarto cartão da faixa de impacto: rótulo **animais para adoção**, legenda **disponíveis** (no lugar de “castrações pagas”). A categoria de gasto permanece nas barras; o rótulo visível deixa de ser **Castração** e passa a **Gastos médicos** (emenda seguinte).
- Etiqueta **Disponível para adoção**: pílula, Nunito 800 12 px (`0.75 rem`), caixa-alta, fundo `--pessego`, texto `--marinho`.
- Botão primário e marinho: texto `--branco` em repouso, hover, foco, ativo e visitado. Fantasma: texto `--marinho`. Anel de foco 3 px; no botão marinho o anel é `--pessego`.
- Caixas “A gente aceita” e “Não dá pra aceitar”: mesma largura; de 768 px em diante, mesma altura, na home e em `/doar-livros`.
- Fio vertical do hero: 2 px no centro de um vão de 80 px, sem o painel azul por cima do fio, só a partir de 1200 px.
- De 1024 px em diante, “Doe via PIX”, o ícone e o arroba na mesma linha (`inline-flex`); 56 px entre a marca e “A estante” (`gap` 12 px + `margin-left` 44 px na navegação).

## Emenda 2026-11-21 — gastos médicos

Esta emenda prevalece sobre o cartaz em `design/referencias/` e em `figma-fonte/` só no rótulo e no ícone da barra que o cartaz chama de "Castração". PNG, `figma-fonte/` e `design/frontend.json` não mudam. A emenda de animais para adoção continua valendo.

- Nas barras de "Para onde vai cada real" (home, `/doar` e `/transparencia`), o rótulo é **Gastos médicos**. A ordem não muda. As porcentagens não mudam.
- O ícone dessa barra é uma cruz médica, 22 px, traço 2. Cor `--marinho` (`#0f2a48`) na faixa clara e `--pessego` (`#f8ce99`) no painel escuro. Sem `data:` e sem `style=`.
- Marca-texto do hero, rodapé e histórias que falam de castração não mudam.
- O quarto cartão continua "animais para adoção". A expressão "castrações pagas" continua ausente.

## Emenda 2026-11-21 — adoção

Esta emenda prevalece sobre o cartaz em `design/referencias/` e em `figma-fonte/` só nos pontos abaixo. PNG e `figma-fonte/` não mudam. As emendas de animais para adoção e de Gastos médicos continuam valendo.

- A navegação de 1024 px em diante inclui **Adoção** (`/adocao`) entre **Cães ajudados** e **Transparência**. Abaixo de 1024 px o item entra no menu hambúrguer. O vão de 56 px entre a marca e **A estante** não muda. Se a linha não couber sem rolagem horizontal, só o espaço entre os links pode cair até 16 px. O botão **Quero doar livros** não encolhe.
- A página `/adocao` não tem quadro no Figma. Segue a página interna clara: kicker, um H1 **Disponíveis para adoção**, cartões de cão já especificados e o botão primário **Falar com o sebo** para `/contato`. Sem lista, o aviso é o cartão de estado vazio, não uma grade vazia.
- A home ganha, depois de **Cães que estamos ajudando** e antes de **Para onde vai cada real**, a seção clara **Disponíveis para adoção**, com até três cartões e o botão marinho **Ver todos** para `/adocao`. Sem nenhum disponível, a seção não é desenhada. A seção **Cães que estamos ajudando** permanece.
- O terceiro cartão da faixa de impacto diz **animais ajudados** (não "animais atendidos"). O quarto continua **animais para adoção**.
- Em `/doar-livros`, a folga entre as caixas Aceita/Não aceita e **Entrega**, e entre **Entrega** e o megafone, é a mesma folga que já existe entre o último passo e as caixas. As duas caixas continuam do mesmo tamanho.
- Na barra escura do painel, o botão **Sair** tem texto `--pessego` e borda `--pessego` em repouso, hover, foco, ativo e visitado. No hover e no ativo o fundo do botão é `--painel`. O anel de foco continua 3 px `--pessego`. Nenhum rótulo de botão usa a cor do próprio fundo.

## Emenda 2026-11-21 — painel admin

Esta emenda prevalece sobre o cartaz em `design/referencias/` e em `figma-fonte/` só no miolo do painel, nas caixas, no grupo de arquivo, na lista de transparência e na separação de Configurações. PNG, `figma-fonte/` e `design/frontend.json` não mudam. A emenda de adoção (Sair pêssego) continua valendo.

- O miolo de `/admin` não repete Livros, Cães, Transparência, Equipe, Configurações e Histórico. Mostra o H1 **Painel**, a frase **Resumo do que está cadastrado.** e três cartões: número em Lilita One laranja (`--laranja`) e a legenda **livros cadastrados**, **cães cadastrados** ou **lançamentos**. Cartão: fundo `--creme-claro`, borda 2 px `--marinho`, raio 18. Os cartões não são links. A barra lateral não muda.
- Checkbox do painel (Publicado, Disponível para adoção): caixa de 20 px, cor de acento `--marinho`, rótulo Nunito 800 maiúsculo na mesma linha, gap 8 px. Não usa o visual de campo de texto (sem largura total, sem raio 12).
- Grupo de arquivo (Capa, Nova capa, Foto, Nova foto): rótulo maiúsculo, pelo menos 8 px, e a pílula **Escolher arquivo** já aprovada (Nunito 800, raio 999, texto branco, margem superior 0 na pílula). O nome do arquivo só aparece depois da escolha. Se já existe mídia pública, a edição mostra uma prévia de no máximo 96 px no lado maior, com texto alternativo.
- Transparência: **Incluir** fica a pelo menos 16 px abaixo de **Valor (R$)**. Cada lançamento é uma linha (descrição, valor alinhado, **Excluir**). O Excluir da lista é compacto: texto 14 px, preenchimento vertical 6 px, e continua fantasma com texto `--laranja-tinta`. Há pelo menos 12 px até o Excluir seguinte.
- Configurações: **PIX** e **Doação de livros** têm uma linha de 1 px `--marinho` e pelo menos 32 px entre a base do campo anterior e o topo do título. **Contato** não ganha essa linha acima. Os campos de cada bloco não mudam.
- Nenhum texto de botão usa a cor do próprio fundo. Sair permanece como na emenda de adoção.

## Emenda 2026-11-22 — destaque e carrossel na home

Esta emenda prevalece sobre o cartaz em `design/referencias/` e sobre a frase da emenda de adoção que criava, na home, a seção clara "Disponíveis para adoção". PNG da Opção A e `figma-fonte/` não mudam. As emendas de animais para adoção, Gastos médicos, Sair pêssego e painel admin continuam valendo. Referência do miolo novo: `design/referencias/op3-home-desktop.png` e `design/referencias/op3-home-mobile.png`.

- A home não tem seção "Disponíveis para adoção". O painel "Cães que estamos ajudando" continua no mesmo lugar e passa a conter o cartaz e a fileira.
- O cartaz só existe quando há cão publicado para adoção. Foto à esquerda a partir de 768 px e em cima abaixo disso, fita "Procura um lar", rótulo "Destaque para adoção", nome, trecho da história, "Quero conhecer {nome}" para a ficha e o segundo botão para `/adocao`. Sem chips de sexo, porte, castração ou vacina.
- Abaixo, "Todos os cães ajudados" e a fileira horizontal de todos os publicados, disponíveis primeiro, com a etiqueta quando a marca está ligada. Em 1440 px a fileira mostra três cartões e uma fatia do seguinte, para se ver que ela anda. A Opção 3 estática desenhava três cartões fechados; a fatia é o desvio aceito.
- "Na estante agora" é uma fileira horizontal do mesmo tipo, com os cartões e "Ver estante completa" de antes. Não é mais uma grade fixa de quatro.
- As duas fileiras e o cartaz, quando há mais de um e a fileira transborda, andam sozinhas cerca de 5 segundos, pausam, têm setas e pontos, encaixam no arrastar e respeitam menos movimento. Com um só item, sem setas e sem avanço sozinho.
- Rótulo do cartaz em `--laranja-tinta` sobre `--creme`. Fita com texto branco a 24 px sobre `--laranja`. Ponto ativo no painel em `--dourado`. O laranja vivo não serve de texto pequeno sobre creme nem de ponto sobre o painel.

## Emenda 2026-11-22 — refino do carrossel

Esta emenda prevalece sobre as frases da emenda "destaque e carrossel na home" que pediam uma fatia do cartão seguinte, setas Anterior e Próximo, e o botão Pausar movimentação. O resto daquela emenda continua: o cartaz mora no painel Cães que estamos ajudando, só entra cão publicado para adoção, a fita é Procura um lar, o segundo botão abre /adocao, e a etiqueta Disponível para adoção fica na fileira. PNG da Opção A, figma-fonte/ e as imagens op3 não mudam. Não há quadro novo do Figma; este texto é a referência do refino.

- O cartaz visível tem a mesma esquerda, a mesma direita e a mesma largura da união dos cartões de cão inteiros da página em repouso, tolerância de 1 px, em 390, 768, 1024 e 1440 px.
- Nenhuma das três regiões (cartaz, cães ajudados, Na estante agora) mostra barra de rolagem.
- Não há botões Anterior, Próximo nem Pausar movimentação. Desvio aceito no lugar do botão do WCAG 2.2.2: a troca sozinha para com o ponteiro em cima, com o foco dentro e durante o toque, e não existe quando a pessoa pede menos movimento.
- As fileiras mostram só cartões inteiros. Cabe 1 abaixo de 768 px, 2 de 768 a 1199 px e 3 a partir de 1200 px. Um ponto por página, com o nome Página {n} de {total}. Sem espiada e sem fade do próximo cartão. Na última página, os cartões que sobram alargam até as duas bordas.
- O cartaz mostra um cartaz inteiro por vez. Os pontos Mostrar {nome} só aparecem com dois ou mais cães no destaque. A troca sozinha do cartaz é cerca de 6 segundos. A das fileiras, cerca de 5 segundos.
- Abaixo de 768 px, a frase marcada do megafone "nos chama e traz pra gente!" tem pelo menos 24 px, peso 400, cor #B8460F sobre #F8CE99. Em 768 px e acima o tamanho não diminui (24 px na faixa intermediária, 40 px a partir de 1200 px). O resto do megafone não muda.

## Emenda 2026-12-01 — setas e loop contínuo

Esta emenda prevalece sobre as frases da emenda "refino do carrossel" que tiravam Anterior e Próximo, que só davam três cartões à estante a partir de 1200 px e que alargavam os cartões sobrando na última página. O resto daquela emenda continua: sem barra de rolagem, sem Pausar movimentação, pausa no ponteiro e no foco, cartaz alinhado à fileira de cães (tolerância de 1 px), só cartões inteiros, megafone com a frase marcada a pelo menos 24 px em 390 px, um cartaz inteiro por vez e a regra de quem entra no cartaz. PNG da Opção A, figma-fonte/ e as imagens op3 não mudam. Não há quadro novo do Figma; este texto é a referência.

- Anterior e Próximo ficam um de cada lado do trilho, na altura do meio do trilho, não numa barra acima. Selo redondo de 48 px (alvo de pelo menos 44), fundo creme, borda marinho de 2 px, sombra chapada 3×3 px marinho sem desfoque, marca em marinho. Hover com fundo dourado. Foco com contorno de 3 px: marinho no claro e dourado no painel. Não cobrem título, preço, Reservar, nome do cão nem os botões do cartaz. Não criam rolagem horizontal. Somem quando não há o que girar; nunca ficam desabilitadas.
- A estante anda um livro por passo e mostra sempre cartões inteiros: 1 abaixo de 768 px, 2 de 768 a 1023 px, 3 a partir de 1024 px, também na volta. A fileira de cães anda um cartão e continua com 1, 2 e 3 abaixo de 768, de 768 a 1199 e a partir de 1200 px.
- A volta do último ao primeiro desliza para a frente; a do primeiro ao último, para trás. Um ponto por item: "Mostrar a partir de {título}" na estante, "Mostrar a partir de {nome}" na fileira, "Mostrar {nome}" no cartaz.
- Abaixo de 768 px, Anterior e Próximo ficam na faixa debaixo do trilho, um de cada lado dos pontos, fora dos cartões; a partir de 768 px continuam ao meio das laterais do trilho.

## Emenda 2026-12-03 — menu, Pix e borda de Como doar

Esta emenda prevalece sobre o cartaz em `design/referencias/` e em `figma-fonte/` só nos pontos abaixo. PNG, `figma-fonte/` e `design/frontend.json` não mudam. As emendas anteriores continuam valendo, inclusive o vão de cerca de 56 px entre a marca e "A estante" e o botão "Quero doar livros" que não encolhe.

- De 1024 px em diante o cabeçalho gruda no topo (`sticky`). Abaixo disso ele rola com a página.
- "Doe via PIX" sai da faixa azul. De 1024 px em diante é um botão primário imediatamente à esquerda de "Quero doar livros", os dois no mesmo estilo, os dois para a direita do menu. Abaixo de 1024 px continua um único link no menu aberto. O Instagram permanece na faixa quando existe. O rodapé e a seção "Para onde vai cada real" não mudam.
- Se os dois botões não couberem na mesma linha dos links, o par desce junto para a linha seguinte do cabeçalho. A página não ganha rolagem horizontal.
- Em `/doar-livros` apenas, passos, "A gente aceita", "Não dá pra aceitar", Entrega e megafone usam a mesma borda marinho de 2 px (`--borda-card`). Raio e cores de preenchimento não mudam. O megafone da home continua com a borda de 3 px no desktop.

## Emenda 2026-12-08 — cabeçalho Opção I

Esta emenda prevalece sobre o bloco «Navegação» da seção 2, sobre a frase do vão de 56 px entre marca e «A estante», e sobre os dois primeiros pontos da emenda 2026-12-03 (cabeçalho sticky único de 1024 px e «Doe via PIX» ao lado de «Quero doar livros» no menu). **Não** prevalece sobre as bordas de 2 px em `/doar-livros` nem sobre as emendas do carrossel. PNG, `figma-fonte/` e `design/frontend.json` não mudam.

- **Menu público (desktop e mobile aberto):** cinco links, nesta ordem — A estante (`/catalogo`, destaque com ícone de livro aberto, sublinhado laranja 3 px, texto `--laranja-tinta`), Cães ajudados (`/caes`), Adoção (`/adocao`), Transparência (`/transparencia`), Contato (`/contato`). Não há «Como doar» no menu (o CTA do hero na home permanece).
- **Faixa marinho (≥ 1024 px, topo):** frase longa à esquerda; à direita ícone Instagram (só ícone, pêssego, se houver URL), «Doe via PIX» (contorno pêssego, fundo transparente) e «Quero doar livros» (fundo laranja, texto branco 19 px). Altura da faixa 52 px. Abaixo de 1024 px a faixa mostra só o texto curto centralizado, sem botões.
- **Barra creme (topo):** grade `1fr auto 1fr` — marca à esquerda, links centralizados na viewport, coluna direita vazia no topo. Recuo lateral do cabeçalho 64 px (≥ 1440) e 32 px (1024–1439), **sem** alterar o padding do `.miolo` (96 / 40 / 20). Alturas totais do header no topo: **146 px** (1440) e **130 px** (1024), incluindo fio 2 px.
- **Barra ao rolar (≥ 1024 px, com JS):** faixa some; cabeçalho fixo com sombra; alturas **56 px** (1440) e **52 px** (1024). Logo e tipografia encolhem; subtítulo some no compacto; em 1024 px rolado só a imagem da marca fica visível (nome permanece acessível). À direita, botão «Doar» com dropdown (PIX e livros). Espaçador reserva a altura do topo para evitar salto de conteúdo (CLS ≤ 1 px).
- **Tipografia:** «Sebo solidário» e letras de «A estante» usam `--laranja-tinta` (`#A13C0D`), não o laranja vivo do mockup renderizado.
- **Sem JS (≥ 1024):** cabeçalho sticky; faixa com os dois botões visíveis; sem botão «Doar» compacto.
- **Mobile:** hambúrguer como antes; painel com os cinco links, «Doe via PIX» em texto e «Quero doar livros» em pílula laranja largura total; cabeçalho não fixo ao rolar.

## Emenda 2026-12-08 — cores do lockup e da faixa (CQ-018)

Esta emenda prevalece sobre a cor do título «Cão Quixote» na seção 2 e sobre a frase da emenda Opção I que deixa o coração ao lado de «Doar livros» no dropdown. PNG, `figma-fonte/` e `design/frontend.json` não mudam. O resto da emenda Opção I continua.

- O título «Cão Quixote» na barra creme é `--marinho` (`#0F2A48`) direto sobre o creme, sem tarja pêssego, no topo e na barra compacta quando o nome está visível, também depois de a pessoa ter aberto a página inicial, no hover e no foco. «Sebo solidário» continua `--laranja-tinta`. A imagem do logo não muda. O nome do rodapé continua creme. As frases marcadas do hero e do megafone continuam com fundo pêssego e texto `--laranja-escuro`.
- Na faixa marinho, «Quero doar livros» mantém fundo laranja e texto branco também quando o link já foi aberto, no hover e no foco. «Doe via PIX» mantém texto e borda pêssego nesses mesmos estados. O coração continua nesse botão da faixa e no menu do celular.
- No dropdown «Doar», o item «Doar livros» não tem ícone de coração. O botão «Doar» continua com coração e chevron.

## Emenda 2026-12-08 — botão «Ir para a estante» (CQ-019)

Esta emenda prevalece sobre a lista de cinco links da emenda «cabeçalho Opção I» e sobre o fundo pêssego do link atual. Não prevalece sobre a emenda de cores da CQ-018. PNG, `figma-fonte/` e `design/frontend.json` não mudam.

- «A estante» sai dos links. Ficam Cães ajudados, Adoção, Transparência e Contato, centralizados. À direita, na mesma linha, o botão «Ir para a estante» (`/catalogo`), mesma pílula de «Quero doar livros» da faixa (fundo `#D35013`, texto branco 19 px peso 800, altura 36 px), ícone de livro à direita, 16 px, branco. A cor de repouso é a mesma na estante e nas outras páginas. Com o ponteiro, acompanha o escurecimento já usado por «Quero doar livros» (`#B8460F`).
- Página atual: risco de 2 px em `#0F2A48` sob o botão (vão de cerca de 2 px, sem aumentar a barra) e sob o link de texto atual. Sem fundo pêssego e sem sublinhado laranja.
- Barra rolada: o botão fica imediatamente à esquerda de «Doar», mesma altura 36 px e mesma letra 19 px.
- Celular: o botão é o primeiro item do menu, largura total, mesma grossura da pílula «Quero doar livros» do menu; esse último continua no fim, com o coração de hoje.
- Contraste medido: branco `#FFFFFF` sobre `#D35013` = 4,26:1 (luminância do laranja 0,196). No navegador a 1440 px o botão mediu `font-size` 19 px e `font-weight` 800, acima de 18,66 px e peso mínimo 700 para texto grande (mínimo 3:1). A cor `#D35013` não muda.

## Emenda CQ-020 — contato, Instagram, animais e transparência

Esta emenda prevalece sobre rotas e textos antigos nos PNG e em `figma-fonte/` nos pontos abaixo. PNG históricos e `figma-fonte/` não mudam.

- Rotas públicas de animais: `/animais` e `/animais/<slug>`. Painel: `/admin/animais` e subpáginas. `/caes` e `/admin/caes` não existem (404).
- Menu: «Animais ajudados» → `/animais`. Home: h2 «Animais que estamos ajudando», subtítulo «Todos os animais ajudados», placeholder «foto do animal».
- Reserva de livro disponível: botão «Reservar pelo Instagram (sai do site)»; aviso «Cite o código do livro na mensagem (DM).» Megafone home e `/doar-livros`: «Chamar no Instagram (sai do site)». Como comprar passo 2 cita Instagram e código do livro.
- `wa.me` só em `/contato` (main) e no rodapé.
- Contato e rodapé completo: sem cartões/itens Endereço e Horário (campos permanecem no admin).
- Ficha do livro: `.autor-ficha` com `font-size: clamp(1.5rem, 2.2vw, 2rem)`.
- Transparência: categorias «Transporte» e «Hospedagem» nas barras (ordem após Cuidados básicos).
