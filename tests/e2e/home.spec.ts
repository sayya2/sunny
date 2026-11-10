import { test, expect } from "@playwright/test";

test.describe("Home page (/en)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/en");
  });

  test("hero section renders heading and booking bar", async ({ page }) => {
    await expect(page.locator("#home")).toBeVisible();
    await expect(page.locator('input[type="date"]').first()).toBeVisible();
    await expect(
      page.getByRole("button", { name: /check availability|verfügbarkeit/i })
    ).toBeVisible();
  });

  test("all section anchors exist on the page", async ({ page }) => {
    for (const id of ["rooms", "restaurant", "excursions", "gallery", "about", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
  });

  test("rooms section renders two room cards", async ({ page }) => {
    await page.locator("#rooms").scrollIntoViewIfNeeded();
    await expect(page.locator("#rooms article")).toHaveCount(2);
  });

  test("excursions section renders six cards", async ({ page }) => {
    await page.locator("#excursions").scrollIntoViewIfNeeded();
    await expect(page.locator("#excursions .grid > div")).toHaveCount(6);
  });

  test("contact form fields are present", async ({ page }) => {
    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(
      page.locator('#contact input[type="text"], #contact input[type="email"]').first()
    ).toBeVisible();
  });

  test("footer renders social links", async ({ page }) => {
    await expect(page.locator("footer")).toBeVisible();
    await expect(page.getByRole("link", { name: /instagram/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /facebook/i })).toBeVisible();
  });
});

test.describe("Root redirect", () => {
  test("/ redirects to a locale-prefixed route", async ({ page }) => {
    await page.goto("/");
    await page.waitForURL(/\/(en|de|ru|es|zh)/, { timeout: 8000 });
    await expect(page).toHaveURL(/\/(en|de|ru|es|zh)/);
  });
});
