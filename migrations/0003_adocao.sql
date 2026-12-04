ALTER TABLE caes ADD COLUMN disponivel_para_adocao INTEGER NOT NULL DEFAULT 0
  CHECK (disponivel_para_adocao IN (0, 1));