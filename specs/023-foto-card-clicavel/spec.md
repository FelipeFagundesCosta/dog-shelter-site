# Feature Specification: Foto clicável nos cartões de animais

**Feature Branch**: `023-foto-card-clicavel`

**Created**: 2026-12-22

**Status**: Implementado (local, aguardando aprovação do Felipe para push/deploy)

**Input**: Pedido do Felipe (t131u): "faça clicar na foto tambem levar para a pagina do animal, nao soh o nome".

## Decisões

- O componente `AnimalCard` é usado em `/animais`, `/adocao` e no carrossel "Todos os animais ajudados" da home; a mudança vale para os três.
- A foto (ou o placeholder "foto do animal", quando o animal não tem foto) fica dentro de um link `<a class="foto-link">` com o mesmo `href` do nome (`/animais/<slug>`).
- O link da foto tem `tabindex="-1"` e `aria-hidden="true"`: quem usa teclado ou leitor de tela continua com um único link por cartão (o nome), sem duplicata.
- Visual idêntico: o link é `display: block`, sem sublinhado, com `cursor: pointer`; tamanhos, bordas e espaçamentos da foto não mudam.
- Carrossel: a imagem recebe `draggable="false"` para o arraste nativo da imagem não atrapalhar o arraste/deslize; o bloqueio de clique após arrastar do carrossel continua valendo (é feito na fase de captura).
- O destaque "Procura um lar" da home não é um `AnimalCard` (a foto não fica ao lado de um nome-link, e há o botão "Quero conhecer ..."); fica fora do escopo.

## User Scenarios & Testing

1. **Given** a lista `/animais`, **When** alguém clica na foto (ou no placeholder) de um cartão, **Then** abre a página desse animal.
2. **Given** `/adocao` ou o carrossel de animais da home, **When** clica na foto, **Then** abre a página desse animal.
3. **Given** navegação por teclado, **When** percorre um cartão com Tab, **Then** o link da foto não recebe foco; só o nome.
4. **Given** o carrossel de animais da home, **When** arrasta a faixa, **Then** o arraste continua funcionando e não navega por engano.

Testes: `tests/e2e/foto-card-clicavel-023.spec.ts`.
