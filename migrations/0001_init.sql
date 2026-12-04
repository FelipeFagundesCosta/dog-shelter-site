-- Site v1 — schema conforme data-model.md

CREATE TABLE site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  whatsapp_e164 TEXT CHECK (whatsapp_e164 IS NULL OR whatsapp_e164 GLOB '[0-9]*'),
  instagram_url TEXT,
  email_publico TEXT,
  endereco TEXT,
  horario TEXT,
  pix_tipo TEXT CHECK (
    pix_tipo IS NULL
    OR pix_tipo IN ('cpf', 'email', 'telefone', 'aleatoria')
  ),
  pix_chave TEXT,
  pix_nome TEXT,
  pix_cidade TEXT,
  doacao_passos TEXT,
  doacao_aceitos TEXT,
  doacao_recusados TEXT,
  doacao_entrega TEXT,
  atualizado_em TEXT NOT NULL
);

INSERT INTO site_settings (id, atualizado_em)
VALUES (1, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'));

CREATE TABLE admins (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL CHECK (length(nome) BETWEEN 2 AND 80),
  email TEXT NOT NULL UNIQUE,
  senha_hash TEXT NOT NULL,
  ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0, 1)),
  troca_obrigatoria INTEGER NOT NULL DEFAULT 0 CHECK (troca_obrigatoria IN (0, 1)),
  temporaria_expira_em TEXT,
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL
);

CREATE TABLE sessoes (
  id_hash TEXT PRIMARY KEY,
  admin_id TEXT NOT NULL REFERENCES admins (id) ON DELETE CASCADE,
  csrf_token TEXT NOT NULL,
  expira_em TEXT NOT NULL,
  ultimo_toque_em TEXT NOT NULL,
  criado_em TEXT NOT NULL
);

CREATE TABLE tentativas_login (
  email TEXT PRIMARY KEY,
  falhas INTEGER NOT NULL DEFAULT 0,
  janela_inicio TEXT NOT NULL,
  bloqueado_ate TEXT
);

CREATE TABLE tentativas_login_ip (
  ip_hash TEXT PRIMARY KEY,
  falhas INTEGER NOT NULL DEFAULT 0,
  janela_inicio TEXT NOT NULL,
  bloqueado_ate TEXT
);

CREATE TABLE sequencias (
  nome TEXT PRIMARY KEY,
  valor INTEGER NOT NULL DEFAULT 0
);

INSERT INTO sequencias (nome, valor) VALUES ('livro', 0);

CREATE TABLE livros (
  id TEXT PRIMARY KEY,
  codigo TEXT NOT NULL UNIQUE,
  numero INTEGER NOT NULL UNIQUE,
  titulo TEXT NOT NULL CHECK (length(titulo) BETWEEN 1 AND 160),
  autor TEXT NOT NULL CHECK (length(autor) BETWEEN 1 AND 160),
  genero TEXT NOT NULL CHECK (length(genero) BETWEEN 1 AND 40),
  titulo_norm TEXT NOT NULL,
  autor_norm TEXT NOT NULL,
  genero_norm TEXT NOT NULL,
  conservacao TEXT NOT NULL CHECK (
    conservacao IN ('otimo', 'bom', 'regular', 'gasto')
  ),
  preco_centavos INTEGER NOT NULL CHECK (preco_centavos BETWEEN 100 AND 999999),
  status TEXT NOT NULL CHECK (
    status IN ('disponivel', 'reservado', 'vendido')
  ),
  publicado INTEGER NOT NULL DEFAULT 0 CHECK (publicado IN (0, 1)),
  capa_chave TEXT,
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL
);

CREATE INDEX idx_livros_catalogo ON livros (publicado, status, preco_centavos);
CREATE INDEX idx_livros_genero ON livros (publicado, genero_norm);

CREATE TABLE caes (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  nome TEXT NOT NULL CHECK (length(nome) BETWEEN 1 AND 80),
  historia TEXT NOT NULL CHECK (length(historia) BETWEEN 1 AND 5000),
  custeado TEXT NOT NULL CHECK (length(custeado) BETWEEN 1 AND 2000),
  foto_chave TEXT,
  publicado INTEGER NOT NULL DEFAULT 0 CHECK (publicado IN (0, 1)),
  ordem INTEGER NOT NULL DEFAULT 0,
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL
);

CREATE TABLE transparencia_itens (
  id TEXT PRIMARY KEY,
  ano INTEGER NOT NULL CHECK (ano BETWEEN 2020 AND 2100),
  mes INTEGER NOT NULL CHECK (mes BETWEEN 1 AND 12),
  categoria TEXT NOT NULL CHECK (
    categoria IN ('alimentacao', 'castracao', 'medicamentos', 'cuidados', 'outros')
  ),
  descricao TEXT NOT NULL CHECK (length(descricao) BETWEEN 1 AND 300),
  valor_centavos INTEGER NOT NULL CHECK (valor_centavos >= 1),
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL
);

CREATE INDEX idx_transparencia_mes ON transparencia_itens (ano, mes);

CREATE TABLE auditoria (
  id TEXT PRIMARY KEY,
  admin_id TEXT,
  admin_email TEXT NOT NULL,
  acao TEXT NOT NULL CHECK (
    acao IN (
      'criar',
      'editar',
      'excluir',
      'status',
      'publicar',
      'ocultar',
      'login',
      'logout',
      'senha',
      'equipe'
    )
  ),
  entidade TEXT NOT NULL CHECK (
    entidade IN ('livro', 'cao', 'transparencia', 'settings', 'admin', 'sessao')
  ),
  entidade_id TEXT,
  resumo TEXT NOT NULL CHECK (length(resumo) <= 300),
  criado_em TEXT NOT NULL
);