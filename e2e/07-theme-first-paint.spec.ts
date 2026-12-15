import { expect, test } from "@playwright/test";

/**
 * Problem 7: dark mode must be applied before the first paint.
 * A saved dark preference used to paint the page light first and switch to
 * dark once the JS runtime loaded, so full page loads flashed white.
 */

const PAGES = [
  "/",
  "/proyectos",
  "/politica-de-privacidad",
  "/terminos-de-servicio",
];

for (const path of PAGES) {
  test(`${path} is dark when <body> is first parsed`, async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("theme", "dark");
      // Record the theme at the moment the parser creates <body>: anything set
      // later than this can already have been painted.
      new MutationObserver((_, observer) => {
        if (!document.body) return;
        (window as unknown as { __darkAtBody: boolean }).__darkAtBody =
          document.documentElement.classList.contains("dark");
        observer.disconnect();
      }).observe(document, { childList: true, subtree: true });
    });

    await page.goto(path);
    const darkAtBody = await page.evaluate(
      () => (window as unknown as { __darkAtBody?: boolean }).__darkAtBody,
    );
    expect(darkAtBody).toBe(true);
  });
}

test.describe("with a Spanish browser", () => {
  test.use({ locale: "es-ES" });

  test("footer legal links navigate without a full page reload", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(() => {
      (window as unknown as { __sameDocument: boolean }).__sameDocument = true;
    });

    await page
      .locator("footer")
      .getByRole("link", { name: /privacidad|privacy/i })
      .click();
    await expect(page).toHaveURL(/\/politica-de-privacidad$/);

    const sameDocument = await page.evaluate(
      () => (window as unknown as { __sameDocument?: boolean }).__sameDocument,
    );
    expect(sameDocument).toBe(true);
  });
});
