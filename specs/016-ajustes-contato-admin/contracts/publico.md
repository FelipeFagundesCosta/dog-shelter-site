# Contrato público — CQ-020

## Instagram

Helper único: `urlInstagram` em `src/lib/instagram.ts`.

| Entrada | Saída |
| --- | --- |
| `null`, `""`, `"   "` | `null` |
| `@caoquixote.exemplo` | `https://instagram.com/caoquixote.exemplo` |
| `caoquixote.exemplo` | `https://instagram.com/caoquixote.exemplo` |
| `https://instagram.com/caoquixote.exemplo` | a mesma URL (https) |

CTAs (só se a saída não for `null`):

| Superfície | Texto / nome acessível | href |
| --- | --- | --- |
| Ficha `/catalogo/CQ-0001` | «Reservar pelo Instagram (sai do site)» | Instagram |
| Aviso na ficha | «Cite o código do livro na mensagem (DM).» | — |
| Cartão (card) | visível «Reservar»; `aria-label` contém «Instagram» e «sai do site» | Instagram |
| Cartão linha (mobile) | `aria-label` contém «Instagram» | Instagram |
| Megafone home e `/doar-livros` | «Chamar no Instagram (sai do site)» | Instagram |
| Como comprar, passo 2 | «Chame no Instagram para reservar e cite o código do livro» | — |

`wa.me` só em `/contato` e no rodapé.

Livro `CQ-0002` (reservado): zero link Reservar.

## Contato e rodapé

- `/contato`: cartões WhatsApp, Instagram, E-mail. Sem rótulo Endereço nem Horário.
- Rodapé completo (home): bloco Contato sem Endereço nem Horário.
- Com seed e2e novo: exatamente 1 «Ainda não informado» em `/contato` (e-mail).
- Como comprar na ficha: passo 3 ainda fala em ponto de coleta.

## Animais

| Rota | Esperado |
| --- | --- |
| `GET /animais` | 200; title «Animais — Cão Quixote»; h1 «Animais ajudados» |
| `GET /animais/rex-e2e00001` | 200; kicker «Animal ajudado»; «Voltar à lista» → `/animais`; canonical/og:url com `/animais/rex-e2e00001` |
| `GET /caes` | 404, URL final ainda `/caes` |
| `GET /caes/rex-e2e00001` | 404 |
| Menu | link «Animais ajudados» → `/animais` |
| Home h2 | «Animais que estamos ajudando» |
| Home subtítulo | «Todos os animais ajudados» |
| Placeholder sem foto | «foto do animal» |
| Meta home | contém «ajudamos animais de rua» |
| Alt ilustração | «Ilustração de um cão lendo um livro» |
| `/sitemap.xml` | contém `/animais` e `/animais/rex-e2e00001`; não contém `/caes` |

## Ficha do livro — autor

Seletor `.autor-ficha`. `font-size` computado > 20 px e < `font-size` do `h1` da ficha, em 1440, 768 e 390.

## Transparência

Com lançamentos de exemplo de Transporte e Hospedagem no mês, `/transparencia` mostra os rótulos «Transporte» e «Hospedagem» nas barras.
