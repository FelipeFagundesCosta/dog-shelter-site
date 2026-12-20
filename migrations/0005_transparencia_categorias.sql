CREATE TABLE transparencia_itens_nova (
  id TEXT PRIMARY KEY,
  ano INTEGER NOT NULL CHECK (ano BETWEEN 2020 AND 2100),
  mes INTEGER NOT NULL CHECK (mes BETWEEN 1 AND 12),
  categoria TEXT NOT NULL CHECK (
    categoria IN (
      'alimentacao',
      'castracao',
      'medicamentos',
      'cuidados',
      'transporte',
      'hospedagem',
      'outros'
    )
  ),
  descricao TEXT NOT NULL CHECK (length(descricao) BETWEEN 1 AND 300),
  valor_centavos INTEGER NOT NULL CHECK (valor_centavos >= 1),
  criado_em TEXT NOT NULL,
  atualizado_em TEXT NOT NULL
);

INSERT INTO transparencia_itens_nova
SELECT * FROM transparencia_itens;

DROP TABLE transparencia_itens;

ALTER TABLE transparencia_itens_nova RENAME TO transparencia_itens;

CREATE INDEX idx_transparencia_mes ON transparencia_itens (ano, mes);