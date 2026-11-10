# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: navigation.spec.ts >> Mobile menu >> closes menu on link click and navigates
- Location: tests\e2e\navigation.spec.ts:53:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/en\/rooms/
Received string:  "http://127.0.0.1:3000/rooms"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × unexpected value "http://127.0.0.1:3000/rooms"

```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test.describe("Navbar", () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto("/en");
  6  |   });
  7  | 
  8  |   test("renders logo and nav links", async ({ page }) => {
  9  |     await expect(page.locator("nav img[alt]").first()).toBeVisible();
  10 |     await expect(page.getByRole("link", { name: /rooms/i }).first()).toBeVisible();
  11 |     await expect(page.getByRole("link", { name: /restaurant/i }).first()).toBeVisible();
  12 |     await expect(page.getByRole("link", { name: /excursions/i }).first()).toBeVisible();
  13 |   });
  14 | 
  15 |   test("Book Now link is visible", async ({ page }) => {
  16 |     await expect(
  17 |       page.getByRole("link", { name: /book now|jetzt buchen|reservar/i }).first()
  18 |     ).toBeVisible();
  19 |   });
  20 | 
  21 |   test("locale switcher opens and lists all 5 options", async ({ page }) => {
  22 |     const switcher = page.locator('[aria-label="Switch language"]').first();
  23 |     await switcher.click();
  24 |     for (const label of ["EN", "DE", "RU", "ES", "中文"]) {
  25 |       await expect(page.getByRole("button", { name: label }).first()).toBeVisible();
  26 |     }
  27 |   });
  28 | 
  29 |   test("switching to DE navigates to /de", async ({ page }) => {
  30 |     const switcher = page.locator('[aria-label="Switch language"]').first();
  31 |     await switcher.click();
  32 |     await page.getByRole("button", { name: "DE" }).first().click();
  33 |     await expect(page).toHaveURL(/\/de/);
  34 |   });
  35 | });
  36 | 
  37 | test.describe("Mobile menu", () => {
  38 |   test.use({ viewport: { width: 390, height: 844 } });
  39 | 
  40 |   test.beforeEach(async ({ page }) => {
  41 |     await page.goto("/en");
  42 |   });
  43 | 
  44 |   test("opens mobile menu and shows nav links", async ({ page }) => {
  45 |     const hamburger = page
  46 |       .locator('button[aria-label*="menu"], button[aria-label*="Menu"]')
  47 |       .first();
  48 |     await hamburger.click();
  49 |     await expect(page.locator(".fixed.inset-0.z-40")).toBeVisible();
  50 |     await expect(page.getByRole("link", { name: /rooms/i }).nth(1)).toBeVisible();
  51 |   });
  52 | 
  53 |   test("closes menu on link click and navigates", async ({ page }) => {
  54 |     const hamburger = page
  55 |       .locator('button[aria-label*="menu"], button[aria-label*="Menu"]')
  56 |       .first();
  57 |     await hamburger.click();
  58 |     await page.getByRole("link", { name: /rooms/i }).nth(1).click();
> 59 |     await expect(page).toHaveURL(/\/en\/rooms/);
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  60 |   });
  61 | 
  62 |   test("locale row visible in mobile menu", async ({ page }) => {
  63 |     const hamburger = page
  64 |       .locator('button[aria-label*="menu"], button[aria-label*="Menu"]')
  65 |       .first();
  66 |     await hamburger.click();
  67 |     await expect(page.getByRole("button", { name: /^EN$/ }).first()).toBeVisible();
  68 |   });
  69 | });
  70 | 
```