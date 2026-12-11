import { expect, test } from "@playwright/test";

/**
 * Problem 3: the hero states what makes Josep different (PRODUCT.md positioning):
 * clean architecture, design systems and AI-assisted development, on an
 * Angular + NestJS stack. Final copy needs Josep's approval before it ships.
 */

const hero = "#inicio section >> nth=0";

test.describe("Problem 3: hero states the positioning", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("focus strip shows the real stack, not React/Next.js", async ({ page }) => {
    const items = await page.locator(hero).locator("ul li").allInnerTexts();
    const stack = items.map((s) => s.trim());
    expect(stack).toEqual(expect.arrayContaining(["Angular", "NestJS"]));
    expect(stack).not.toContain("React");
    expect(stack).not.toContain("Next.js");
  });

  test("hero copy names the three differentiators", async ({ page }) => {
    const text = (await page.locator(hero).innerText()).toLowerCase();
    expect(text).toContain("architecture");
    expect(text).toContain("design system");
    expect(text).toMatch(/\bai\b/);
  });
});
