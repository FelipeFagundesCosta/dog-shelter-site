INSERT OR IGNORE INTO admins (id, nome, email, ativo, criado_em, atualizado_em)
VALUES (
  '00000000-0000-4000-8000-0000000000e2',
  'E2E Admin',
  'e2e-admin@test.local',
  1,
  strftime('%Y-%m-%dT%H:%M:%SZ', 'now'),
  strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
);