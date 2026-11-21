# Contrato: aba, página e seção de adoção

## Menu (`src/components/Cabecalho.astro`)

Inserir o item depois de Cães ajudados:

```ts
const links = [
  { href: "/catalogo", label: "A estante" },
  { href: "/doar-livros", label: "Como doar" },
  { href: "/caes", label: "Cães ajudados" },
  { href: "/adocao", label: "Adoção" },
  { href: "/transparencia", label: "Transparência" },
  { href: "/contato", label: "Contato" },
];
```

Não alterar `ativo()`. `/adocao` casa com igualdade. `/caes/rex-e2e00001` continua casando com `/caes` pelo prefixo. Não consultar a marca no cabeçalho.

O hambúrguer, `aria-expanded`, Esc e a altura máxima de 140 px do cabeçalho fechado não mudam. O `margin-left: 44px` de `#menu-principal` em ≥1024 px não muda.

Se, e só se, `documentElement.scrollWidth > clientWidth` em alguma largura ≥1024 px por causa do item novo, acrescentar uma media query que baixe só o `gap` de `#menu-principal` (piso 16 px) nessa faixa. Não encolher o botão `.nav-cta`.

## Página `src/pages/adocao.astro`

Layout `Publico`, `cheia`, sem atributo `style`.

- `title`: `Adoção — Cão Quixote`
- `description`: `Animais disponíveis para adoção no sebo solidário Cão Quixote.`
- Um `h1`: `Disponíveis para adoção`
- Kicker no padrão das páginas internas (pata + texto curto, por exemplo `Adoção`), cor `--laranja-tinta` sobre fundo claro
- Miolo com a classe `pagina-adocao` (padding vertical no CSS global, não no HTML)

Consulta: `SQL_CAES_ADOCAO` de `src/lib/impacto.ts`, via `Astro.locals.runtime.env.DB`. Foto com `urlPublica`, como em `src/pages/caes/index.astro`.

Cada linha vira um `CaoCard` dentro de `.grade-caes`. Não criar cartão novo.

Com lista vazia, `EstadoVazio` com a mensagem exata:

`Nenhum animal está disponível para adoção agora. Quando aparecer um, ele fica aqui.`

Com ou sem lista, um parágrafo e um link:

- Com lista, o parágrafo é exatamente `Gostou de algum? Fala com o sebo.`
- Sem lista, o `EstadoVazio` já é o texto; não repetir outra frase longa
- O link é sempre `<a class="btn btn-prim" href="/contato">Falar com o sebo</a>`

Não acrescentar formulário, campo, `mailto:` novo nem `wa.me` nesta página. O Instagram permanece só no cabeçalho e no contato.

## Seção na home (`src/pages/index.astro`)

Depois da `section.secao-painel` (Cães que estamos ajudando) e antes do bloco de transparência.

Consulta: `SQL_CAES_ADOCAO_HOME`. Se o resultado tiver comprimento 0, não renderizar a seção.

Se tiver linhas:

- `section` clara (`miolo secao-pad`), não `secao-painel`
- kicker `Adoção`
- `h2` exatamente `Disponíveis para adoção`
- `<a class="btn btn-marinho" href="/adocao">Ver todos</a>`
- os mesmos `CaoCard` da faixa de cima (grade no desktop, carrossel no mobile se a faixa de cima já faz isso para três cartões; com um ou dois cartões a grade basta e o carrossel pode repetir o padrão existente)

Não mudar a query nem o título de Cães que estamos ajudando.

## Sitemap

Em `src/pages/sitemap.xml.ts`, incluir `"/adocao"` no array `estaticas`, ao lado de `"/caes"`. Não listar ficha de rascunho. `robots.txt.ts` não muda.

## Testes que esta superfície exige

`tests/e2e/adocao-pagina.spec.ts`:

- Em 1440 px, o link de nome exato `Adoção` está visível, `href` termina em `/adocao`, e o vão marca → A estante continua entre 48 e 72 px (o teste de `tests/e2e/cabecalho.spec.ts` não é afrouxado).
- Em 390 e 768 px, com o menu fechado, `header` tem altura ≤ 140 px; ao abrir, Adoção está visível; o clique navega para `/adocao` e `aria-expanded` volta a `false`.
- Em `/adocao`, `h1` conta 1 e o texto é Disponíveis para adoção. Rex e Nina estão visíveis, cada um com a etiqueta Disponível para adoção, e o link do nome aponta para `/caes/rex-e2e00001` e `/caes/nina-e2e00003`. Thor (exemplo) e Oculto (exemplo) têm contagem 0 nessa página. O link Falar com o sebo aponta para `/contato`. `aria-current="page"` está no link Adoção.
- Em `/caes/rex-e2e00001`, `aria-current="page"` está em Cães ajudados, não em Adoção.
- Na home, o `h2` Disponíveis para adoção está visível, Rex e Nina estão nessa seção, Thor pode estar em Cães que estamos ajudando, e Ver todos aponta para `/adocao`.
- `/sitemap.xml` contém `/adocao`.
- Axe em `/adocao` sem violação `serious` ou `critical`, no mesmo filtro de `tests/e2e/home-contato.spec.ts`.
- Incluir `/adocao` nos arrays de rotas de `tests/e2e/design-fidelity.spec.ts` e de `tests/e2e/home-contato.spec.ts` (axe e links visíveis da home).

Aviso vazio, só quando `process.env.CI === "1"` (o `gates.sh` exporta `CI=1` e o Playwright fica com um worker). Sem `CI`, o teste é `test.skip`, para não disputar o D1 com outro worker:

```sh
npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE caes SET disponivel_para_adocao = 0"
```

Depois: a home não contém o título Disponíveis para adoção; `/adocao` contém a frase exata do aviso e o link para `/contato`; Rex não aparece em `/adocao`. No `finally`:

```sh
npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE caes SET disponivel_para_adocao = 1 WHERE id IN ('c1', 'c2', 'c3')"
```

Não imprimir a saída se ela ecoar variável de ambiente. `stdio` pode ser `pipe`.

`tests/unit/lista-adocao.test.ts`: `SQL_CAES_ADOCAO` e `SQL_CAES_ADOCAO_HOME` contêm `publicado = 1` e `disponivel_para_adocao = 1`. A de home contém `LIMIT 3`. `SQL_CAES_HOME` não contém `disponivel_para_adocao = 1` no `WHERE` (a coluna no `SELECT` continua). `SQL_ANIMAIS` continua só `publicado = 1`. `SQL_ANIMAIS_ADOCAO` continua com as duas condições.
