-- E2E seed (livros, transparência, settings para testes)
UPDATE site_settings SET
  whatsapp_e164 = '5511999887766',
  instagram_url = '@caoquixote.exemplo',
  email_publico = NULL,
  endereco = NULL,
  horario = NULL,
  pix_tipo = 'email',
  pix_chave = 'teste@example.com',
  pix_nome = 'CAO QUIXOTE',
  pix_cidade = 'SAO PAULO',
  doacao_passos = 'Passo 1',
  doacao_aceitos = 'Aceitos',
  doacao_recusados = 'Recusados',
  doacao_entrega = 'Entrega',
  atualizado_em = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
WHERE id = 1;

INSERT INTO livros (id, codigo, numero, titulo, autor, genero, titulo_norm, autor_norm, genero_norm,
  conservacao, preco_centavos, status, publicado, capa_chave, criado_em, atualizado_em)
VALUES
('e2e-l1', 'CQ-0001', 1, 'Dom Casmurro', 'Machado de Assis', 'Fantasia', 'dom casmurro', 'machado de assis', 'fantasia',
 'bom', 2500, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'),
('e2e-l2', 'CQ-0002', 2, 'O Cortiço', 'Aluísio Azevedo', 'Romance', 'o cortico', 'aluisio azevedo', 'romance',
 'regular', 1500, 'reservado', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'),
('e2e-l3', 'CQ-0003', 3, 'Quixote', 'Cervantes', 'Aventura', 'quixote', 'cervantes', 'aventura',
 'bom', 5000, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z');

UPDATE sequencias SET valor = 3 WHERE nome = 'livro';

INSERT INTO transparencia_itens (id, ano, mes, categoria, descricao, valor_centavos, criado_em, atualizado_em)
VALUES
('t1', 2025, 6, 'alimentacao', 'Ração (exemplo)', 50000, '2025-06-01T00:00:00Z', '2025-06-01T00:00:00Z'),
('t2', 2025, 6, 'castracao', 'Gastos médicos (exemplo)', 30000, '2025-06-01T00:00:00Z', '2025-06-01T00:00:00Z'),
('t3', 2025, 5, 'medicamentos', 'Remédios (exemplo)', 20000, '2025-05-01T00:00:00Z', '2025-05-01T00:00:00Z');

INSERT INTO animais (id, slug, nome, historia, custeado, publicado, ordem, criado_em, atualizado_em)
VALUES ('c1', 'rex-e2e00001', 'Rex (exemplo)', 'História curta (exemplo)', 'Ração e vet (exemplo)', 1, 1, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z');

UPDATE animais SET disponivel_para_adocao = 1 WHERE id = 'c1';

INSERT INTO animais (id, slug, nome, historia, custeado, publicado, ordem, criado_em, atualizado_em)
VALUES ('c2', 'oculto-e2e0002', 'Oculto (exemplo)', 'História curta (exemplo)', 'Ração e vet (exemplo)', 0, 2, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z');

UPDATE animais SET disponivel_para_adocao = 1 WHERE id = 'c2';

INSERT INTO animais (id, slug, nome, historia, custeado, publicado, ordem, criado_em, atualizado_em)
VALUES ('c3', 'nina-e2e00003', 'Nina (exemplo)', 'História curta (exemplo)', 'Ração e vet (exemplo)', 1, 3, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z');

UPDATE animais SET disponivel_para_adocao = 1 WHERE id = 'c3';

INSERT INTO animais (id, slug, nome, historia, custeado, publicado, ordem, criado_em, atualizado_em)
VALUES ('c4', 'thor-e2e00004', 'Thor (exemplo)', 'História curta (exemplo)', 'Ração e vet (exemplo)', 1, 4, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z');

INSERT INTO animais (id, slug, nome, historia, custeado, publicado, ordem, criado_em, atualizado_em)
VALUES ('c5', 'luna-e2e00005', 'Luna (exemplo)', 'História curta (exemplo)', 'Ração e vet (exemplo)', 1, 5, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z');

INSERT INTO livros (id, codigo, numero, titulo, autor, genero, titulo_norm, autor_norm, genero_norm,
  conservacao, preco_centavos, status, publicado, capa_chave, criado_em, atualizado_em)
VALUES
('e2e-l4', 'CQ-0004', 4, 'Um título comprido de propósito para alinhar a fileira (exemplo)', 'Autor (exemplo)', 'Suspense',
 'um titulo comprido de proposito para alinhar a fileira (exemplo)', 'autor (exemplo)', 'suspense',
 'bom', 900, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'),
('e2e-l5', 'CQ-0005', 5, 'Vidas Secas (exemplo)', 'Graciliano Ramos (exemplo)', 'Romance',
 'vidas secas (exemplo)', 'graciliano ramos (exemplo)', 'romance',
 'bom', 1800, 'disponivel', 1, NULL, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z');

UPDATE sequencias SET valor = 5 WHERE nome = 'livro';

-- 019: sequência acima dos números usados pelos testes do carrossel (CQ-0006..0009).
UPDATE sequencias SET valor = 15 WHERE nome = 'livro';
