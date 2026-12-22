-- 022: configuração da seção "Como adotar" da página do animal (somente schema, sem dados).
-- Guarda um JSON com título, passos, texto do botão e modelo da mensagem. NULL = usar os padrões do código.
ALTER TABLE site_settings ADD COLUMN adocao_config TEXT;
