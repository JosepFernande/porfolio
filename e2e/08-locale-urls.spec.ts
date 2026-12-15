import { expect, test, type Page } from "@playwright/test";

/**
 * Problem 8: each language has its own crawlable URL.
 * Spanish (default) keeps its URLs; English lives under /en with translated slugs.
 * Spec: odd/tasks/locale-urls.md (S1-S8).
 */

const SITE = "https://fernandezjosep.dev";

const PAIRS = [
  { es: "/", en: "/en" },
  { es: "/proyectos", en: "/en/projects" },
  { es: "/politica-de-privacidad", en: "/en/privacy-policy" },
  { es: "/terminos-de-servicio", en: "/en/terms-of-service" },
] as const;

const absolute = (path: string) => (path === "/" ? SITE : `${SITE}${path}`);

/** The toggle sits in the header on desktop and inside the menu drawer on mobile. */
async function switchLanguage(page: Page, current: "ES" | "EN") {
  const toggle = page.locator(`button[aria-label^="${current}:"]`).filter({ visible: true });
  if ((await toggle.count()) === 0) {
    // The only visible expandable header button on mobile is the menu trigger.
    await page.locator("header button[aria-expanded]").filter({ visible: true }).click();
  }
  await toggle.first().click();
}

test.describe("with a Spanish browser", () => {
  test.use({ locale: "es-ES" });

  for (const { es } of PAIRS) {
    test(`${es} keeps serving Spanish`, async ({ page }) => {
      const response = await page.goto(es);
      expect(response?.status()).toBe(200);
      expect(new URL(page.url()).pathname).toBe(es);
      await expect(page.locator("html")).toHaveAttribute("lang", "es");
    });
  }

  test("language toggle moves to the equivalent English URL and back", async ({ page }) => {
    await page.goto("/proyectos");
    await switchLanguage(page, "ES");
    await expect(page).toHaveURL(/\/en\/projects$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await switchLanguage(page, "EN");
    await expect(page).toHaveURL(/\/proyectos$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });
});

for (const { en } of PAIRS) {
  test(`${en} serves English`, async ({ page }) => {
    const response = await page.goto(en);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(en);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
}

test("the pre-migration preview image URL still serves the image", async ({ request }) => {
  const response = await request.get("/opengraph-image");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("image/png");
});

test("an unknown page returns 404", async ({ page }) => {
  const response = await page.goto("/en/no-such-page");
  expect(response?.status()).toBe(404);
});

test.describe("search metadata", () => {
  test.use({ locale: "es-ES" });

  for (const { es, en } of PAIRS) {
    for (const [lang, path] of [["es", es], ["en", en]] as const) {
      test(`${path} declares its canonical and hreflang alternates`, async ({ page }) => {
        await page.goto(path);
        const head = page.locator("head");
        await expect(head.locator('link[rel="canonical"]')).toHaveAttribute("href", absolute(path));
        await expect(head.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute("href", absolute(es));
        await expect(head.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", absolute(en));
        await expect(head.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute("href", absolute(es));
        await expect(head.locator('meta[property="og:locale"]')).toHaveAttribute(
          "content",
          lang === "es" ? "es_ES" : "en_US",
        );
        await expect(head.locator('meta[property="og:locale:alternate"]')).toHaveAttribute(
          "content",
          lang === "es" ? "en_US" : "es_ES",
        );
        await expect(head.locator('meta[property="og:url"]')).toHaveAttribute("content", absolute(path));

        // Every page shares a preview image, and it must actually be served.
        for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
          const url = await head.locator(selector).first().getAttribute("content");
          expect(url, selector).toBeTruthy();
          const image = await page.request.get(new URL(url!).pathname);
          expect(image.status(), selector).toBe(200);
          expect(image.headers()["content-type"]).toBe("image/png");
        }
      });
    }
  }

  test("sitemap lists both language versions linked as alternates", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const { es, en } of PAIRS) {
      expect(xml).toContain(`<loc>${absolute(es)}</loc>`);
      expect(xml).toContain(`<loc>${absolute(en)}</loc>`);
      expect(xml).toContain(`hreflang="en" href="${absolute(en)}"`);
      expect(xml).toContain(`hreflang="es" href="${absolute(es)}"`);
    }
  });
});

test("section links on an English subpage go back to the English home", async ({ page }) => {
  await page.goto("/en/projects");
  const link = page.locator('header nav a[href$="#case-studies"]');
  await expect(link).toHaveAttribute("href", "/en#case-studies");
});
