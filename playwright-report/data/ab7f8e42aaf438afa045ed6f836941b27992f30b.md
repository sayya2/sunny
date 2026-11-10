# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home.spec.ts >> Root redirect >> / redirects to a locale-prefixed route
- Location: tests\e2e\home.spec.ts:47:7

# Error details

```
TimeoutError: page.waitForURL: Timeout 8000ms exceeded.
=========================== logs ===========================
waiting for navigation until "load"
============================================================
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test.describe("Home page (/en)", () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto("/en");
  6  |   });
  7  | 
  8  |   test("hero section renders heading and booking bar", async ({ page }) => {
  9  |     await expect(page.locator("#home")).toBeVisible();
  10 |     await expect(page.locator('input[type="date"]').first()).toBeVisible();
  11 |     await expect(
  12 |       page.getByRole("button", { name: /check availability|verfügbarkeit/i })
  13 |     ).toBeVisible();
  14 |   });
  15 | 
  16 |   test("all section anchors exist on the page", async ({ page }) => {
  17 |     for (const id of ["rooms", "restaurant", "excursions", "gallery", "about", "contact"]) {
  18 |       await expect(page.locator(`#${id}`)).toBeAttached();
  19 |     }
  20 |   });
  21 | 
  22 |   test("rooms section renders two room cards", async ({ page }) => {
  23 |     await page.locator("#rooms").scrollIntoViewIfNeeded();
  24 |     await expect(page.locator("#rooms article")).toHaveCount(2);
  25 |   });
  26 | 
  27 |   test("excursions section renders six cards", async ({ page }) => {
  28 |     await page.locator("#excursions").scrollIntoViewIfNeeded();
  29 |     await expect(page.locator("#excursions .grid > div")).toHaveCount(6);
  30 |   });
  31 | 
  32 |   test("contact form fields are present", async ({ page }) => {
  33 |     await page.locator("#contact").scrollIntoViewIfNeeded();
  34 |     await expect(
  35 |       page.locator('#contact input[type="text"], #contact input[type="email"]').first()
  36 |     ).toBeVisible();
  37 |   });
  38 | 
  39 |   test("footer renders social links", async ({ page }) => {
  40 |     await expect(page.locator("footer")).toBeVisible();
  41 |     await expect(page.getByRole("link", { name: /instagram/i })).toBeVisible();
  42 |     await expect(page.getByRole("link", { name: /facebook/i })).toBeVisible();
  43 |   });
  44 | });
  45 | 
  46 | test.describe("Root redirect", () => {
  47 |   test("/ redirects to a locale-prefixed route", async ({ page }) => {
  48 |     await page.goto("/");
> 49 |     await page.waitForURL(/\/(en|de|ru|es|zh)/, { timeout: 8000 });
     |                ^ TimeoutError: page.waitForURL: Timeout 8000ms exceeded.
  50 |     await expect(page).toHaveURL(/\/(en|de|ru|es|zh)/);
  51 |   });
  52 | });
  53 | 
```