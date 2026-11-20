import { test, expect } from "@playwright/test";

const VETOR =
  "00020126390014br.gov.bcb.pix0117teste@example.com5204000053039865802BR5911CAO QUIXOTE6009SAO PAULO63040813";

test("pix vetor e svg", async ({ page }) => {
  await page.goto("/doar");
  await expect(page.locator("#payload-pix")).toHaveText(VETOR);
  await expect(
    page.getByRole("img", { name: "QR Code PIX da doação" }),
  ).toBeVisible();
  expect(VETOR).not.toMatch(/54\d{2}/);
});
