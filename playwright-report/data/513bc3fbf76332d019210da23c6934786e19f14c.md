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
      - generic [ref=e4]:
        - link "Rooms" [ref=e5] [cursor=pointer]:
          - /url: /en/rooms
        - link "Restaurant" [ref=e6] [cursor=pointer]:
          - /url: /en/restaurant
        - link "Excursions" [ref=e7] [cursor=pointer]:
          - /url: /en/excursions
      - link "Sunny Pavilion" [ref=e8] [cursor=pointer]:
        - /url: /en
        - img "Sunny Pavilion" [ref=e9]
      - generic [ref=e10]:
        - link "Gallery" [ref=e11] [cursor=pointer]:
          - /url: /en#gallery
        - link "About" [ref=e12] [cursor=pointer]:
          - /url: /en#about
        - link "Book Now" [ref=e13] [cursor=pointer]:
          - /url: /en#contact
        - button "Switch language" [ref=e15]:
          - text: EN
          - generic [ref=e16]: ▾
  - main [ref=e17]:
    - generic [ref=e18]:
      - img "Sunny Pavilion smart capsule room interior" [ref=e19]
      - generic [ref=e21]:
        - paragraph [ref=e22]: Sunny Pavilion · Thoddoo
        - heading "Smart Capsule Rooms" [level=1] [ref=e23]:
          - text: Smart Capsule
          - emphasis [ref=e24]: Rooms
    - generic [ref=e27]:
      - generic [ref=e28]:
        - generic [ref=e30]: The Concept
        - heading "Not a hotel corridor. A garden compound." [level=2] [ref=e32]:
          - text: Not a hotel corridor.
          - emphasis [ref=e33]: A garden compound.
        - paragraph [ref=e35]: Sunny Pavilion is built differently. Instead of rooms stacked along a hallway, nine freestanding prefab capsules are placed within a lush garden compound — each one its own private unit, separated by greenery rather than walls.
        - paragraph [ref=e36]: The prefab construction gives each capsule better soundproofing, a tighter building envelope, and a sense of enclosure that a standard masonry room rarely achieves. When you close the door, you feel genuinely cut off from the rest of the property.
        - paragraph [ref=e37]: "Outside, the compound stays garden-first: local plants, shaded paths, and enough space between each pavilion that you never feel you're sharing a wall with a stranger."
      - generic [ref=e38]:
        - img "Sunny Pavilion garden compound" [ref=e40]
        - img "Sunny Pavilion balcony and garden" [ref=e42]
    - generic [ref=e44]:
      - generic [ref=e45]:
        - generic [ref=e48]: Inside Every Capsule
        - heading "The Smart Room Feature Set" [level=2] [ref=e49]:
          - text: The Smart Room
          - emphasis [ref=e50]: Feature Set
      - generic [ref=e51]:
        - generic [ref=e52]:
          - generic [ref=e53]: ◎
          - heading "Automated Curtains" [level=3] [ref=e54]
          - paragraph [ref=e56]: Open and close at a touch or voice command — wake up to the garden, not the alarm.
        - generic [ref=e57]:
          - generic [ref=e58]: ◈
          - heading "Voice-Activated Controls" [level=3] [ref=e59]
          - paragraph [ref=e61]: Lights, curtains, temperature — all responsive to voice with no app needed.
        - generic [ref=e62]:
          - generic [ref=e63]: ◐
          - heading "Adjustable Lighting Scenes" [level=3] [ref=e64]
          - paragraph [ref=e66]: Cycle through ambient presets for work, wind-down, or a cinematic night in.
        - generic [ref=e67]:
          - generic [ref=e68]: ▲
          - heading "In-Room Projector" [level=3] [ref=e69]
          - paragraph [ref=e71]: A full projector setup with a remote-controlled ceiling screen that drops into position.
        - generic [ref=e72]:
          - generic [ref=e73]: ◉
          - heading "Private Bathroom" [level=3] [ref=e74]
          - paragraph [ref=e76]: Attached toilet and shower in each capsule — no shared facilities, ever.
        - generic [ref=e77]:
          - generic [ref=e78]: ❋
          - heading "Air Conditioning" [level=3] [ref=e79]
          - paragraph [ref=e81]: Individual climate control in every capsule, run quietly and efficiently.
        - generic [ref=e82]:
          - generic [ref=e83]: ◑
          - heading "Free High-Speed WiFi" [level=3] [ref=e84]
          - paragraph [ref=e86]: Reliable connectivity across the compound — for remote work or just streaming.
        - generic [ref=e87]:
          - generic [ref=e88]: ◻
          - heading "Breakfast Included" [level=3] [ref=e89]
          - paragraph [ref=e91]: Complimentary daily breakfast served in the garden restaurant from 6:30 AM.
    - generic [ref=e93]:
      - generic [ref=e94]:
        - generic [ref=e97]: Room Types
        - heading "Two Variants, One Standard" [level=2] [ref=e98]:
          - text: Two Variants,
          - emphasis [ref=e99]: One Standard
        - paragraph [ref=e100]: Both rooms share the same footprint and every smart feature. The only difference is one comes with a private balcony attached.
      - generic [ref=e101]:
        - article [ref=e102]:
          - generic [ref=e103]:
            - img "Capsule Room With Balcony" [ref=e104]
            - generic [ref=e106]: From $150–$180
          - generic [ref=e107]:
            - paragraph [ref=e108]: Your private outdoor edge.
            - heading "Capsule Room With Balcony" [level=3] [ref=e109]
            - paragraph [ref=e110]: Deluxe Double Room with Balcony
            - paragraph [ref=e112]: The full smart-capsule experience with a private balcony attached to your pavilion — a dedicated outdoor corner for morning coffee or evening air, entirely your own.
            - generic [ref=e113]:
              - generic [ref=e114]: 280 ft² / 26 m²
              - generic [ref=e115]: ·
              - generic [ref=e116]: 1 Queen Bed + 1 Sofa Bed
            - generic [ref=e117]:
              - generic [ref=e118]: Private Balcony
              - generic [ref=e119]: Garden View
              - generic [ref=e120]: Private Bathroom
              - generic [ref=e121]: Soundproofing
              - generic [ref=e122]: Streaming TV
            - link "Check Availability →" [ref=e123] [cursor=pointer]:
              - /url: /#contact
              - text: Check Availability
              - generic [ref=e124]: →
        - article [ref=e125]:
          - generic [ref=e126]:
            - img "Capsule Room" [ref=e127]
            - generic [ref=e129]: From $150–$180
          - generic [ref=e130]:
            - paragraph [ref=e131]: The capsule concept, distilled.
            - heading "Capsule Room" [level=3] [ref=e132]
            - paragraph [ref=e133]: Deluxe Double Room
            - paragraph [ref=e135]: The core Sunny Pavilion experience in its purest form — a freestanding smart capsule with the same footprint and all core amenities, set quietly within the garden compound.
            - generic [ref=e136]:
              - generic [ref=e137]: 280 ft² / 26 m²
              - generic [ref=e138]: ·
              - generic [ref=e139]: 1 Queen Bed + 1 Sofa Bed
            - generic [ref=e140]:
              - generic [ref=e141]: Garden Setting
              - generic [ref=e142]: Private Bathroom
              - generic [ref=e143]: Streaming TV
              - generic [ref=e144]: Fridge
              - generic [ref=e145]: Free WiFi
            - link "Check Availability →" [ref=e146] [cursor=pointer]:
              - /url: /#contact
              - text: Check Availability
              - generic [ref=e147]: →
    - generic [ref=e149]:
      - paragraph [ref=e150]: Ready to Book
      - heading "Your pavilion is waiting." [level=2] [ref=e151]:
        - emphasis [ref=e152]: Your pavilion is waiting.
      - link "Check Availability" [ref=e153] [cursor=pointer]:
        - /url: /#contact
  - contentinfo [ref=e154]:
    - generic [ref=e155]:
      - generic [ref=e156]:
        - generic [ref=e157]:
          - img "Sunny Pavilion" [ref=e158]
          - generic [ref=e159]:
            - paragraph [ref=e160]: Sunny Pavilion
            - paragraph [ref=e161]: Modern Comfort in the Heart of Thoddoo
        - navigation [ref=e162]:
          - link "Rooms" [ref=e163] [cursor=pointer]:
            - /url: /rooms
          - link "Restaurant" [ref=e164] [cursor=pointer]:
            - /url: /restaurant
          - link "Excursions" [ref=e165] [cursor=pointer]:
            - /url: /excursions
          - link "Gallery" [ref=e166] [cursor=pointer]:
            - /url: /#gallery
          - link "About" [ref=e167] [cursor=pointer]:
            - /url: /#about
          - link "Contact" [ref=e168] [cursor=pointer]:
            - /url: /#contact
        - generic [ref=e169]:
          - link "Instagram" [ref=e170] [cursor=pointer]:
            - /url: https://www.instagram.com/sunny.pavilion
          - generic [ref=e171]: ·
          - link "Facebook" [ref=e172] [cursor=pointer]:
            - /url: https://www.facebook.com/p/Sunny-Pavilion-61576721646477/
      - generic [ref=e174]:
        - paragraph [ref=e175]: © 2025 Sunny Pavilion. All rights reserved.
        - generic [ref=e176]:
          - link "reservations@sunnypavilion.com" [ref=e177] [cursor=pointer]:
            - /url: mailto:reservations@sunnypavilion.com
          - generic [ref=e178]: ·
          - link "+960 777 9853" [ref=e179] [cursor=pointer]:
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