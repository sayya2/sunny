# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: navigation.spec.ts >> Navbar >> locale switcher opens and lists all 5 options
- Location: tests\e2e\navigation.spec.ts:21:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'DE' }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('button', { name: 'DE' }).first()

```

```yaml
- navigation:
  - link "Rooms":
    - /url: /en/rooms
  - link "Restaurant":
    - /url: /en/restaurant
  - link "Excursions":
    - /url: /en/excursions
  - link "Sunny Pavilion":
    - /url: /en
    - img "Sunny Pavilion"
  - link "Gallery":
    - /url: /en#gallery
  - link "About":
    - /url: /en#about
  - link "Book Now":
    - /url: /en#contact
  - button "Switch language": EN ▾
- main:
  - paragraph: 01 — Thoddoo Island · North Ari Atoll · Maldives
  - heading "Modern Comfort in the Heart of Thoddoo." [level=1]:
    - text: Modern Comfort
    - emphasis: in the Heart
    - text: of Thoddoo.
  - paragraph: "Where Modern Comfort Meets Island Serenity: Experience the Perfect Blend of Smart Living and Tropical Bliss at Sunny Pavilion, Thoddoo's Premier Boutique Guesthouse."
  - text: Check-in
  - textbox "Check-in"
  - text: Check-out
  - textbox "Check-out"
  - text: Guests
  - combobox "Guests":
    - option "1"
    - option "2" [selected]
    - option "3"
    - option "4"
    - option "5"
    - option "6"
    - option "7"
    - option "8"
  - button "Check Availability"
  - text: Sunny Pavilion · Thoddoo
  - heading "Modern Comfort in the Heart of Thoddoo." [level=2]:
    - text: Modern Comfort in
    - emphasis: the Heart of Thoddoo.
  - link "Smart Capsule Rooms 01 Accommodation Smart Capsule Rooms Nine prefab pavilions set in a lush garden compound. Each is a private capsule with automated curtains, voice controls, an in-room projector, and your own bathroom. Explore Rooms →":
    - /url: /rooms
    - img "Smart Capsule Rooms"
    - text: "01"
    - paragraph: Accommodation
    - heading "Smart Capsule Rooms" [level=3]
    - paragraph: Nine prefab pavilions set in a lush garden compound. Each is a private capsule with automated curtains, voice controls, an in-room projector, and your own bathroom.
    - text: Explore Rooms →
  - link "The Pavilion Restaurant 02 Dining The Pavilion Restaurant Complimentary breakfast daily. Maldivian specialties, fresh reef fish, and international cuisine served in a garden terrace — open from 6:30 AM to 10:00 PM. See the Menu →":
    - /url: /restaurant
    - img "The Pavilion Restaurant"
    - text: "02"
    - paragraph: Dining
    - heading "The Pavilion Restaurant" [level=3]
    - paragraph: Complimentary breakfast daily. Maldivian specialties, fresh reef fish, and international cuisine served in a garden terrace — open from 6:30 AM to 10:00 PM.
    - text: See the Menu →
  - link "Excursions & Island Life 03 Island Life Excursions & Island Life Manta ray snorkeling at Manta Point, turtle safaris on the house reef, scuba diving at Maaya Thila, island hopping, sunset fishing, and Thoddoo's legendary farm tours. Explore Excursions →":
    - /url: /excursions
    - img "Excursions & Island Life"
    - text: "03"
    - paragraph: Island Life
    - heading "Excursions & Island Life" [level=3]
    - paragraph: Manta ray snorkeling at Manta Point, turtle safaris on the house reef, scuba diving at Maaya Thila, island hopping, sunset fishing, and Thoddoo's legendary farm tours.
    - text: Explore Excursions →
  - text: 01 Our Story
  - heading "A Guesthouse Built Around Smart Capsules" [level=2]:
    - text: A Guesthouse Built
    - emphasis: Around Smart Capsules
  - paragraph: Sunny Pavilion is a newly opened guesthouse on Thoddoo Island, built around freestanding prefab pavilions rather than a standard corridor-style hotel block. Each room is set up as a private capsule with its own attached toilet and shower.
  - paragraph: "Inside, the experience leans modern: automated curtains, voice-activated controls, adjustable lighting, and a projector with a remote-controlled screen that drops from the ceiling. The layout stays compact and efficient, but the feeling is private, quiet, and intentionally different from a typical island room."
  - paragraph: "The result is a stay that still feels rooted in Thoddoo: gardens, easy beach access, local excursions, and the warmth of a family-run island property, now paired with a stronger sense of privacy and smart-room comfort."
  - text: 9 Prefab Rooms 2 Capsule Types 2025 Opened
  - img "Sunny Pavilion — property overview"
  - img "Sunny Pavilion room interior"
  - paragraph: Opened 2025
  - paragraph: Thoddoo Island
  - text: "02"
  - heading "Smart Capsule Room Types" [level=2]:
    - text: Smart Capsule
    - emphasis: Room Types
  - paragraph: Freestanding prefab capsules set in a garden compound — each one private, soundproofed, and fitted with the same smart-room technology.
  - article:
    - img "Capsule Room With Balcony"
    - text: From $150–$180
    - heading "Capsule Room With Balcony" [level=3]
    - paragraph: Deluxe Double Room with Balcony
    - paragraph: 280 ft² / 26 m²
    - paragraph: 1 Queen Bed + 1 Sofa Bed
    - paragraph: The same prefab smart-room layout, opened up with a private balcony for guests who want an outdoor corner attached to their pavilion.
    - paragraph: Best for couples or small families who want fresh air and a private outdoor edge.
    - text: Private Balcony Garden View Private Bathroom Soundproofing Streaming TV
    - link "Check Availability →":
      - /url: /#contact
  - article:
    - img "Capsule Room"
    - text: From $150–$180
    - heading "Capsule Room" [level=3]
    - paragraph: Deluxe Double Room
    - paragraph: 280 ft² / 26 m²
    - paragraph: 1 Queen Bed + 1 Sofa Bed
    - paragraph: "The core Sunny Pavilion experience: a freestanding smart capsule with the same footprint and core amenities, minus the balcony."
    - paragraph: Best for guests who want the smart-room concept and a lower-key footprint without paying for an outdoor extension.
    - text: Garden Setting Private Bathroom Streaming TV Fridge Free WiFi
    - link "Check Availability →":
      - /url: /#contact
  - paragraph: Every capsule includes
  - text: ✦ Attached Toilet & Shower ✦ Automated Curtains ✦ Voice-Activated Controls ✦ Lighting Scenes ✦ In-Room Projector ✦ Remote-Controlled Ceiling Screen ✦ Air Conditioning ✦ Breakfast Included
  - paragraph: Balcony and non-balcony capsules share the same footprint · Booking labels may still appear as deluxe room variants
  - text: "03"
  - heading "Dining at The Pavilion" [level=2]:
    - text: Dining at
    - emphasis: The Pavilion
  - paragraph: Our family-friendly restaurant blends authentic Maldivian flavours with Indian, Korean, and European influences — served in the tranquil shade of our garden terrace.
  - paragraph: Each morning begins with our complimentary buffet, featuring traditional Mas Huni — shredded smoked tuna with grated coconut and roshi flatbread — alongside fresh pastries and tropical fruit. Our chef sources fresh catch daily from Thoddoo's local fishermen.
  - paragraph: As a local Maldivian island, Thoddoo is alcohol-free. We offer a full selection of fresh juices, mocktails, coconut water, and warm beverages throughout the day.
  - text: Vegetarian Vegan Halal Gluten-Free Options
  - img "The Pavilion restaurant — island dining"
  - paragraph: Garden Terrace Dining
  - paragraph: Open Daily
  - heading "Sunrise Breakfast" [level=3]
  - paragraph: Complimentary · 6:30–9:00 AM
  - list:
    - listitem: — Mas Huni — shredded smoked tuna, coconut & roshi
    - listitem: — Fresh Pancake Stack
    - listitem: — Island Pastries & Croissants
    - listitem: — Tropical Fruit Platter
    - listitem: — Eggs to Order
  - heading "Maldivian Specialties" [level=3]
  - paragraph: Lunch & Dinner · 12:00–10:00 PM
  - list:
    - listitem: — Garudhiya — tuna broth with rice & lime
    - listitem: — Fresh Grilled Reef Fish
    - listitem: — Local Tuna Curry
    - listitem: — Maldivian Hedhikaa (island snacks)
    - listitem: — Catch of the Day
  - heading "International Cuisine" [level=3]
  - paragraph: Lunch & Dinner · 12:00–10:00 PM
  - list:
    - listitem: — Korean BBQ Set
    - listitem: — Indian Spice Thali
    - listitem: — Wood-fired Pizza
    - listitem: — Asian Stir-fry Noodles
    - listitem: — European Grills & Salads
  - paragraph: Menu changes seasonally · Special dietary requests welcome with advance notice · Fresh local catch daily
  - text: "04"
  - heading "Island Excursions" [level=2]:
    - text: Island
    - emphasis: Excursions
  - paragraph: "The smart-room concept is the differentiator, but Thoddoo still does the heavy lifting on experience: reef trips, farm visits, and easy front-desk arranged island days."
  - heading "Manta Ray Snorkeling" [level=3]
  - paragraph: Glide alongside majestic manta rays at Thoddoo's legendary Manta Point — one of the most requested day trips from the guesthouse.
  - paragraph: From $50
  - paragraph: 3 Hours
  - text: May – Nov
  - heading "Turtle Safari" [level=3]
  - paragraph: Year-round turtle sightings in crystal-clear lagoon water, arranged as an easy island add-on after breakfast.
  - paragraph: From $25
  - paragraph: 2.5 Hours
  - text: Year-Round
  - heading "Scuba Diving" [level=3]
  - paragraph: Explore North Ari Atoll dive sites with strong visibility, coral gardens, and access to some of the best-known reef spots near Thoddoo.
  - paragraph: From $50 / dive
  - paragraph: Half / Full Day
  - text: Year-Round
  - heading "Island Hopping" [level=3]
  - paragraph: Visit nearby sandbanks, local communities, and uninhabited islands by speedboat for a broader view of the atoll.
  - paragraph: From $60
  - paragraph: Full Day
  - text: Year-Round
  - heading "Fishing & BBQ" [level=3]
  - paragraph: "A classic Maldivian evening outing: hand-line fishing followed by a beachside meal built around your catch."
  - paragraph: From $35
  - paragraph: 2–3 Hours
  - text: Year-Round
  - heading "Watermelon Farm Tour" [level=3]
  - paragraph: Discover why Thoddoo is famous across the Maldives for its fruit farms and agricultural plots — a uniquely local experience.
  - paragraph: Local Guide
  - paragraph: 1.5 Hours
  - text: Year-Round
  - link "Book an Excursion":
    - /url: "#contact"
  - text: "05"
  - heading "The Pavilion In Frame" [level=2]:
    - text: The Pavilion
    - emphasis: In Frame
  - link "Follow @sunny.pavilion →":
    - /url: https://www.instagram.com/sunny.pavilion
  - img "Sunny Pavilion — property exterior"
  - text: Sunny Pavilion — property exterior
  - img "Sunny Pavilion — room interior"
  - text: Sunny Pavilion — room interior
  - img "Sunny Pavilion — guestroom"
  - text: Sunny Pavilion — guestroom
  - img "Sunny Pavilion — room amenities"
  - text: Sunny Pavilion — room amenities
  - img "Sunny Pavilion — balcony & garden"
  - text: Sunny Pavilion — balcony & garden
  - img "Sunny Pavilion — suite interior"
  - text: Sunny Pavilion — suite interior
  - img "Thoddoo beach at golden hour"
  - text: Thoddoo beach at golden hour
  - img "Snorkeling in crystal-clear Maldivian waters"
  - text: Snorkeling in crystal-clear Maldivian waters
  - img "Thoddoo turquoise lagoon"
  - text: Thoddoo turquoise lagoon
  - paragraph: "Tag us in your Thoddoo memories · #SunnyPavilion"
  - text: "06"
  - heading "Plan Your Escape" [level=2]:
    - text: Plan Your
    - emphasis: Escape
  - paragraph: Complete the form and our team will respond within 24 hours with availability and pricing.
  - text: Full Name
  - textbox
  - text: Email Address
  - textbox
  - text: Check-in
  - textbox
  - text: Check-out
  - textbox
  - text: Select Room Type
  - button "Capsule Room With Balcony Capsule Room With Balcony From $150 / night":
    - img "Capsule Room With Balcony"
    - paragraph: Capsule Room With Balcony
    - paragraph: From $150 / night
  - button "Capsule Room Capsule Room From $150 / night":
    - img "Capsule Room"
    - paragraph: Capsule Room
    - paragraph: From $150 / night
  - text: No. of Guests
  - spinbutton
  - text: Message / Special Requests
  - textbox "Arrival details, dietary requirements, excursion requests…"
  - button "Send Enquiry"
  - heading "Get in Touch" [level=3]
  - paragraph: Address
  - paragraph: Noovilu, Kalaafanu Hingun
  - paragraph: Thoddoo Island, North Ari Atoll
  - paragraph: Republic of Maldives
  - paragraph: Email
  - paragraph: reservations@sunnypavilion.com
  - paragraph: Phone & WhatsApp
  - paragraph: +960 777 9853
  - paragraph: Restaurant Hours
  - paragraph: Breakfast 6:30 – 9:00 AM
  - paragraph: Lunch & Dinner 12:00 – 10:00 PM
  - paragraph: Check-in & Check-out
  - text: 2:00 PM Check-in 12:00 PM Check-out
  - paragraph: Speedboat transfers from Malé International Airport — approx. 1h 20min, around $35–50 pp. Arrange at booking.
  - link "Instagram":
    - /url: https://www.instagram.com/sunny.pavilion
  - text: ·
  - link "Facebook":
    - /url: https://www.facebook.com/p/Sunny-Pavilion-61576721646477/
- contentinfo:
  - img "Sunny Pavilion"
  - paragraph: Sunny Pavilion
  - paragraph: Modern Comfort in the Heart of Thoddoo
  - navigation:
    - link "Rooms":
      - /url: /rooms
    - link "Restaurant":
      - /url: /restaurant
    - link "Excursions":
      - /url: /excursions
    - link "Gallery":
      - /url: /#gallery
    - link "About":
      - /url: /#about
    - link "Contact":
      - /url: /#contact
  - link "Instagram":
    - /url: https://www.instagram.com/sunny.pavilion
  - text: ·
  - link "Facebook":
    - /url: https://www.facebook.com/p/Sunny-Pavilion-61576721646477/
  - paragraph: © 2025 Sunny Pavilion. All rights reserved.
  - link "reservations@sunnypavilion.com":
    - /url: mailto:reservations@sunnypavilion.com
  - text: ·
  - link "+960 777 9853":
    - /url: tel:+9607779853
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
> 25 |       await expect(page.getByRole("button", { name: label }).first()).toBeVisible();
     |                                                                       ^ Error: expect(locator).toBeVisible() failed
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
  59 |     await expect(page).toHaveURL(/\/en\/rooms/);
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