# Research: UI e UX do painel admin

## 1. De onde nasce a branch

- **Decision**: `007-admin-ux` nasce de `006-adocao` em `1929c5b`, não da `main`.
- **Rationale**: A `main` está em `ed3f242` ("docs: adiciona contexto do projeto Cão Quixote") e não contém o site. A base aprovada da CQ-009 é `006-adocao` @ `1929c5b`.
- **Alternatives considered**: Criar a branch a partir da `main` atualizada, como diz a constituição em geral. Rejeitado porque apagaria o produto já aprovado.

## 2. Stack

- **Decision**: Manter Astro ^5.18.2, TypeScript estrito, D1, Vitest ^4.1.12, Playwright ^1.65.1, axe ^4.14.0. Node do ambiente: v24.22.1. `engines.node` é `>=20.19.0`. Nenhum pacote novo.
- **Rationale**: A tarefa é visual e de contagem. A stack já tem lint, typecheck, test, build e test:e2e.
- **Alternatives considered**: Componente de UI externo para checkbox e upload. Rejeitado: aumenta dependência e foge da Opção A.

## 3. Por que a caixa vira barra vazia

- **Decision**: Tratar duas causas. (a) `.campo` em `src/styles/global.css` aplica `appearance: none`, `width: 100%`, `padding: 12px 16px` e `border-radius: 12px` a todo `input.campo`, e os quatro formulários põem `class="campo"` no checkbox. (b) `src/pages/admin/livros/novo.astro` ainda tem estilo scoped `input, select { width: 100% }`, que estica a caixa mesmo depois de tirar a classe `campo`.
- **Rationale**: Leitura de `global.css` (regra `.campo`) e dos quatro `.astro`. O arquivo de upload já escapa dessa regra por um seletor mais específico, `input[type="file"].campo`, que o deixa com 1 px. A caixa não tem esse escape.
- **Alternatives considered**: Só tirar a classe `campo`. Rejeitado no livro novo, por causa do estilo scoped. Copiar `.escolha` (20 px com tique em `data:image/svg+xml`). Rejeitado: a CSP em `src/middleware.ts` tem `img-src 'self'` mais a base R2, sem `data:`, e a tarefa proíbe SVG em `data:` novo.

## 4. Aparência da caixa

- **Decision**: Classe nova `caixa-marcar` no checkbox, sem classe `campo`. `appearance: auto`, `accent-color: var(--marinho)`, 20×20 px. O `label` que envolve a caixa fica `inline-flex` com gap de 8 px. A mesma regra entra no `<style>` scoped de `livros/novo.astro`, ao lado do `form label { display: block }` que só essa página tem. Não se depende de o CSS global vencer o seletor scoped: o compilador do Astro não foi lido o bastante para cravar a especificidade. Não acrescentar `id` onde não existe (as caixas do cão não têm `id`). Não mudar `name` nem `value`.
- **Rationale**: 20 px cabe na faixa de 16 a 24 da spec. A marca é a do navegador, sem imagem. O `label` envolvente já associa o rótulo.
- **Alternatives considered**: Interruptor desenhado em CSS. Rejeitado na clarificação. Caixa de 44 px. Rejeitado: voltaria a parecer campo.

## 5. Pílula e nome do arquivo

- **Decision**: Não alterar o DOM da pílula que `tests/e2e/design-fidelity.spec.ts` já exige: `label.arquivo-acao` com texto "Escolher arquivo", `display: inline-flex`, `margin-top: 0`, Nunito 800, 16 px, fundo `rgb(15, 42, 72)`, texto `rgb(255, 255, 255)`, raio 999 px. O `input[type=file].campo` conserva `id`, `name` e `accept`. A folga de pelo menos 8 px fica em `.arquivo { margin-top: 12px }`, não na pílula. O nome vai para um `<span class="arquivo-nome" aria-live="polite">` vazio, preenchido por `src/scripts/arquivo-nome.ts` com `textContent` no `change`. O script é importado por `<script>` processado em `Admin.astro`, como `Cabecalho.astro` importa `src/scripts/menu.ts`. Sem `is:inline`.
- **Rationale**: A CSP é `script-src 'self'`. Astro empacota o script. O teste da pílula falha se o corpo contiver as três frases proibidas, então o span nasce vazio. `setInputFiles` continua no input que já existe.
- **Alternatives considered**: Mostrar "Nenhum arquivo escolhido" antes da escolha. Rejeitado pelo teste e pela spec. Script inline. Rejeitado pela CSP.

## 6. Prévia

- **Decision**: Na edição, se `capa_chave` ou `foto_chave` não for vazia e `R2_PUBLIC_BASE_URL` for string não vazia, desenhar `<img class="arquivo-previa">` com `urlPublica` de `src/lib/midia.ts` e `alt` ("Capa atual de …" / "Foto atual de …"). Lado maior no máximo 96 px. Sem base ou sem chave, não desenhar a imagem.
- **Rationale**: `urlPublica` faz `base.replace`. Base vazia geraria um endereço relativo e uma imagem quebrada, que a spec proíbe. O seed e2e grava `capa_chave` NULL, então a suíte não exige prévia visível; exige a ausência de imagem quebrada.
- **Alternatives considered**: Sempre desenhar a prévia com um placeholder. Rejeitado: o Felipe pediu prévia da capa atual ou o nome escolhido, não um desenho falso.

## 7. Transparência

- **Decision**: Formulário com classe `form-lancamento` e `form.form-lancamento > button.btn-prim { margin-top: 16px }`. Lista `ul.lancamentos` sem marcador, cada `li` em grade (`1fr`, coluna de valor, botão). Botão continua `btn btn-perigo` e ganha `btn-compacto` (`padding: 6px 14px`, `font-size: 0.875rem`, `min-height: 24px`). O `form` de exclusão conserva `action`, csrf e `confirmar=sim`. Abaixo de 768 px a grade vira duas colunas e o valor ocupa a primeira, para não estourar 390 px.
- **Rationale**: `.btn` hoje tem `padding: 15px 26px` e `font-size: 1rem`, que é o tamanho colado da captura. `.form-linha` é `display: inline`, por isso o botão entra no fluxo do texto. O POST não muda.
- **Alternatives considered**: Manter 44 px de altura e só aumentar o gap. Rejeitado na clarificação: o pedido é diminuir o Excluir. WCAG 2.2 AA (2.5.8) pede 24 px, não 44.

## 8. Configurações

- **Decision**: Classe `config-secoes` no `form`. Regra `form.config-secoes > h2:not(:first-of-type)` com `margin-top: 32px`, `padding-top: 16px` e `border-top: 1px solid var(--marinho)`. Não mudar campos, ids, names nem a ordem Contato, PIX, Doação de livros.
- **Rationale**: A folga da spec é da base do campo até o topo da caixa do título. `margin-top: 32px` é essa distância; a linha é a borda superior; o texto do título fica 16 px abaixo da linha. Contato é o primeiro `h2` e não recebe a regra.
- **Alternatives considered**: Envolver cada bloco num `<section>` com borda. Rejeitado: redesenharia o miolo, e o Felipe disse que as seções por dentro estão boas.

## 9. Resumo do miolo

- **Decision**: Três `COUNT(*)` sem `WHERE`, helper `numeroResumo`, cartões que não são links. Legendas "livros cadastrados", "cães cadastrados" e "lançamentos". Frase exata "Resumo do que está cadastrado." Remover `ul.atalhos`. A barra em `src/layouts/Admin.astro` não muda de ordem nem de `href`.
- **Rationale**: O `ul.atalhos` de `src/pages/admin/index.astro` repete os destinos, e ainda numa ordem diferente da barra (Configurações antes de Equipe). Cartão-link seria um segundo menu. Contar só publicados esconderia o rascunho que a spec manda incluir.
- **Alternatives considered**: Seis cartões, um por destino. Rejeitado na clarificação. Boas-vindas sem números. Rejeitado: a tarefa pede quantidade real.

## 10. Contraste do botão primário (ciclo 2)

- **Decision**: Não mudar `--laranja` (`#D35013`), `--laranja-escuro` (`#B8460F`) nem `.btn-prim` em `src/styles/global.css` (linhas 216–227). O repouso, o foco e o pressionado continuam branco sobre `#D35013`. O hover continua branco sobre `#B8460F`. O `:active` de `.btn` (linha 212) só aplica `translateY(1px)` e não troca o fundo. O teste `assertContraste` em `tests/e2e/admin-sair.spec.ts` deixa de sair cedo nas classes `btn-prim` e `btn-marinho`: mede a razão e exige 3:1 quando o `font-size` computado é ≥ 19 px e o peso é ≥ 700, e 4,5:1 nos outros rótulos. O Incluir em `/admin/transparencia` continua com fundo `rgb(211, 80, 19)` no repouso e `rgb(184, 70, 15)` no hover.
- **Rationale**: O ciclo 1 mediu 4,26:1 no repouso e no foco e 5,36:1 no hover (texto `rgb(255, 255, 255)`, 19 px, peso 800). A spec do ciclo 1 pedia 4,5:1 para todo botão e tratava esse rótulo como texto normal. Isso contradiz o critério 1.4.3 (texto grande, limiar 3:1) e a `design/design-spec.md`: a tabela de contraste registra branco/laranja 4,26:1 só para ≥ 19 px negrito; o botão primário é fundo `--laranja` com rótulo branco a 19 px; o desvio aceito 1 descreve exatamente esse par. `.btn-prim` também pinta Quero doar livros, Reservar e Copiar código PIX. Escurecer a classe mudaria o site público. O Tester de Front-end aprovou o ciclo 1 e classificou a mesma medida como desvio aceito 1. O Excluir compacto a 14 px já passa de 4,5:1 (5,53:1 no repouso, 4,95:1 no hover) e não entra nessa exceção.
- **Alternatives considered**: Trocar o repouso para `#B8460F` para alcançar 4,5:1. Rejeitado: o hover já é essa cor, a design-spec reserva `--laranja-escuro` para rótulo abaixo de 19 px, e a paleta não tem um laranja de botão mais escuro. Inventar uma cor nova. Rejeitado: fora dos tokens. Exigir 4,5:1 só no painel, com uma classe diferente. Rejeitado: o painel deixa de seguir o botão primário da Opção A.

## 11. O que não se mexe no visual já aprovado

- **Decision**: Não editar o bloco `.admin-topo-marinho a.btn-fantasma` nem o `href` de Sair. Não editar adoção, home, `/doar-livros` nem o rótulo Gastos médicos. A emenda nova em `design/design-spec.md` só acrescenta a seção do painel. PNG, `figma-fonte/` e `design/frontend.json` não mudam: as rotas de admin já estão em `frontend.json`.
- **Rationale**: A CQ-009 aprovou esses pontos. `frontend.json` já lista `/admin` e as subrotas.
- **Alternatives considered**: Reauditar Sair nesta tarefa. O teste `tests/e2e/admin-sair.spec.ts` já faz isso; basta não quebrá-lo.
