DROP TABLE IF EXISTS sessoes;
DROP TABLE IF EXISTS tentativas_login;
DROP TABLE IF EXISTS tentativas_login_ip;

CREATE TABLE admins_novo (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL CHECK (length(nome) BETWEEN 2 AND 80),
  email TEXT NOT NULL UNIQUE,
  ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0, 1)),
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL
);

INSERT INTO admins_novo (id, nome, email, ativo, criado_em, atualizado_em)
SELECT id, nome, lower(email), ativo, criado_em, atualizado_em FROM admins;

DROP TABLE admins;

ALTER TABLE admins_novo RENAME TO admins;