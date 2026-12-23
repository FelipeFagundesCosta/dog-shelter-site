# Feature Specification: Busca nas listas do admin (livros e animais)

**Feature Branch**: `024-busca-admin`

**Created**: 2026-12-22

**Status**: Implementado (local, aguardando aprovação do Felipe para push/deploy)

**Input**: Pedido do Felipe: "Implemente ferramenta de busca dos livros na pagina de admin tambem. Faca uma simplificada apenas por nome para a dos animais tambem".

## Decisões

- **Livros (`/admin/livros`)**: busca igual à do catálogo público (`/catalogo`): procura no título, no autor e no gênero, sem diferenciar maiúsculas nem acentos (usa as colunas `titulo_norm`, `autor_norm`, `genero_norm`, já existentes). No admin também procura pelo **código** (ex.: `CQ-0002`), porque a tabela do admin mostra o código e ele é útil para achar um livro.
- **Todos os livros**: diferente do catálogo público (só publicados e disponíveis), a busca do admin inclui reservados, vendidos e rascunhos.
- **Animais (`/admin/animais`)**: busca simplificada só pelo nome, sem diferenciar maiúsculas nem acentos. A tabela `animais` não tem coluna normalizada; como a lista é pequena, o filtro é feito no servidor depois de ler a lista, com a mesma função `norm` do site. Assim não precisa de migration.
- **Servidor + query string**: formulário GET com `?q=`; funciona sem JavaScript e o termo fica na URL (dá para recarregar/compartilhar). As listas do admin não têm paginação hoje.
- **Termo**: aparado e limitado a 40 caracteres, como no catálogo. `%`, `_` e `\` digitados são tratados como texto literal.
- **Interface**: campo com rótulo, botão "Buscar" e, quando há busca, link "Limpar busca", contagem ("N livros encontrados para ...") e, sem resultados, um aviso no lugar da tabela. Estilo dos campos e botões do próprio painel.
- **Sem migration.**

## User Scenarios & Testing

1. **Given** o admin de livros, **When** busca "cortico", **Then** vê "O Cortiço" (reservado), mesmo com maiúsculas/acentos diferentes.
2. **Given** o admin de livros, **When** busca por autor, gênero ou código, **Then** vê os livros correspondentes.
3. **Given** uma busca sem resultados, **When** a página carrega, **Then** vê "Nenhum livro encontrado" e pode limpar a busca.
4. **Given** o admin de animais, **When** busca "rex", **Then** vê só os animais com "rex" no nome.

Testes: `tests/unit/busca-admin.test.ts`, `tests/e2e/busca-admin-024.spec.ts`.
