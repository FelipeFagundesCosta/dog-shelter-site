# Contrato: home depois do refino

`src/pages/index.astro` não muda a regra de quem entra no cartaz.

```ts
const destaques = listaCaes.filter((c) => c.disponivel_para_adocao === 1);
```

- `destaques.length === 0`: não renderizar `Carrossel` com `class="carrossel-destaque"`. Sem fita, sem "Quero conhecer".
- `destaques.length === 1`: um cartaz, sem pontos e sem timer.
- `destaques.length >= 2`: um cartaz por cão, nessa ordem, `data-intervalo="6000"`.
- A fileira `.carrossel-caes` continua com todos os publicados, disponíveis primeiro (`ordenarCaesHome`). `modo="faixa"`, `data-intervalo="5000"`.
- A estante `.carrossel-estante` continua `modo="faixa"`, `LIMIT 8`, `data-intervalo="5000"`.
- O megafone continua o mesmo HTML. Só o CSS do `.marca-texto.grito` muda, e só abaixo de 768 px.

Não passar intervalo na chamada se o default do componente já grava 6000 e 5000 a partir do `modo`. Se a prop existir, o default basta. Não criar prop obrigatória nova que obrigue a editar a home.

`/adocao`, `/catalogo`, admin e o hero não entram neste contrato.
