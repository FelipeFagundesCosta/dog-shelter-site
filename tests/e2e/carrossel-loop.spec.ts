import { execSync } from "node:child_process";
import { test, expect } from "@playwright/test";
import { INTERVALO_FAIXA_MS } from "../../src/lib/carrossel";
import { contarInteiros, primeiroTituloEstante } from "./carrossel-helpers";

const root = new URL("../..", import.meta.url).pathname.replace(/\/$/, "");
const estanteTrilho = ".carrossel-estante .carrossel-trilho";
const h3Rex = { role: "heading" as const, name: "Rex (exemplo)", level: 3 };
const h3Nina = { role: "heading" as const, name: "Nina (exemplo)", level: 3 };

test.beforeAll(() => {
  test.skip(process.env.CI !== "1", "só com CI=1");
  execSync(
    `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "DELETE FROM animais WHERE nome LIKE '%Sem Marca%'"`,
    { cwd: root, stdio: "pipe" },
  );
});

async function irUltimaEstante(page: import("@playwright/test").Page) {
  const regiao = page.locator(".carrossel-estante");
  const proximo = regiao.getByRole("button", { name: "Próximo" });
  for (let i = 0; i < 3; i++) {
    await proximo.click();
    await expect
      .poll(() => regiao.locator(".carrossel-trilho").getAttribute("data-fase"))
      .toBe("assentado");
  }
}

async function amostrarVolta(
  page: import("@playwright/test").Page,
  seletor: string,
  clicar: () => Promise<void>,
  sinal: "diminui" | "aumenta",
): Promise<void> {
  const passo = await page.locator(seletor).evaluate((el) => {
    const palco = el.parentElement as HTMLElement | null;
    const w = palco?.clientWidth ?? el.clientWidth;
    const gap = el.closest(".carrossel-pagina") !== null ? 0 : 16;
    const vagas =
      el.closest(".carrossel-estante") !== null
        ? window.innerWidth >= 1024
          ? 3
          : window.innerWidth >= 768
            ? 2
            : 1
        : el.closest(".carrossel-caes") !== null
          ? window.innerWidth >= 1200
            ? 3
            : window.innerWidth >= 768
              ? 2
              : 1
          : 1;
    const card = (w - gap * (vagas - 1)) / vagas;
    return card + gap;
  });

  await clicar();
  const vals = await page.evaluate(async (sel) => {
    const trilho = document.querySelector(sel) as HTMLElement;
    const collected: number[] = [];
    for (let i = 0; i < 40; i++) {
      if (trilho.dataset.fase === "animando") {
        const t = getComputedStyle(trilho).transform;
        collected.push(t === "none" ? 0 : new DOMMatrix(t).m41);
      }
      if (trilho.dataset.fase === "assentado" && collected.length > 0) {
        break;
      }
      await new Promise((r) => requestAnimationFrame(r));
    }
    return collected;
  }, seletor);

  expect(vals.length).toBeGreaterThan(0);
  const deltas = vals.slice(1).map((v, i) => v - vals[i]);
  for (const d of deltas) {
    if (sinal === "diminui") {
      expect(d).toBeLessThanOrEqual(0);
    } else {
      expect(d).toBeGreaterThanOrEqual(0);
    }
    expect(Math.abs(d)).toBeLessThanOrEqual(passo + 4);
  }
  const soma = vals[vals.length - 1] - vals[0];
  expect(Math.abs(Math.abs(soma) - passo)).toBeLessThanOrEqual(4);
}

test("setas presentes nas três regiões e nunca disabled", async ({ page }) => {
  await page.goto("/");
  for (const sel of [
    ".carrossel-estante",
    ".carrossel-destaque",
    ".carrossel-caes",
  ]) {
    const regiao = page.locator(sel);
    const ant = regiao.getByRole("button", { name: "Anterior" });
    const prox = regiao.getByRole("button", { name: "Próximo" });
    await expect(ant).toHaveCount(1);
    await expect(prox).toHaveCount(1);
    await expect(ant).not.toBeDisabled();
    await expect(prox).not.toBeDisabled();
    const box = await ant.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
});

test("cartaz com um adotável não tem setas", async ({ page }) => {
  test.skip(process.env.CI !== "1", "só com CI=1");
  try {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE animais SET disponivel_para_adocao = 0 WHERE id != 'c1'"`,
      { cwd: root, stdio: "pipe" },
    );
    await page.goto("/");
    await expect(
      page.locator(".carrossel-destaque [data-carrossel-proximo]"),
    ).toHaveCount(0);
  } finally {
    execSync(
      `npx wrangler d1 execute DB --local --persist-to .wrangler/e2e-state --command "UPDATE animais SET disponivel_para_adocao = 1 WHERE id IN ('c1', 'c3')"`,
      { cwd: root, stdio: "pipe" },
    );
  }
});

test("volta estante diminui m41 um passo", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await irUltimaEstante(page);
  await amostrarVolta(
    page,
    estanteTrilho,
    () =>
      page
        .locator(".carrossel-estante")
        .getByRole("button", { name: "Próximo" })
        .click(),
    "diminui",
  );
  await expect
    .poll(() => primeiroTituloEstante(page))
    .toBe("Vidas Secas (exemplo)");
});

test("anterior estante a partir do início aumenta m41", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await amostrarVolta(
    page,
    estanteTrilho,
    () =>
      page
        .locator(".carrossel-estante")
        .getByRole("button", { name: "Anterior" })
        .click(),
    "aumenta",
  );
});

test("cartaz volta com Próximo", async ({ page }) => {
  await page.goto("/");
  const destaque = page.locator(".carrossel-destaque");
  await destaque.getByRole("button", { name: "Próximo" }).click();
  await expect
    .poll(() => destaque.locator(".carrossel-trilho").getAttribute("data-fase"))
    .toBe("assentado");
  await expect(destaque.getByRole(h3Nina.role, h3Nina)).toBeVisible();
  await destaque.getByRole("button", { name: "Próximo" }).click();
  await expect
    .poll(() => destaque.locator(".carrossel-trilho").getAttribute("data-fase"))
    .toBe("assentado");
  await expect(destaque.getByRole(h3Rex.role, h3Rex)).toBeVisible();
});

test("passo de um livro por viewport na estante", async ({ page }) => {
  const casos = [
    { w: 1440, vagas: 3 },
    { w: 1024, vagas: 3 },
    { w: 768, vagas: 2 },
    { w: 390, vagas: 1 },
  ] as const;
  for (const c of casos) {
    await page.setViewportSize({ width: c.w, height: 900 });
    await page.goto("/");
    const regiao = page.locator(".carrossel-estante");
    await page.waitForFunction(() => {
      const s = document.querySelector(".carrossel-estante");
      return s?.getAttribute("data-carrossel-pronto") === "1";
    });
    await expect.poll(() => primeiroTituloEstante(page)).not.toBeNull();
    const antes = await primeiroTituloEstante(page);
    await regiao.getByRole("button", { name: "Próximo" }).click();
    await expect
      .poll(() => regiao.locator(".carrossel-trilho").getAttribute("data-fase"))
      .toBe("assentado");
    await expect.poll(() => primeiroTituloEstante(page)).not.toBe(antes);
    const n = await contarInteiros(
      page,
      ".carrossel-estante",
      ".livro-card",
      c.vagas,
    );
    expect(n).toBe(c.vagas);
  }
});

test("arrastar estante ≥ 40 px anda um livro", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const trilho = page.locator(estanteTrilho);
  const antes = await primeiroTituloEstante(page);
  const box = await trilho.boundingBox();
  expect(box).not.toBeNull();
  const cx = box!.x + box!.width / 2;
  const cy = box!.y + box!.height / 2;
  await trilho.dispatchEvent("pointerdown", {
    clientX: cx,
    clientY: cy,
    buttons: 1,
    pointerId: 1,
    pointerType: "mouse",
    isPrimary: true,
  });
  await trilho.dispatchEvent("pointermove", {
    clientX: cx - 50,
    clientY: cy,
    buttons: 1,
    pointerId: 1,
    pointerType: "mouse",
    isPrimary: true,
  });
  await trilho.dispatchEvent("pointerup", {
    clientX: cx - 50,
    clientY: cy,
    pointerId: 1,
    pointerType: "mouse",
    isPrimary: true,
  });
  await expect.poll(() => trilho.getAttribute("data-fase")).toBe("assentado");
  await expect.poll(() => primeiroTituloEstante(page)).not.toBe(antes);
});

test("arraste curto não bloqueia link do livro", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const trilho = page.locator(estanteTrilho);
  const box = await trilho.boundingBox();
  await page.mouse.move(box!.x + 40, box!.y + box!.height / 2);
  await page.mouse.down();
  await page.mouse.move(box!.x + 32, box!.y + box!.height / 2);
  await page.mouse.up();
  const tituloAntes = await primeiroTituloEstante(page);
  const reserva = page
    .locator(".carrossel-estante .btn-reserva-redondo")
    .first();
  await reserva.click({ timeout: 3000 }).catch(() => undefined);
  await expect.poll(() => primeiroTituloEstante(page)).toBe(tituloAntes);
});

test("reduced motion troca sem animar", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const regiao = page.locator(".carrossel-estante");
  const antes = await primeiroTituloEstante(page);
  await regiao.getByRole("button", { name: "Próximo" }).click();
  await expect
    .poll(() => regiao.locator(".carrossel-trilho").getAttribute("class"))
    .not.toContain("carrossel-animando");
  await expect.poll(() => primeiroTituloEstante(page)).not.toBe(antes);
  const depoisClique = await primeiroTituloEstante(page);
  await page.waitForTimeout(5500);
  expect(await primeiroTituloEstante(page)).toBe(depoisClique);
});

test("clones inert e sem id", async ({ page }) => {
  await page.goto("/");
  const clones = page.locator('[data-clone="1"]');
  const n = await clones.count();
  expect(n).toBeGreaterThan(0);
  const ok = await page.evaluate(() => {
    const lista = [...document.querySelectorAll('[data-clone="1"]')];
    return lista.every(
      (el) =>
        el.getAttribute("aria-hidden") === "true" &&
        (el as HTMLElement).inert &&
        !el.id &&
        !el.querySelector("[id]"),
    );
  });
  expect(ok).toBe(true);
});

test("hover na estante segura timer", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  const antes = await primeiroTituloEstante(page);
  await page.locator(".carrossel-estante").hover();
  await page.clock.fastForward(INTERVALO_FAIXA_MS);
  expect(await primeiroTituloEstante(page)).toBe(antes);
});
