DELETE FROM livros WHERE titulo LIKE '%(exemplo)%' OR autor LIKE '%(exemplo)%';
DELETE FROM animais WHERE nome LIKE '%(exemplo)%';
DELETE FROM transparencia_itens WHERE descricao LIKE '%(exemplo)%';

UPDATE site_settings SET
  whatsapp_e164 = '5500000000000',
  instagram_url = '@caoquixote.exemplo',
  email_publico = 'contato@exemplo.local',
  endereco = 'Rua Exemplo, 123 — Cidade Exemplo',
  horario = 'Ter a Sáb 10h–18h (exemplo)',
  pix_tipo = 'email',
  pix_chave = 'pix@exemplo.local',
  pix_nome = 'CAO QUIXOTE',
  pix_cidade = 'SAO PAULO',
  doacao_passos = '1. Separe os livros (exemplo)',
  doacao_aceitos = 'Romances e infantil (exemplo)',
  doacao_recusados = 'Enciclopédias danificadas (exemplo)',
  doacao_entrega = 'Combine pelo WhatsApp (exemplo)',
  atualizado_em = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
WHERE id = 1;

-- D1 limita compound SELECT a 5 termos; 16 livros em quatro blocos printf CQ-
INSERT INTO livros (id, codigo, numero, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco_centavos, status, publicado, criado_em, atualizado_em)
SELECT lower(hex(randomblob(16))), 'CQ-' || printf('%04d', valor), valor, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco, status, pub, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'
FROM (
  SELECT 1 as valor, 'Dom Casmurro (exemplo)' as titulo, 'Machado de Assis (exemplo)' as autor, 'Romance' as genero, 'dom casmurro (exemplo)' as titulo_norm, 'machado de assis (exemplo)' as autor_norm, 'romance' as genero_norm, 'bom' as conservacao, 1500 as preco, 'disponivel' as status, 1 as pub
  UNION SELECT 2, 'Memórias Póstumas de Brás Cubas (exemplo)', 'Machado de Assis (exemplo)', 'Romance', 'memorias postumas de bras cubas (exemplo)', 'machado de assis (exemplo)', 'romance', 'otimo', 2000, 'disponivel', 1
  UNION SELECT 3, 'Quincas Borba (exemplo)', 'Machado de Assis (exemplo)', 'Romance', 'quincas borba (exemplo)', 'machado de assis (exemplo)', 'romance', 'regular', 1200, 'disponivel', 1
  UNION SELECT 4, 'O Alienista (exemplo)', 'Machado de Assis (exemplo)', 'Conto', 'o alienista (exemplo)', 'machado de assis (exemplo)', 'conto', 'bom', 800, 'disponivel', 1
  UNION SELECT 5, 'A Cartomante (exemplo)', 'Machado de Assis (exemplo)', 'Conto', 'a cartomante (exemplo)', 'machado de assis (exemplo)', 'conto', 'gasto', 500, 'disponivel', 1
);

INSERT INTO livros (id, codigo, numero, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco_centavos, status, publicado, criado_em, atualizado_em)
SELECT lower(hex(randomblob(16))), 'CQ-' || printf('%04d', valor), valor, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco, status, pub, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'
FROM (
  SELECT 6 as valor, 'O Cortiço (exemplo)' as titulo, 'Aluísio Azevedo (exemplo)' as autor, 'Romance' as genero, 'o cortico (exemplo)' as titulo_norm, 'aluisio azevedo (exemplo)' as autor_norm, 'romance' as genero_norm, 'regular' as conservacao, 1800 as preco, 'reservado' as status, 1 as pub
  UNION SELECT 7, 'O Mulato (exemplo)', 'Aluísio Azevedo (exemplo)', 'Romance', 'o mulato (exemplo)', 'aluisio azevedo (exemplo)', 'romance', 'bom', 2200, 'disponivel', 1
  UNION SELECT 8, 'Dom Quixote (exemplo)', 'Cervantes (exemplo)', 'Aventura', 'dom quixote (exemplo)', 'cervantes (exemplo)', 'aventura', 'otimo', 3500, 'disponivel', 1
  UNION SELECT 9, 'Os Lusíadas (exemplo)', 'Camões (exemplo)', 'Poesia', 'os lusiadas (exemplo)', 'camoes (exemplo)', 'poesia', 'bom', 4000, 'disponivel', 1
  UNION SELECT 10, 'Iracema (exemplo)', 'José de Alencar (exemplo)', 'Romance', 'iracema (exemplo)', 'jose de alencar (exemplo)', 'romance', 'otimo', 1600, 'disponivel', 1
);

INSERT INTO livros (id, codigo, numero, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco_centavos, status, publicado, criado_em, atualizado_em)
SELECT lower(hex(randomblob(16))), 'CQ-' || printf('%04d', valor), valor, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco, status, pub, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'
FROM (
  SELECT 11 as valor, 'Senhora (exemplo)' as titulo, 'José de Alencar (exemplo)' as autor, 'Romance' as genero, 'senhora (exemplo)' as titulo_norm, 'jose de alencar (exemplo)' as autor_norm, 'romance' as genero_norm, 'regular' as conservacao, 1900 as preco, 'disponivel' as status, 1 as pub
  UNION SELECT 12, 'O Guarani (exemplo)', 'José de Alencar (exemplo)', 'Aventura', 'o guarani (exemplo)', 'jose de alencar (exemplo)', 'aventura', 'bom', 2100, 'vendido', 1
  UNION SELECT 13, 'A Moreninha (exemplo)', 'Joaquim Manuel de Macedo (exemplo)', 'Romance', 'a moreninha (exemplo)', 'joaquim manuel de macedo (exemplo)', 'romance', 'gasto', 700, 'disponivel', 1
  UNION SELECT 14, 'Memórias de um Sargento de Milícias (exemplo)', 'Manuel Antônio de Almeida (exemplo)', 'Romance', 'memorias de um sargento de milicias (exemplo)', 'manuel antonio de almeida (exemplo)', 'romance', 'bom', 2500, 'disponivel', 1
  UNION SELECT 15, 'Cinco Minutos (exemplo)', 'José de Alencar (exemplo)', 'Conto', 'cinco minutos (exemplo)', 'jose de alencar (exemplo)', 'conto', 'otimo', 900, 'disponivel', 1
);

INSERT INTO livros (id, codigo, numero, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco_centavos, status, publicado, criado_em, atualizado_em)
SELECT lower(hex(randomblob(16))), 'CQ-' || printf('%04d', valor), valor, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco, status, pub, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'
FROM (
  SELECT 16 as valor, 'Rascunho do Sebo (exemplo)' as titulo, 'Equipe (exemplo)' as autor, 'Outros' as genero, 'rascunho do sebo (exemplo)' as titulo_norm, 'equipe (exemplo)' as autor_norm, 'outros' as genero_norm, 'regular' as conservacao, 1000 as preco, 'disponivel' as status, 0 as pub
);

UPDATE sequencias SET valor = (SELECT MAX(numero) FROM livros) WHERE nome = 'livro';

INSERT INTO animais (id, slug, nome, historia, custeado, publicado, ordem, criado_em, atualizado_em) VALUES
('ex-c1', 'mel-exemplo01', 'Mel (exemplo)', 'Resgatada em 2024 (exemplo)', 'Castração e vacinas (exemplo)', 1, 1, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'),
('ex-c2', 'thor-exemplo02', 'Thor (exemplo)', 'Cuidados pós-cirurgia (exemplo)', 'Medicamentos (exemplo)', 1, 2, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'),
('ex-c3', 'luna-exemplo03', 'Luna (exemplo)', 'Chegou filhote (exemplo)', 'Ração e vermífugo (exemplo)', 1, 3, '2025-02-01T00:00:00Z', '2025-02-01T00:00:00Z'),
('ex-c4', 'bidu-exemplo04', 'Bidu (exemplo)', 'Ainda em adaptação (exemplo)', 'Consulta (exemplo)', 0, 4, '2025-03-01T00:00:00Z', '2025-03-01T00:00:00Z'),
('ex-c5', 'nino-exemplo05', 'Nino (exemplo)', 'Chegou adulto (exemplo)', 'Consulta (exemplo)', 1, 5, '2025-03-01T00:00:00Z', '2025-03-01T00:00:00Z');

UPDATE animais SET disponivel_para_adocao = 1 WHERE id IN ('ex-c1', 'ex-c2', 'ex-c4');

INSERT INTO transparencia_itens (id, ano, mes, categoria, descricao, valor_centavos, criado_em, atualizado_em) VALUES
('ex-t01', 2025, 9, 'alimentacao', 'Ração do mês (exemplo)', 18000, '2025-09-02T00:00:00Z', '2025-09-02T00:00:00Z'),
('ex-t02', 2025, 9, 'castracao', 'Mutirão (exemplo)', 25000, '2025-09-08T00:00:00Z', '2025-09-08T00:00:00Z'),
('ex-t03', 2025, 9, 'medicamentos', 'Vermífugo (exemplo)', 4000, '2025-09-15T00:00:00Z', '2025-09-15T00:00:00Z'),
('ex-t04', 2025, 9, 'cuidados', 'Coleiras (exemplo)', 1500, '2025-09-20T00:00:00Z', '2025-09-20T00:00:00Z'),
('ex-t05', 2025, 10, 'alimentacao', 'Ração extra (exemplo)', 9000, '2025-10-03T00:00:00Z', '2025-10-03T00:00:00Z'),
('ex-t06', 2025, 10, 'medicamentos', 'Antibiótico (exemplo)', 7000, '2025-10-12T00:00:00Z', '2025-10-12T00:00:00Z'),
('ex-t07', 2025, 10, 'outros', 'Transporte (exemplo)', 3000, '2025-10-18T00:00:00Z', '2025-10-18T00:00:00Z'),
('ex-t08', 2025, 11, 'alimentacao', 'Ração de novembro (exemplo)', 20000, '2025-11-02T00:00:00Z', '2025-11-02T00:00:00Z'),
('ex-t09', 2025, 11, 'castracao', 'Duas cirurgias (exemplo)', 32000, '2025-11-06T00:00:00Z', '2025-11-06T00:00:00Z'),
('ex-t10', 2025, 11, 'medicamentos', 'Anti-inflamatório (exemplo)', 5500, '2025-11-09T00:00:00Z', '2025-11-09T00:00:00Z'),
('ex-t11', 2025, 11, 'cuidados', 'Banho e tosa (exemplo)', 2500, '2025-11-14T00:00:00Z', '2025-11-14T00:00:00Z'),
('ex-t12', 2025, 11, 'outros', 'Caixa de transporte (exemplo)', 8000, '2025-11-20T00:00:00Z', '2025-11-20T00:00:00Z');