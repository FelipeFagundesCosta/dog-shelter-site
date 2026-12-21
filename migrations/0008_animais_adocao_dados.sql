-- 019: dados de adoção dos animais (somente schema, sem dados).
-- Cuidados de saúde: 0 = não / não informado, 1 = sim.
ALTER TABLE animais ADD COLUMN vermifugado INTEGER NOT NULL DEFAULT 0
  CHECK (vermifugado IN (0, 1));
ALTER TABLE animais ADD COLUMN antipulgas INTEGER NOT NULL DEFAULT 0
  CHECK (antipulgas IN (0, 1));
ALTER TABLE animais ADD COLUMN castrado INTEGER NOT NULL DEFAULT 0
  CHECK (castrado IN (0, 1));
ALTER TABLE animais ADD COLUMN vacinado INTEGER NOT NULL DEFAULT 0
  CHECK (vacinado IN (0, 1));
-- Porte: mini, p, m, g ou nao_se_aplica (gatos, por exemplo).
ALTER TABLE animais ADD COLUMN porte TEXT NOT NULL DEFAULT 'nao_se_aplica'
  CHECK (porte IN ('mini', 'p', 'm', 'g', 'nao_se_aplica'));
-- Idade digitada à mão pela equipe (ex.: "2 anos", "8 meses").
ALTER TABLE animais ADD COLUMN idade TEXT
  CHECK (idade IS NULL OR length(idade) BETWEEN 1 AND 40);
