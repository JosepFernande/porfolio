import { expect, test } from "@playwright/test";

/**
 * Projects page: the home shows only the featured case studies and links to
 * /proyectos, which lists every case study so the catalogue can grow.
 */

const FEATURED_COUNT = 3;
const TOTAL_COUNT = 6;

test("home shows only the featured case studies", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#case-studies article")).toHaveCount(FEATURED_COUNT);
});

test.describe("with a Spanish browser", () => {
  // Spanish is the default locale, served on the unprefixed URLs.
  test.use({ locale: "es-ES" });

  test("home links to the full projects page", async ({ page }) => {
    await page.goto("/");
    const link = page.locator('#case-studies a[href="/proyectos"]');
    await expect(link).toHaveCount(1);
    await link.click();
    await expect(page).toHaveURL(/\/proyectos$/);
  });
});

test("English home links to the English projects page", async ({ page }) => {
  await page.goto("/en");
  const link = page.locator('#case-studies a[href="/en/projects"]');
  await expect(link).toHaveCount(1);
  await link.click();
  await expect(page).toHaveURL(/\/en\/projects$/);
});

test("projects page lists every case study under its own heading", async ({ page }) => {
  await page.goto("/proyectos");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.locator("main article")).toHaveCount(TOTAL_COUNT);
});

test("projects page is in the sitemap", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(await res.text()).toContain("/proyectos");
});
