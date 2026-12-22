# Feature Specification: Página do animal (opção B) e seção "Como adotar" configurável

**Feature Branch**: `022-pagina-animal-adocao`

**Created**: 2026-12-22

**Status**: Draft

**Input**: Pedido do Felipe (t126u/t127u): na página do animal, nome, história etc. ao lado da imagem; seção de processo de adoção parecida com "Como doar livros", configurável no admin, com botão de contato. Felipe escolheu a **opção B** dos protótipos em `/workspace/cqb28/prototipos/opcao-b.html` (cartão de informações fixo + linha do tempo vertical).

## Decisões

- **Layout (opção B)**: foto à esquerda; à direita, cartão de informações (selo, nome, chips, história, "O sebo custeou", botões PIX / Doe livros, "Voltar à lista"); abaixo do cartão, na mesma coluna, a seção de adoção em linha do tempo vertical. **Atualização (t128u)**: o cartão de informações não é mais fixo (`position: sticky`), porque ao rolar ele descia por cima da linha do tempo; cartão e linha do tempo rolam juntos, e nenhum elemento é fixo. Abaixo de 1200 px as colunas empilham (antes era abaixo de 1024 px), para a linha do tempo não ficar estreita. No celular tudo empilhado (foto, cartão, linha do tempo).
- **Quem vê a seção de adoção**: só animais com `disponivel_para_adocao = 1` (campo já existente, 0/1) e com a seção ligada nas configurações. Animais só "ajudados" continuam com o layout em duas colunas, sem a seção.
- **Armazenamento**: reaproveita `site_settings` (linha única id=1). Não existe tabela chave-valor. É preciso a migration **0009**, só schema: uma coluna `adocao_config TEXT` (JSON) anulável. Nenhum dado/conteúdo na migration; os padrões ficam no código.
- **Padrões (no código, quando nada foi salvo)**:
  - título: `Como adotar o {nome}?`
  - passos: `Chame a gente no WhatsApp ou no Instagram` / `Responda algumas perguntas rápidas para sabermos se você está apto` / `Se estiver tudo certo, levamos seu novo amiguinho até você`
  - botão: `Quero adotar o {nome}`
  - mensagem: `Olá! Quero adotar o {nome} e gostaria de saber mais sobre o processo de adoção.`
- **WhatsApp**: usa `site_settings.whatsapp_e164` (só dígitos). Sem número configurado, o botão leva a `/contato`.
- **Salvar**: o formulário de Configurações continua sendo um só; os campos novos são gravados junto, com o mesmo CSRF, autenticação (middleware do admin) e auditoria.

## User Scenarios & Testing

### User Story 1 - Página do animal opção B (P1)

1. **Given** um animal publicado e disponível para adoção, **When** alguém abre `/animais/<slug>` no desktop, **Then** vê a foto à esquerda e, à direita, o cartão com selo, nome, chips, história, custeio, botões e "Voltar à lista", e abaixo do cartão a linha do tempo "Como adotar".
2. **Given** um animal publicado que não está para adoção, **When** alguém abre a página, **Then** vê foto e informações lado a lado, sem a seção de adoção.
3. **Given** o celular (390), **When** abre a página, **Then** foto, cartão e linha do tempo aparecem empilhados, sem rolagem horizontal.

### User Story 2 - Configurar a seção no admin (P1)

1. **Given** o admin em Configurações, **When** abre a página, **Then** vê a seção "Adoção de animais" com: mostrar/ocultar, título, até 4 passos (título + descrição opcional), texto do botão e modelo da mensagem do WhatsApp.
2. **Given** valores válidos, **When** salva, **Then** a página do animal disponível mostra os novos textos, com `{nome}` trocado pelo nome do animal.
3. **Given** a seção desligada, **When** abre a página de um animal disponível, **Then** a seção não aparece.
4. **Given** texto acima do limite ou passo com descrição sem título, **When** salva, **Then** volta 400 com mensagem, sem gravar.
5. **Given** POST sem CSRF válido ou sem sessão de admin, **When** envia, **Then** é recusado como nas outras configurações.

## Requisitos

- **FR-001**: Layout opção B em `/animais/<slug>`.
- **FR-002**: Seção de adoção só para `disponivel_para_adocao = 1` e seção ativa.
- **FR-003**: Migration 0009 só schema (`ALTER TABLE site_settings ADD COLUMN adocao_config TEXT`).
- **FR-004**: Admin Configurações com a seção "Adoção de animais"; validação de tamanhos; saída escapada pelo Astro.
- **FR-005**: Botão para `https://wa.me/<whatsapp_e164>?text=<mensagem codificada>`.
- **FR-006**: Passos sem título não aparecem; descrições opcionais.
- **FR-007**: Testes unitários e e2e.

## Fora de escopo

Push, deploy e migration em produção (dependem do OK do Felipe).
