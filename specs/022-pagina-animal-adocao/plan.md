# Plano — 022 página do animal opção B

1. `migrations/0009_adocao_config.sql`: `ALTER TABLE site_settings ADD COLUMN adocao_config TEXT;` (só schema).
2. `src/lib/adocao-config.ts`: tipo, padrões, leitura/parse tolerante do JSON, validação do formulário, substituição de `{nome}`, montagem do link do WhatsApp.
3. `src/pages/animais/[slug].astro`: layout opção B; carrega settings; mostra a linha do tempo só se disponível e ativo.
4. `src/styles/global.css`: estilos do layout e da linha do tempo (base no protótipo opcao-b).
5. `src/pages/admin/configuracoes.astro`: seção "Adoção de animais" no mesmo formulário; grava JSON em `adocao_config`; auditoria mantida.
6. Testes: `tests/unit/adocao-config.test.ts`; `tests/e2e/pagina-animal-022.spec.ts`.
7. Verificação: typecheck, lint, unit, e2e (1 worker), comparação visual com o protótipo em 390/768/1024/1440.
