import { expect, test } from "@playwright/test";

/**
 * Problem 9: the contact API must answer even when the rate limiter's store
 * (Upstash Redis) fails. Production returned 500 for every request because
 * the rate limiter threw before validation. Run this spec against a server
 * started with an unreachable KV_REST_API_URL to exercise the failure path.
 */

test("missing consent is a 400, not a server error", async ({ request }) => {
  const response = await request.post("/api/contact", { data: {} });
  expect(response.status()).toBe(400);
  expect(await response.json()).toMatchObject({ ok: false, code: "CONSENT_REQUIRED" });
});

test("malformed JSON is a 400 INVALID_REQUEST", async ({ request }) => {
  const response = await request.post("/api/contact", {
    headers: { "content-type": "application/json" },
    // A Buffer is sent as raw bytes; a string would be JSON-encoded into valid JSON.
    data: Buffer.from("{not json"),
  });
  expect(response.status()).toBe(400);
  expect(await response.json()).toMatchObject({ ok: false, code: "INVALID_REQUEST" });
});

test("a filled honeypot is silently accepted", async ({ request }) => {
  const response = await request.post("/api/contact", {
    data: { honeypot: "bot", consent: true, email: "bot@example.com", message: "spam" },
  });
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ ok: true });
});
