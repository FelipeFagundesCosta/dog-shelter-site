DELETE FROM livros WHERE titulo LIKE '%(exemplo)%' OR autor LIKE '%(exemplo)%';
DELETE FROM caes WHERE nome LIKE '%(exemplo)%';
DELETE FROM transparencia_itens WHERE descricao LIKE '%(exemplo)%';

UPDATE site_settings SET
  whatsapp_e164 = '5500000000000',
  instagram_url = 'https://instagram.com/caoquixote.exemplo',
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

-- Livros exemplo (simplificado; números CQ- alinhados após reset parcial)
INSERT INTO livros (id, codigo, numero, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco_centavos, status, publicado, criado_em, atualizado_em)
SELECT lower(hex(randomblob(16))), 'CQ-' || printf('%04d', valor), valor, titulo, autor, genero, titulo_norm, autor_norm, genero_norm, conservacao, preco, status, pub, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'
FROM (
  SELECT 1 as valor, 'Dom Casmurro (exemplo)' as titulo, 'Machado (exemplo)' as autor, 'Romance' as genero, 'dom casmurro exemplo' as titulo_norm, 'machado exemplo' as autor_norm, 'romance' as genero_norm, 'bom' as conservacao, 1500 as preco, 'disponivel' as status, 1 as pub
  UNION SELECT 2, 'O Pequeno Príncipe (exemplo)', 'Saint-Exupéry (exemplo)', 'Infantil', 'pequeno principe exemplo', 'saint exupery exemplo', 'infantil', 'otimo', 2000, 'disponivel', 1
  UNION SELECT 3, 'Capitães da Areia (exemplo)', 'Jorge Amado (exemplo)', 'Romance', 'capitaes da areia exemplo', 'jorge amado exemplo', 'romance', 'regular', 1200, 'reservado', 1
);

UPDATE sequencias SET valor = (SELECT MAX(numero) FROM livros) WHERE nome = 'livro';

INSERT INTO caes (id, slug, nome, historia, custeado, publicado, ordem, criado_em, atualizado_em) VALUES
('ex-c1', 'mel-exemplo01', 'Mel (exemplo)', 'Resgatada em 2024 (exemplo)', 'Castração e vacinas (exemplo)', 1, 1, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z'),
('ex-c2', 'thor-exemplo02', 'Thor (exemplo)', 'Cuidados pós-cirurgia (exemplo)', 'Medicamentos (exemplo)', 1, 2, '2025-01-01T00:00:00Z', '2025-01-01T00:00:00Z');