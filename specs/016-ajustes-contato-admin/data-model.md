# Data model: Ajustes de contato, admin e animais

## Animal (tabela `animais`, antiga `caes`)

Migration `0004_animais.sql`: `ALTER TABLE caes RENAME TO animais;`

| Campo | Regra |
| --- | --- |
| id | TEXT PK |
| slug | TEXT UNIQUE, gerado do nome |
| nome | 1–80 caracteres |
| historia | 1–5000 |
| custeado | 1–2000 |
| foto_chave | opcional; prefixo de armazenamento pode continuar `caes/` |
| publicado | 0 ou 1 |
| disponivel_para_adocao | 0 ou 1 (veio da 0003) |
| ordem | inteiro |
| criado_em / atualizado_em | ISO |

Validação de formulário (novo e edição): trim; vazio recusa; tetos iguais aos CHECK. Foto: JPEG/PNG/WebP até 5 MB (`validarImagem`).

Auditoria: `entidade` continua `cao`. Resumo visível no histórico: «Animal {nome} criado/editado», «Animal {id} excluído».

## Configuração (`site_settings`)

Sem mudança de schema. `instagram_url` alimenta o helper. `endereco` e `horario` continuam graváveis no admin e usados em Como comprar (endereço). Deixam de aparecer em `/contato` e no rodapé completo.

Seed e2e: `instagram_url = '@caoquixote.exemplo'`. Produção/exemplo local: `scripts/seed-exemplo.sql` já tem Instagram; só troca `caes` → `animais`.

## Transparência (`transparencia_itens`)

Migration `0005`: recriar tabela com CHECK

`categoria IN ('alimentacao', 'castracao', 'medicamentos', 'cuidados', 'transporte', 'hospedagem', 'outros')`

Copiar dados, recriar `idx_transparencia_mes`.

Rótulos: `transporte` → «Transporte», `hospedagem` → «Hospedagem». `castracao` continua «Gastos médicos».

## Livro

Sem mudança de schema. Reserva usa Instagram, não WhatsApp. Código do livro citado na DM (aviso na UI).

## Instagram (valor derivado)

Entrada: `site_settings.instagram_url`. Saída: URL absoluta ou ausência. Não persistir URL derivada.
