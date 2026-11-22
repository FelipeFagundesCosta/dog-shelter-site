# Implementation Plan: Refino do carrossel e alinhamento do destaque

**Branch**: `009-carrossel-refino` | **Date**: 2026-11-22 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/009-carrossel-refino/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

A home deixa de mostrar barra de rolagem, setas e o botão Pausar movimentação nos três carrosséis. O cartaz de adoção passa a ter a mesma esquerda, direita e largura da fileira de cartões de cão inteiros (± 1 px). Cães ajudados e Na estante agora paginam por página cheia (1, 2 ou 3 cartões, conforme a largura), sem fatia e sem fade. O cartaz continua deslizando, agora a cada 6 s; as fileiras, a cada 5 s. A pausa é o ponteiro, o foco e o toque, mais `prefers-reduced-motion`. O grito do megafone abaixo de 768 px sobe de 22 px para 24 px. Quem entra no cartaz não muda: com zero adotáveis, o cartaz continua ausente.

Stack inalterada. Nenhuma dependência nova. Sem migração. Sem seed novo.

## Technical Context

**Language/Version**: TypeScript 5.9 estrito, Node v24.22.1 (o projeto declara `engines.node` `>=20.19.0`)

**Primary Dependencies**: Astro ^5.18.2, @astrojs/cloudflare ^12.6.13, Wrangler ^4.165.0, Vitest ^4.1.12, Playwright ^1.65.1 (`page.clock` já usado em `tests/e2e/carrossel-home.spec.ts`), @axe-core/playwright ^4.14.0. Não adicionar pacote. Proibido Swiper, Embla, Keen Slider e similares. `package.json` e o lockfile não mudam.

**Storage**: Cloudflare D1. Sem migração. `SQL_ESTANTE_HOME` continua `LIMIT 8`. Seeds de exemplo e de e2e já têm Mel/Thor (exemplo) ou Rex/Nina (e2e) adotáveis, pelo menos um publicado sem a marca, e livros bastantes para duas páginas em 1440 px (3 por página). Não editar `scripts/seed-exemplo.sql` nem `scripts/seed-e2e.sql`.

**Testing**: Vitest (`npm run test`) para `porPagina`, `paginas`, `indicePagina` e as constantes de intervalo. Playwright (`npm run test:e2e`, que também roda Lighthouse) com `page.clock.install()` antes do `goto`. Axe sem `serious`/`critical` na home e em `/adocao`. Reescrever, sem apagar o arquivo, os testes que esperam Anterior, Próximo, Pausar ou Continuar. O teste do grito em 390 px hoje espera `22px` e passa a esperar `24px`.

**Target Platform**: Site Astro na Cloudflare. Desenvolvimento local com `npm run dev:local`. A suíte e2e sobe o próprio servidor quando `CI=1` e usa `.wrangler/e2e-state`.

**Project Type**: Site web existente. O refino mora no componente de carrossel, no CSS global e no script da home.

**Performance Goals**: O mesmo módulo da home, sem JS de terceiros. Sem página nova. Fontes continuam com `font-display: swap`. Lighthouse das páginas já medidas permanece ≥ 90. Agrupar cartões em folhas no cliente não duplica nós: move os que já estão no HTML.

**Constraints**: CSP em `src/middleware.ts`: `style-src 'self'` sem `'unsafe-inline'`. Sem `style=`, sem `element.style`, sem `<style is:inline>`, sem SVG em `data:`, sem `innerHTML`. Largura de coluna da folha sai de classe + `data-cols`, não de estilo inline. Não mexer em `.github/workflows`, `deploy.yml`, `ci.yml`, nos blocos de ambiente, bindings ou IDs de `wrangler.jsonc`, em `core.hooksPath` ou em segredos. Não imprimir `.dev.vars` nem o e-mail do bypass. Não reabrir autenticação, Gastos médicos, a UX do admin, a aba `/adocao` nem quem entra no cartaz.

**Scale/Scope**: Três regiões na home. `src/pages/index.astro` não muda a consulta nem o filtro `disponivel_para_adocao === 1`. O catálogo não vira carrossel.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como esta feature cumpre |
| --- | --- |
| I. Spec-driven | Spec, plano, research, data-model, contratos e tasks nesta pasta antes de código de produção. As cinco decisões estão na spec. |
| II. TypeScript estrito | Funções novas em `src/lib/carrossel.ts` e o script do DOM sem `any`. Sem `@ts-ignore`. |
| III. Testes | Unitários dos limiares e da conta de páginas. E2e reescrito para alinhamento, barra, botões, pausa, pontos, relógio de 6 s e 5 s, menos movimento e grito a 24 px. Testes antigos são reescritos, não apagados. |
| IV. Portões | Scripts `lint`, `typecheck`, `test`, `build` e `test:e2e` já existem e continuam não interativos. Lockfile intocado. Sem `.gates` novo. |
| V. WCAG 2.2 AA | Um `h1` já existente. Região com `aria-roledescription="carousel"`. Pontos com nome em português e alvo de 44 px. Foco visível no anel `--pessego` do painel. Tab não fica preso. `prefers-reduced-motion` desliga o avanço sozinho. Desvio aceito, registrado na spec e na emenda visual: não há botão Pausar (WCAG 2.2.2). No lugar, a região para no ponteiro, no `focus-within` e durante o toque. Tester não reprova a ausência do botão. |
| VI. Performance e SEO | Sem página nova, sem mudança de `<title>` ou sitemap. `/adocao` continua no sitemap. |
| VII. Segurança | Sem segredo. Sem `innerHTML`. Sem estilo inline. Sem `data:` novo. Seeds continuam de exemplo. |

Revisão pós-desenho: os mesmos sete itens seguem sem violação injustificada. O desvio do botão de pausa está explícito na spec (FR-007) e no contrato visual. Não há linha na tabela de complexidade.

## Project Structure

### Documentation (this feature)

```text
specs/009-carrossel-refino/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── home.md
│   ├── carrossel.md
│   └── visual.md
├── tasks.md
└── harness/
```

### Source Code (repository root)

```text
src/lib/carrossel.ts              # porPagina, paginas, indicePagina, intervalos
src/scripts/carrossel.ts          # folhas, pontos, setInterval, pausa, teclado
src/components/Carrossel.astro    # sem barra de botões; data-intervalo; pontos da faixa nascem no script
src/pages/index.astro             # não muda filtro, SQL nem markup do megafone
src/styles/global.css             # folha 100%, sem 30/46/85, scrollbar none, grito 24 px
design/design-spec.md             # emenda do refino
design/frontend.json              # bloco refinoCarrossel (o auditor ignora chave desconhecida)
tests/unit/carrossel.test.ts      # limiares e intervalos
tests/e2e/carrossel-home.spec.ts  # reescreve setas, pausa, relógio, fallback
tests/e2e/design-fidelity.spec.ts # grito em 390 px passa de 22 px para 24 px
```

**Structure Decision**: O app já existe. Não há pacote novo nem pasta nova em `src/`. O comportamento puro fica em `src/lib/carrossel.ts` para o Vitest não precisar de DOM. O script só lê essas funções e mexe no DOM com `createElement`, `append`, `setAttribute` e `classList`.
