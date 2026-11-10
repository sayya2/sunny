# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pages.spec.ts >> Shared layout on sub-pages >> navbar is present on /en/rooms
- Location: tests\e2e\pages.spec.ts:35:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('nav')
Expected: visible
Error: strict mode violation: locator('nav') resolved to 2 elements:
    1) <nav class="fixed top-0 left-0 right-0 z-50 border-b border-border/80 bg-white/96 backdrop-blur-md transition-[padding,box-shadow] duration-300 py-4">…</nav> aka getByRole('navigation').filter({ hasText: 'RoomsRestaurantExcursionsGalleryAboutBook NowEN▾' })
    2) <nav class="flex flex-wrap justify-center gap-x-8 gap-y-2">…</nav> aka getByText('RoomsRestaurantExcursionsGalleryAboutContact')

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('nav')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e3]:
      - link "Sunny Pavilion" [ref=e4] [cursor=pointer]:
        - /url: /en
        - img "Sunny Pavilion" [ref=e5]
      - button "Open menu" [ref=e6]
  - generic:
    - generic:
      - generic:
        - img "Sunny Pavilion"
      - link "Rooms":
        - /url: /en/rooms
      - link "Restaurant":
        - /url: /en/restaurant
      - link "Excursions":
        - /url: /en/excursions
      - link "Gallery":
        - /url: /en#gallery
      - link "About":
        - /url: /en#about
      - link "Book Now":
        - /url: /en#contact
      - generic:
        - button "EN"
        - button "DE"
        - button "RU"
        - button "ES"
        - button "中文"
  - main [ref=e10]:
    - generic [ref=e11]:
      - img "Sunny Pavilion smart capsule room interior" [ref=e12]
      - generic [ref=e14]:
        - paragraph [ref=e15]: Sunny Pavilion · Thoddoo
        - heading "Smart Capsule Rooms" [level=1] [ref=e16]:
          - text: Smart Capsule
          - emphasis [ref=e17]: Rooms
    - generic [ref=e20]:
      - generic [ref=e21]:
        - generic [ref=e23]: The Concept
        - heading "Not a hotel corridor. A garden compound." [level=2] [ref=e25]:
          - text: Not a hotel corridor.
          - emphasis [ref=e26]: A garden compound.
        - paragraph [ref=e28]: Sunny Pavilion is built differently. Instead of rooms stacked along a hallway, nine freestanding prefab capsules are placed within a lush garden compound — each one its own private unit, separated by greenery rather than walls.
        - paragraph [ref=e29]: The prefab construction gives each capsule better soundproofing, a tighter building envelope, and a sense of enclosure that a standard masonry room rarely achieves. When you close the door, you feel genuinely cut off from the rest of the property.
        - paragraph [ref=e30]: "Outside, the compound stays garden-first: local plants, shaded paths, and enough space between each pavilion that you never feel you're sharing a wall with a stranger."
      - generic [ref=e31]:
        - img "Sunny Pavilion garden compound" [ref=e33]
        - img "Sunny Pavilion balcony and garden" [ref=e35]
    - generic [ref=e37]:
      - generic [ref=e38]:
        - generic [ref=e41]: Inside Every Capsule
        - heading "The Smart Room Feature Set" [level=2] [ref=e42]:
          - text: The Smart Room
          - emphasis [ref=e43]: Feature Set
      - generic [ref=e44]:
        - generic [ref=e45]:
          - generic [ref=e46]: ◎
          - heading "Automated Curtains" [level=3] [ref=e47]
          - paragraph [ref=e49]: Open and close at a touch or voice command — wake up to the garden, not the alarm.
        - generic [ref=e50]:
          - generic [ref=e51]: ◈
          - heading "Voice-Activated Controls" [level=3] [ref=e52]
          - paragraph [ref=e54]: Lights, curtains, temperature — all responsive to voice with no app needed.
        - generic [ref=e55]:
          - generic [ref=e56]: ◐
          - heading "Adjustable Lighting Scenes" [level=3] [ref=e57]
          - paragraph [ref=e59]: Cycle through ambient presets for work, wind-down, or a cinematic night in.
        - generic [ref=e60]:
          - generic [ref=e61]: ▲
          - heading "In-Room Projector" [level=3] [ref=e62]
          - paragraph [ref=e64]: A full projector setup with a remote-controlled ceiling screen that drops into position.
        - generic [ref=e65]:
          - generic [ref=e66]: ◉
          - heading "Private Bathroom" [level=3] [ref=e67]
          - paragraph [ref=e69]: Attached toilet and shower in each capsule — no shared facilities, ever.
        - generic [ref=e70]:
          - generic [ref=e71]: ❋
          - heading "Air Conditioning" [level=3] [ref=e72]
          - paragraph [ref=e74]: Individual climate control in every capsule, run quietly and efficiently.
        - generic [ref=e75]:
          - generic [ref=e76]: ◑
          - heading "Free High-Speed WiFi" [level=3] [ref=e77]
          - paragraph [ref=e79]: Reliable connectivity across the compound — for remote work or just streaming.
        - generic [ref=e80]:
          - generic [ref=e81]: ◻
          - heading "Breakfast Included" [level=3] [ref=e82]
          - paragraph [ref=e84]: Complimentary daily breakfast served in the garden restaurant from 6:30 AM.
    - generic [ref=e86]:
      - generic [ref=e87]:
        - generic [ref=e90]: Room Types
        - heading "Two Variants, One Standard" [level=2] [ref=e91]:
          - text: Two Variants,
          - emphasis [ref=e92]: One Standard
        - paragraph [ref=e93]: Both rooms share the same footprint and every smart feature. The only difference is one comes with a private balcony attached.
      - generic [ref=e94]:
        - article [ref=e95]:
          - generic [ref=e96]:
            - img "Capsule Room With Balcony" [ref=e97]
            - generic [ref=e99]: From $150–$180
          - generic [ref=e100]:
            - paragraph [ref=e101]: Your private outdoor edge.
            - heading "Capsule Room With Balcony" [level=3] [ref=e102]
            - paragraph [ref=e103]: Deluxe Double Room with Balcony
            - paragraph [ref=e105]: The full smart-capsule experience with a private balcony attached to your pavilion — a dedicated outdoor corner for morning coffee or evening air, entirely your own.
            - generic [ref=e106]:
              - generic [ref=e107]: 280 ft² / 26 m²
              - generic [ref=e108]: ·
              - generic [ref=e109]: 1 Queen Bed + 1 Sofa Bed
            - generic [ref=e110]:
              - generic [ref=e111]: Private Balcony
              - generic [ref=e112]: Garden View
              - generic [ref=e113]: Private Bathroom
              - generic [ref=e114]: Soundproofing
              - generic [ref=e115]: Streaming TV
            - link "Check Availability →" [ref=e116] [cursor=pointer]:
              - /url: /#contact
              - text: Check Availability
              - generic [ref=e117]: →
        - article [ref=e118]:
          - generic [ref=e119]:
            - img "Capsule Room" [ref=e120]
            - generic [ref=e122]: From $150–$180
          - generic [ref=e123]:
            - paragraph [ref=e124]: The capsule concept, distilled.
            - heading "Capsule Room" [level=3] [ref=e125]
            - paragraph [ref=e126]: Deluxe Double Room
            - paragraph [ref=e128]: The core Sunny Pavilion experience in its purest form — a freestanding smart capsule with the same footprint and all core amenities, set quietly within the garden compound.
            - generic [ref=e129]:
              - generic [ref=e130]: 280 ft² / 26 m²
              - generic [ref=e131]: ·
              - generic [ref=e132]: 1 Queen Bed + 1 Sofa Bed
            - generic [ref=e133]:
              - generic [ref=e134]: Garden Setting
              - generic [ref=e135]: Private Bathroom
              - generic [ref=e136]: Streaming TV
              - generic [ref=e137]: Fridge
              - generic [ref=e138]: Free WiFi
            - link "Check Availability →" [ref=e139] [cursor=pointer]:
              - /url: /#contact
              - text: Check Availability
              - generic [ref=e140]: →
    - generic [ref=e142]:
      - paragraph [ref=e143]: Ready to Book
      - heading "Your pavilion is waiting." [level=2] [ref=e144]:
        - emphasis [ref=e145]: Your pavilion is waiting.
      - link "Check Availability" [ref=e146] [cursor=pointer]:
        - /url: /#contact
  - contentinfo [ref=e147]:
    - generic [ref=e148]:
      - generic [ref=e149]:
        - generic [ref=e150]:
          - img "Sunny Pavilion" [ref=e151]
          - generic [ref=e152]:
            - paragraph [ref=e153]: Sunny Pavilion
            - paragraph [ref=e154]: Modern Comfort in the Heart of Thoddoo
        - navigation [ref=e155]:
          - link "Rooms" [ref=e156] [cursor=pointer]:
            - /url: /rooms
          - link "Restaurant" [ref=e157] [cursor=pointer]:
            - /url: /restaurant
          - link "Excursions" [ref=e158] [cursor=pointer]:
            - /url: /excursions
          - link "Gallery" [ref=e159] [cursor=pointer]:
            - /url: /#gallery
          - link "About" [ref=e160] [cursor=pointer]:
            - /url: /#about
          - link "Contact" [ref=e161] [cursor=pointer]:
            - /url: /#contact
        - generic [ref=e162]:
          - link "Instagram" [ref=e163] [cursor=pointer]:
            - /url: https://www.instagram.com/sunny.pavilion
          - generic [ref=e164]: ·
          - link "Facebook" [ref=e165] [cursor=pointer]:
            - /url: https://www.facebook.com/p/Sunny-Pavilion-61576721646477/
      - generic [ref=e167]:
        - paragraph [ref=e168]: © 2025 Sunny Pavilion. All rights reserved.
        - generic [ref=e169]:
          - link "reservations@sunnypavilion.com" [ref=e170] [cursor=pointer]:
            - /url: mailto:reservations@sunnypavilion.com
          - generic [ref=e171]: ·
          - link "+960 777 9853" [ref=e172] [cursor=pointer]:
            - /url: tel:+9607779853
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | const LOCALES = ["en", "de", "es"] as const;
  4  | 
  5  | test.describe("Sub-pages render across locales", () => {
  6  |   for (const locale of LOCALES) {
  7  |     test(`/rooms renders in ${locale}`, async ({ page }) => {
  8  |       await page.goto(`/${locale}/rooms`);
  9  |       await expect(page.locator("main")).toBeVisible();
  10 |       await expect(page.locator("article")).toHaveCount(2);
  11 |     });
  12 | 
  13 |     test(`/restaurant renders in ${locale}`, async ({ page }) => {
  14 |       await page.goto(`/${locale}/restaurant`);
  15 |       await expect(page.locator("main")).toBeVisible();
  16 |       await expect(page.locator("section").first()).toBeVisible();
  17 |     });
  18 | 
  19 |     test(`/excursions renders in ${locale}`, async ({ page }) => {
  20 |       await page.goto(`/${locale}/excursions`);
  21 |       await expect(page.locator("main")).toBeVisible();
  22 |       await expect(page.locator("section").first()).toBeVisible();
  23 |     });
  24 |   }
  25 | });
  26 | 
  27 | test.describe("404 handling", () => {
  28 |   test("unknown locale returns not-found", async ({ page }) => {
  29 |     const response = await page.goto("/xx/rooms");
  30 |     expect(response?.status()).toBe(404);
  31 |   });
  32 | });
  33 | 
  34 | test.describe("Shared layout on sub-pages", () => {
  35 |   test("navbar is present on /en/rooms", async ({ page }) => {
  36 |     await page.goto("/en/rooms");
> 37 |     await expect(page.locator("nav")).toBeVisible();
     |                                       ^ Error: expect(locator).toBeVisible() failed
  38 |     await expect(page.getByRole("link", { name: /book now/i })).toBeVisible();
  39 |   });
  40 | 
  41 |   test("footer is present on /en/excursions", async ({ page }) => {
  42 |     await page.goto("/en/excursions");
  43 |     await expect(page.locator("footer")).toBeVisible();
  44 |   });
  45 | 
  46 |   test("clicking logo navigates to /en", async ({ page }) => {
  47 |     await page.goto("/en/rooms");
  48 |     await page.locator("nav img[alt]").first().click();
  49 |     await expect(page).toHaveURL(/\/en$/);
  50 |   });
  51 | });
  52 | 
```