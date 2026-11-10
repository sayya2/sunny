import { test, expect } from "@playwright/test";

const LOCALES = ["en", "de", "es"] as const;

test.describe("Sub-pages render across locales", () => {
  for (const locale of LOCALES) {
    test(`/rooms renders in ${locale}`, async ({ page }) => {
      await page.goto(`/${locale}/rooms`);
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("article")).toHaveCount(2);
    });

    test(`/restaurant renders in ${locale}`, async ({ page }) => {
      await page.goto(`/${locale}/restaurant`);
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("section").first()).toBeVisible();
    });

    test(`/excursions renders in ${locale}`, async ({ page }) => {
      await page.goto(`/${locale}/excursions`);
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("section").first()).toBeVisible();
    });
  }
});

test.describe("404 handling", () => {
  test("unknown locale returns not-found", async ({ page }) => {
    const response = await page.goto("/xx/rooms");
    expect(response?.status()).toBe(404);
  });
});

test.describe("Shared layout on sub-pages", () => {
  test("navbar is present on /en/rooms", async ({ page }) => {
    await page.goto("/en/rooms");
    await expect(page.locator("nav")).toBeVisible();
    await expect(page.getByRole("link", { name: /book now/i })).toBeVisible();
  });

  test("footer is present on /en/excursions", async ({ page }) => {
    await page.goto("/en/excursions");
    await expect(page.locator("footer")).toBeVisible();
  });

  test("clicking logo navigates to /en", async ({ page }) => {
    await page.goto("/en/rooms");
    await page.locator("nav img[alt]").first().click();
    await expect(page).toHaveURL(/\/en$/);
  });
});
