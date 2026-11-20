# Contrato HTTP

HTML em português, `lang="pt-BR"`. Mutação só por formulário `POST` com campo oculto `csrf`. Não há API JSON na v1. Respostas de erro de formulário reexibem a página com `400` e o foco no resumo dos erros. Não usar `set:html` com dado gravado.

Base local: `http://127.0.0.1:4321`.

## Páginas públicas (GET)

Todas exigem um `h1`. Título `<title>` próprio, meta description e Open Graph (`og:title`, `og:description`, `og:locale=pt_BR`, `og:image` apontando para o asset de marca). `Cache-Control: public, max-age=30` só quando `AMBIENTE=producao`. Local e preview não cacheiam, para o próximo GET já ver a gravação. O e2e usa o build com `AMBIENTE=local`.

| Caminho | Conteúdo mínimo |
| --- | --- |
| `/` | Nome, frase da causa, ilustração do cão lendo, caixa com megafone, links para catálogo, doar livros, doar dinheiro, cães, transparência e contato |
| `/contato` | WhatsApp, Instagram, e-mail, endereço e horário. Campo NULL vira o texto "Ainda não informado" |
| `/doar-livros` | Passos, aceitos, recusados, entrega. Se os quatro forem NULL, um único aviso de que as orientações ainda serão publicadas |
| `/doar` | Chave PIX selecionável, QR em `<img src="/doar/qr">` (SVG same-origin, sem `data:`), sem valor. Se PIX incompleto, aviso de indisponível e nenhum QR |
| `/catalogo` | Lista. Ver query abaixo |
| `/catalogo/{codigo}` | Ficha. 404 se código inexistente ou livro não publicado |
| `/caes` | Lista publicada, ordem crescente |
| `/caes/{slug}` | História e o que foi custeado. 404 se oculto ou inexistente |
| `/transparencia` | Meses com itens, do mais novo ao mais antigo, total = soma. Frase de que os valores são lançados pela equipe |
| `/privacidade` | Aviso curto: só nome e e-mail da equipe; visitante não é cadastrada; contato pelos canais publicados |
| `/robots.txt` | `Allow: /` e `Disallow: /admin` |
| `/sitemap.xml` | URLs públicas, inclusive fichas publicadas. Sem `/admin` |

Query de `/catalogo` (todas opcionais):

| Parâmetro | Valores | Padrão |
| --- | --- | --- |
| q | texto, cortado em 40 caracteres | vazio (não filtra texto) |
| genero | valor de `genero_norm` ou `todos` | `todos` |
| conservacao | `otimo`, `bom`, `regular`, `gasto` ou `todas` | `todas` |
| preco_min | reais com vírgula ou ponto, vazio ignora | vazio |
| preco_max | idem | vazio |
| disponibilidade | `disponivel`, `reservado`, `vendido`, `todos` | `disponivel` |
| pagina | inteiro ≥ 1 | 1 |

Os filtros combinam com E. Página com 24 itens. Fora da faixa volta página 1. Sem resultado: texto "Nenhum livro encontrado" e link para `/catalogo` limpo. O controle de gênero é uma lista dos `genero` distintos de livros publicados, mais a opção `todos`. Os links de página anterior e próxima repetem os demais parâmetros da query atual.

`q`, `genero`, `conservacao` comparam com as colunas `*_norm`. Preço inclusive, convertido para centavos (reais × 100, arredondamento half-up). Busca vazia ou só espaços não filtra texto.

Link Reservar, só se `status=disponivel`, `publicado=1` e `whatsapp_e164` não NULL:

```text
https://wa.me/{digitos}?text={encodeURIComponent(mensagem)}
```

Mensagem exata:

```text
Olá! Quero reservar o livro "{titulo}", de {autor}, código {codigo}. Ele ainda está disponível?
```

O link abre em nova aba com `rel="noopener noreferrer"` e texto acessível de que sai do site. Não existe Reservar nos outros status, nem quando o WhatsApp é NULL (aí a ficha diz que a reserva ainda não está disponível).

## Painel

Respostas do painel levam `Cache-Control: no-store`. Sem sessão válida, qualquer GET ou POST em `/admin` exceto `/admin/login` responde `303` para `/admin/login`. Sessão com `troca_obrigatoria=1` só pode abrir `/admin/senha` e `POST /admin/logout`; o resto redireciona para `/admin/senha`.

| Método e caminho | Efeito |
| --- | --- |
| GET `/admin/login` | Formulário e-mail e senha. Sem link de cadastro |
| POST `/admin/login` | Campos `email`, `senha`. Sucesso: `303` `/admin` e cookie. Falha: `401` e a frase exata "E-mail ou senha inválidos." Também durante bloqueio. Não cria sessão |
| POST `/admin/logout` | Apaga sessão, limpa cookie, `303` `/admin/login` |
| GET `/admin` | Atalhos para livros, cães, transparência, configurações, equipe e histórico |
| GET `/admin/senha` | Formulário da senha nova |
| POST `/admin/senha` | `senha_atual` (ou a temporária), `senha_nova`, `senha_nova2`. Recusa fora da política. Sucesso zera `troca_obrigatoria` |
| GET `/admin/livros` | Tabela com rascunhos e publicados |
| GET/POST `/admin/livros/novo` | Cria. POST multipart: titulo, autor, genero, conservacao, preco, status, publicado, capa |
| GET/POST `/admin/livros/{id}` | Edita, inclusive status |
| GET `/admin/livros/{id}/excluir` | Pede confirmação |
| POST `/admin/livros/{id}/excluir` | Campo `confirmar=sim`. Sem isso, não apaga |
| GET/POST `/admin/caes`, `/admin/caes/novo`, `/admin/caes/{id}`, GET+POST `.../excluir` | Igual aos livros, campos nome, historia, custeado, ordem, publicado, foto |
| GET `/admin/transparencia` | Itens agrupados por mês e formulário de novo item |
| POST `/admin/transparencia` | ano, mes, categoria, descricao, valor |
| POST `/admin/transparencia/{id}/excluir` | confirmação |
| GET/POST `/admin/configuracoes` | settings |
| GET `/admin/equipe` | lista e formulário de nova pessoa |
| POST `/admin/equipe` | nome, email, senha inicial. Senha já nasce com troca obrigatória |
| POST `/admin/equipe/{id}/desativar` | ativo=0. Recusa se for o último ativo |
| POST `/admin/equipe/{id}/reativar` | ativo=1 |
| POST `/admin/equipe/{id}/senha-temporaria` | gera senha temporária mostrada uma vez na próxima página, expira em 72 horas, `troca_obrigatoria=1` |
| GET `/admin/historico` | auditoria dos últimos 24 meses, mais novo primeiro |

POST sem `csrf` válido: `403`, nada muda. CSRF errado não derruba a sessão.

Validação que falha devolve `400` e não grava:

- preço fora de R$ 1,00–R$ 9.999,99
- arquivo que não seja JPEG (`FF D8 FF`), PNG (`89 50 4E 47`) ou WebP (RIFF/WEBP), ou maior que 5.242.880 bytes
- PIX com tipo e chave incoerentes (CPF com dígitos verificadores, e-mail com `@`, telefone com 10–13 dígitos, aleatória no formato UUID)
- nome PIX > 25 ou cidade > 15 depois de remover acento
- senha com menos de 12, sem letra ou sem número
- e-mail de equipe repetido

Mensagem de último admin, exata: "Não é possível desativar o último acesso ativo."

## Cabeçalhos

Em toda resposta HTML do Worker:

```text
Content-Security-Policy: default-src 'self'; img-src 'self' {origem do R2_PUBLIC_BASE_URL}; style-src 'self'; font-src 'self'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Produção também envia `Strict-Transport-Security: max-age=15552000`. Sem `unsafe-inline` e sem `data:` em `img-src`, `font-src` ou `script-src`. O único script é o módulo da página de doação servido como arquivo em `/_astro/` (`<script type="module" src="...">`, nunca o código dentro do HTML), para copiar a chave; a chave continua selecionável sem ele. Fontes `.woff2` também são arquivos em `/_astro/`.

## Cookie

```text
Set-Cookie: __Host-cq_session={id}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=43200
```

A mesma string com `AMBIENTE=local`. Sem `Domain`. Sem o nome `cq_session` e sem omitir `Secure`. Logout: `Max-Age=0` no mesmo nome, também com `Secure`.
