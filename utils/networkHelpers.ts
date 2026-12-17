/**
 * 📘 GUIDE
 * WHAT THIS FILE IS: Reusable network interception helpers for safe testing and API error simulation.
 * WHAT TO PUT HERE: Functions using page.route() to block mutating requests or mock error/empty responses.
 * TECHNIQUES / TRICKS USED: Intercepts POST/PUT/PATCH/DELETE requests so form submissions do not pollute production data.
 */
import { Page, Route } from '@playwright/test';

export async function blockWrites(page: Page, mockBody: Record<string, unknown> = { success: true }): Promise<void> {
  await page.route('**/api/**', async (route: Route) => {
    const method = route.request().method();
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockBody),
      });
      return;
    }
    await route.continue();
  });
}

export async function mockServerError(page: Page, urlPattern = '**/api/**'): Promise<void> {
  await page.route(urlPattern, async (route: Route) => {
    if (/auth|user|profile|session/i.test(route.request().url())) { await route.continue(); return; }
    if (/auth|user|profile|session/i.test(route.request().url())) { await route.continue(); return; }
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Internal Server Error' }),
    });
  });
}

export async function mockEmptyApiResponse(page: Page, urlPattern = '**/api/**'): Promise<void> {
  await page.route(urlPattern, async (route: Route) => {
    if (/auth|user|profile|session/i.test(route.request().url())) { await route.continue(); return; }
    if (/auth|user|profile|session/i.test(route.request().url())) { await route.continue(); return; }
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
      return;
    }
    await route.continue();
  });
}


