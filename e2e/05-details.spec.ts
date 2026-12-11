import { expect, test } from "@playwright/test";

/**
 * Problem 5: small details that break the system.
 * - No double rule: two full-width hairlines with no content between them.
 * - The portrait background stays warm (Red Ink Rule: Ember is the only accent).
 * - The page loads without runtime or console errors.
 */

test.describe("Problem 5: details", () => {
  test("no double hairline rules without content between them", async ({ page }) => {
    await page.goto("/");
    const doubles = await page.evaluate(() => {
      const main = document.querySelector("#inicio > div") as HTMLElement;
      const width = main.getBoundingClientRect().width;
      const rules: number[] = [];
      for (const el of Array.from(main.querySelectorAll<HTMLElement>("*"))) {
        const r = el.getBoundingClientRect();
        if (r.width < width * 0.8 - 80) continue;
        const cs = getComputedStyle(el);
        // A box (button, frame) is not a hairline rule.
        if (parseFloat(cs.borderLeftWidth) > 0 || parseFloat(cs.borderRightWidth) > 0) continue;
        if (parseFloat(cs.borderTopWidth) > 0) rules.push(r.top + window.scrollY);
        if (parseFloat(cs.borderBottomWidth) > 0) rules.push(r.bottom + window.scrollY);
      }
      const ys = [...new Set(rules.map(Math.round))].sort((a, b) => a - b);
      // Content: any element that owns visible text, plus media and controls.
      const ownsText = (el: Element) =>
        Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim() !== "");
      const content = Array.from(main.querySelectorAll<HTMLElement>("*"))
        .filter((el) => ownsText(el) || el.matches("img, svg, button, input, textarea, select"))
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.height > 0)
        .map((r) => ({ top: r.top + window.scrollY, bottom: r.bottom + window.scrollY }));
      const found: string[] = [];
      for (let i = 1; i < ys.length; i++) {
        const [a, b] = [ys[i - 1], ys[i]];
        if (b - a < 4) continue;
        const between = content.some((c) => c.top >= a && c.bottom <= b);
        if (!between) found.push(`${a}px → ${b}px`);
      }
      return found;
    });
    expect(doubles).toEqual([]);
  });

  test("portrait background is warm, not a cool blue", async ({ page }) => {
    await page.goto("/");
    const img = page.locator("#inicio section").first().locator("img").first();
    await expect(img).toBeVisible();
    const tone = await img.evaluate(async (el: HTMLImageElement) => {
      await el.decode();
      const c = document.createElement("canvas");
      c.width = el.naturalWidth;
      c.height = el.naturalHeight;
      const ctx = c.getContext("2d")!;
      ctx.drawImage(el, 0, 0);
      // Top band of the photo: background only.
      const { data } = ctx.getImageData(0, 0, c.width, Math.max(1, Math.round(c.height * 0.08)));
      let r = 0, b = 0;
      for (let i = 0; i < data.length; i += 4) {
        r += data[i];
        b += data[i + 2];
      }
      return { r, b };
    });
    expect(tone.b, "background is bluer than it is red").toBeLessThanOrEqual(tone.r);
  });

  test("page loads without runtime or console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      // Vercel Analytics is only served on Vercel's edge; it 404s on local servers.
      if (msg.location().url.includes("/_vercel/insights/")) return;
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
});
