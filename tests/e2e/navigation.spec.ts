import { test, expect } from "@playwright/test";

test.describe("Navbar", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/en");
  });

  test("renders logo and nav links", async ({ page }) => {
    await expect(page.locator("nav img[alt]").first()).toBeVisible();
    await expect(page.getByRole("link", { name: /rooms/i }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /restaurant/i }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /excursions/i }).first()).toBeVisible();
  });

  test("Book Now link is visible", async ({ page }) => {
    await expect(
      page.getByRole("link", { name: /book now|jetzt buchen|reservar/i }).first()
    ).toBeVisible();
  });

  test("locale switcher opens and lists all 5 options", async ({ page }) => {
    const switcher = page.locator('[aria-label="Switch language"]').first();
    await switcher.click();
    for (const label of ["EN", "DE", "RU", "ES", "中文"]) {
      await expect(page.getByRole("button", { name: label }).first()).toBeVisible();
    }
  });

  test("switching to DE navigates to /de", async ({ page }) => {
    const switcher = page.locator('[aria-label="Switch language"]').first();
    await switcher.click();
    await page.getByRole("button", { name: "DE" }).first().click();
    await expect(page).toHaveURL(/\/de/);
  });
});

test.describe("Mobile menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test.beforeEach(async ({ page }) => {
    await page.goto("/en");
  });

  test("opens mobile menu and shows nav links", async ({ page }) => {
    const hamburger = page
      .locator('button[aria-label*="menu"], button[aria-label*="Menu"]')
      .first();
    await hamburger.click();
    await expect(page.locator(".fixed.inset-0.z-40")).toBeVisible();
    await expect(page.getByRole("link", { name: /rooms/i }).nth(1)).toBeVisible();
  });

  test("closes menu on link click and navigates", async ({ page }) => {
    const hamburger = page
      .locator('button[aria-label*="menu"], button[aria-label*="Menu"]')
      .first();
    await hamburger.click();
    await page.getByRole("link", { name: /rooms/i }).nth(1).click();
    await expect(page).toHaveURL(/\/en\/rooms/);
  });

  test("locale row visible in mobile menu", async ({ page }) => {
    const hamburger = page
      .locator('button[aria-label*="menu"], button[aria-label*="Menu"]')
      .first();
    await hamburger.click();
    await expect(page.getByRole("button", { name: /^EN$/ }).first()).toBeVisible();
  });
});
