import { expect, test, type Page } from "@playwright/test";

/**
 * Problem 1: the brand fonts must actually render.
 * DESIGN.md: Instrument Serif for display headings, Host Grotesk for body,
 * JetBrains Mono for labels.
 */

async function primaryFamily(page: Page, selector: string) {
  return page.locator(selector).first().evaluate((el) => {
    const first = getComputedStyle(el).fontFamily.split(",")[0] ?? "";
    return first.trim().replace(/^["']|["']$/g, "");
  });
}

async function isLoaded(page: Page, family: string) {
  return page.evaluate(async (f) => {
    await document.fonts.ready;
    return document.fonts.check(`400 16px "${f}"`);
  }, family);
}

test.describe("Problem 1: brand fonts render", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("display headings use Instrument Serif", async ({ page }) => {
    expect(await primaryFamily(page, "h1")).toBe("Instrument Serif");
    // The hero role line is an h2 styled as a mono label on purpose.
    expect(await primaryFamily(page, "h2:not(.ed-label)")).toBe("Instrument Serif");
    expect(await isLoaded(page, "Instrument Serif")).toBe(true);
  });

  test("body copy uses Host Grotesk", async ({ page }) => {
    expect(await primaryFamily(page, "body")).toBe("Host Grotesk");
    expect(await primaryFamily(page, "main p:not(.ed-label)")).toBe("Host Grotesk");
    expect(await isLoaded(page, "Host Grotesk")).toBe(true);
  });

  test("labels use JetBrains Mono", async ({ page }) => {
    expect(await primaryFamily(page, ".ed-label")).toBe("JetBrains Mono");
    expect(await isLoaded(page, "JetBrains Mono")).toBe(true);
  });
});
