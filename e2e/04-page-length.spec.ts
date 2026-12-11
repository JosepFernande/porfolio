import { expect, test } from "@playwright/test";

/**
 * Problem 4: the page is too long to scan (~13,000px desktop, 20,000px+ mobile).
 * Budgets: 9,000px on desktop, 14,000px on mobile.
 */

const BUDGET = { desktop: 9_000, mobile: 14_000 } as const;

test("Problem 4: page height stays within the scan budget", async ({ page }, testInfo) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const budget = BUDGET[testInfo.project.name as keyof typeof BUDGET];
  expect(height, `page is ${height}px tall`).toBeLessThanOrEqual(budget);
});
