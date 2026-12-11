import { expect, test } from "@playwright/test";

/**
 * Problem 2: section order follows the positioning in PRODUCT.md.
 * Proof first (case studies, experience, applied AI), supporting material later.
 */

const EXPECTED_ORDER = [
  "case-studies",
  "experiencia",
  "ia",
  "habilidades",
  "workflow",
  "certificaciones",
  "contacto",
];

test("Problem 2: sections appear in positioning order", async ({ page }) => {
  await page.goto("/");
  const ids = await page.$$eval("#inicio [id]", (els) => els.map((el) => el.id));
  const order = ids.filter((id) => EXPECTED_ORDER.includes(id));
  expect(order).toEqual(EXPECTED_ORDER);
});

test("Problem 2: navigation still reaches every section", async ({ page }) => {
  await page.goto("/");
  for (const id of EXPECTED_ORDER) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});
