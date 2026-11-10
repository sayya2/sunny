# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: navigation.spec.ts >> Navbar >> locale switcher opens and lists all 5 options
- Location: tests\e2e\navigation.spec.ts:21:7

# Error details

```
TimeoutError: locator.click: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('[aria-label="Switch language"]').first()
    - locator resolved to <button aria-label="Switch language" class="flex items-center gap-1 text-[13px] tracking-[0.14em] uppercase font-body text-charcoal/60 transition-colors hover:text-amber">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    18 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms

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
      - img "Sunny Pavilion" [ref=e13]
      - generic [ref=e16]:
        - paragraph [ref=e19]: Thoddoo Island · North Ari Atoll · Maldives
        - heading "Modern Comfort in the Heart of Thoddoo." [level=1] [ref=e20]:
          - text: Modern Comfort
          - emphasis [ref=e21]: in the Heart
          - text: of Thoddoo.
        - paragraph [ref=e24]: "Where Modern Comfort Meets Island Serenity: Experience the Perfect Blend of Smart Living and Tropical Bliss at Sunny Pavilion, Thoddoo's Premier Boutique Guesthouse."
      - generic [ref=e26]:
        - generic [ref=e27] [cursor=pointer]:
          - generic [ref=e28]: Check-in
          - textbox "Check-in" [ref=e29]
        - generic [ref=e30] [cursor=pointer]:
          - generic [ref=e31]: Check-out
          - textbox "Check-out" [ref=e32]
        - generic [ref=e33] [cursor=pointer]:
          - generic [ref=e34]: Guests
          - combobox "Guests" [ref=e35]:
            - option "1"
            - option "2" [selected]
            - option "3"
            - option "4"
            - option "5"
            - option "6"
            - option "7"
            - option "8"
        - button "Check Availability" [ref=e37]
    - generic [ref=e39]:
      - generic [ref=e40]:
        - generic [ref=e43]: Sunny Pavilion · Thoddoo
        - heading "Modern Comfort in the Heart of Thoddoo." [level=2] [ref=e44]:
          - text: Modern Comfort in
          - emphasis [ref=e45]: the Heart of Thoddoo.
      - generic [ref=e46]:
        - link "Smart Capsule Rooms 01 Accommodation Smart Capsule Rooms Nine prefab pavilions set in a lush garden compound. Each is a private capsule with automated curtains, voice controls, an in-room projector, and your own bathroom. Explore Rooms →" [ref=e47] [cursor=pointer]:
          - /url: /rooms
          - generic [ref=e48]:
            - img "Smart Capsule Rooms" [ref=e49]
            - generic [ref=e52]: "01"
          - generic [ref=e53]:
            - paragraph [ref=e54]: Accommodation
            - heading "Smart Capsule Rooms" [level=3] [ref=e55]
            - paragraph [ref=e57]: Nine prefab pavilions set in a lush garden compound. Each is a private capsule with automated curtains, voice controls, an in-room projector, and your own bathroom.
            - generic [ref=e58]:
              - text: Explore Rooms
              - generic [ref=e59]: →
        - link "The Pavilion Restaurant 02 Dining The Pavilion Restaurant Complimentary breakfast daily. Maldivian specialties, fresh reef fish, and international cuisine served in a garden terrace — open from 6:30 AM to 10:00 PM. See the Menu →" [ref=e60] [cursor=pointer]:
          - /url: /restaurant
          - generic [ref=e61]:
            - img "The Pavilion Restaurant" [ref=e62]
            - generic [ref=e65]: "02"
          - generic [ref=e66]:
            - paragraph [ref=e67]: Dining
            - heading "The Pavilion Restaurant" [level=3] [ref=e68]
            - paragraph [ref=e70]: Complimentary breakfast daily. Maldivian specialties, fresh reef fish, and international cuisine served in a garden terrace — open from 6:30 AM to 10:00 PM.
            - generic [ref=e71]:
              - text: See the Menu
              - generic [ref=e72]: →
        - link "Excursions & Island Life 03 Island Life Excursions & Island Life Manta ray snorkeling at Manta Point, turtle safaris on the house reef, scuba diving at Maaya Thila, island hopping, sunset fishing, and Thoddoo's legendary farm tours. Explore Excursions →" [ref=e73] [cursor=pointer]:
          - /url: /excursions
          - generic [ref=e74]:
            - img "Excursions & Island Life" [ref=e75]
            - generic [ref=e78]: "03"
          - generic [ref=e79]:
            - paragraph [ref=e80]: Island Life
            - heading "Excursions & Island Life" [level=3] [ref=e81]
            - paragraph [ref=e83]: Manta ray snorkeling at Manta Point, turtle safaris on the house reef, scuba diving at Maaya Thila, island hopping, sunset fishing, and Thoddoo's legendary farm tours.
            - generic [ref=e84]:
              - text: Explore Excursions
              - generic [ref=e85]: →
    - generic [ref=e88]:
      - generic [ref=e89]:
        - generic [ref=e90]:
          - generic [ref=e91]: "01"
          - generic [ref=e93]: Our Story
        - heading "A Guesthouse Built Around Smart Capsules" [level=2] [ref=e94]:
          - text: A Guesthouse Built
          - emphasis [ref=e95]: Around Smart Capsules
        - paragraph [ref=e97]: Sunny Pavilion is a newly opened guesthouse on Thoddoo Island, built around freestanding prefab pavilions rather than a standard corridor-style hotel block. Each room is set up as a private capsule with its own attached toilet and shower.
        - paragraph [ref=e98]: "Inside, the experience leans modern: automated curtains, voice-activated controls, adjustable lighting, and a projector with a remote-controlled screen that drops from the ceiling. The layout stays compact and efficient, but the feeling is private, quiet, and intentionally different from a typical island room."
        - paragraph [ref=e99]: "The result is a stay that still feels rooted in Thoddoo: gardens, easy beach access, local excursions, and the warmth of a family-run island property, now paired with a stronger sense of privacy and smart-room comfort."
        - generic [ref=e100]:
          - generic [ref=e101]:
            - generic [ref=e102]: "9"
            - generic [ref=e103]: Prefab Rooms
          - generic [ref=e104]:
            - generic [ref=e105]: "2"
            - generic [ref=e106]: Capsule Types
          - generic [ref=e107]:
            - generic [ref=e108]: "2025"
            - generic [ref=e109]: Opened
      - generic [ref=e110]:
        - img "Sunny Pavilion — property overview" [ref=e113]
        - img "Sunny Pavilion room interior" [ref=e115]
        - generic [ref=e116]:
          - paragraph [ref=e117]: Opened 2025
          - paragraph [ref=e118]: Thoddoo Island
    - generic [ref=e120]:
      - generic [ref=e122]: "02"
      - generic [ref=e124]:
        - heading "Smart Capsule Room Types" [level=2] [ref=e125]:
          - text: Smart Capsule
          - emphasis [ref=e126]: Room Types
        - paragraph [ref=e127]: Freestanding prefab capsules set in a garden compound — each one private, soundproofed, and fitted with the same smart-room technology.
      - generic [ref=e128]:
        - article [ref=e130]:
          - generic [ref=e131]:
            - img "Capsule Room With Balcony" [ref=e132]
            - generic [ref=e134]: From $150–$180
          - generic [ref=e135]:
            - generic [ref=e136]:
              - generic [ref=e137]:
                - heading "Capsule Room With Balcony" [level=3] [ref=e138]
                - paragraph [ref=e139]: Deluxe Double Room with Balcony
              - generic [ref=e140]:
                - paragraph [ref=e141]: 280 ft² / 26 m²
                - paragraph [ref=e142]: 1 Queen Bed + 1 Sofa Bed
            - paragraph [ref=e144]: The same prefab smart-room layout, opened up with a private balcony for guests who want an outdoor corner attached to their pavilion.
            - paragraph [ref=e145]: Best for couples or small families who want fresh air and a private outdoor edge.
            - generic [ref=e146]:
              - generic [ref=e147]: Private Balcony
              - generic [ref=e148]: Garden View
              - generic [ref=e149]: Private Bathroom
              - generic [ref=e150]: Soundproofing
              - generic [ref=e151]: Streaming TV
            - link "Check Availability →" [ref=e152] [cursor=pointer]:
              - /url: /#contact
              - text: Check Availability
              - generic [ref=e153]: →
        - article [ref=e155]:
          - generic [ref=e156]:
            - img "Capsule Room" [ref=e157]
            - generic [ref=e159]: From $150–$180
          - generic [ref=e160]:
            - generic [ref=e161]:
              - generic [ref=e162]:
                - heading "Capsule Room" [level=3] [ref=e163]
                - paragraph [ref=e164]: Deluxe Double Room
              - generic [ref=e165]:
                - paragraph [ref=e166]: 280 ft² / 26 m²
                - paragraph [ref=e167]: 1 Queen Bed + 1 Sofa Bed
            - paragraph [ref=e169]: "The core Sunny Pavilion experience: a freestanding smart capsule with the same footprint and core amenities, minus the balcony."
            - paragraph [ref=e170]: Best for guests who want the smart-room concept and a lower-key footprint without paying for an outdoor extension.
            - generic [ref=e171]:
              - generic [ref=e172]: Garden Setting
              - generic [ref=e173]: Private Bathroom
              - generic [ref=e174]: Streaming TV
              - generic [ref=e175]: Fridge
              - generic [ref=e176]: Free WiFi
            - link "Check Availability →" [ref=e177] [cursor=pointer]:
              - /url: /#contact
              - text: Check Availability
              - generic [ref=e178]: →
      - generic [ref=e179]:
        - generic [ref=e180]:
          - paragraph [ref=e181]: Every capsule includes
          - generic [ref=e182]:
            - generic [ref=e183]: ✦
            - text: Attached Toilet & Shower
          - generic [ref=e184]:
            - generic [ref=e185]: ✦
            - text: Automated Curtains
          - generic [ref=e186]:
            - generic [ref=e187]: ✦
            - text: Voice-Activated Controls
          - generic [ref=e188]:
            - generic [ref=e189]: ✦
            - text: Lighting Scenes
          - generic [ref=e190]:
            - generic [ref=e191]: ✦
            - text: In-Room Projector
          - generic [ref=e192]:
            - generic [ref=e193]: ✦
            - text: Remote-Controlled Ceiling Screen
          - generic [ref=e194]:
            - generic [ref=e195]: ✦
            - text: Air Conditioning
          - generic [ref=e196]:
            - generic [ref=e197]: ✦
            - text: Breakfast Included
        - paragraph [ref=e198]: Balcony and non-balcony capsules share the same footprint · Booking labels may still appear as deluxe room variants
    - generic [ref=e200]:
      - generic [ref=e202]: "03"
      - generic [ref=e204]:
        - generic [ref=e205]:
          - heading "Dining at The Pavilion" [level=2] [ref=e206]:
            - text: Dining at
            - emphasis [ref=e207]: The Pavilion
          - paragraph [ref=e209]: Our family-friendly restaurant blends authentic Maldivian flavours with Indian, Korean, and European influences — served in the tranquil shade of our garden terrace.
          - paragraph [ref=e210]: Each morning begins with our complimentary buffet, featuring traditional Mas Huni — shredded smoked tuna with grated coconut and roshi flatbread — alongside fresh pastries and tropical fruit. Our chef sources fresh catch daily from Thoddoo's local fishermen.
          - paragraph [ref=e211]: As a local Maldivian island, Thoddoo is alcohol-free. We offer a full selection of fresh juices, mocktails, coconut water, and warm beverages throughout the day.
          - generic [ref=e212]:
            - generic [ref=e213]: Vegetarian
            - generic [ref=e214]: Vegan
            - generic [ref=e215]: Halal
            - generic [ref=e216]: Gluten-Free Options
        - generic [ref=e217]:
          - img "The Pavilion restaurant — island dining" [ref=e218]
          - generic [ref=e220]:
            - paragraph [ref=e221]: Garden Terrace Dining
            - paragraph [ref=e222]: Open Daily
      - generic [ref=e223]:
        - generic [ref=e224]:
          - heading "Sunrise Breakfast" [level=3] [ref=e225]
          - paragraph [ref=e226]: Complimentary · 6:30–9:00 AM
          - list [ref=e228]:
            - listitem [ref=e229]:
              - generic [ref=e230]: —
              - text: Mas Huni — shredded smoked tuna, coconut & roshi
            - listitem [ref=e231]:
              - generic [ref=e232]: —
              - text: Fresh Pancake Stack
            - listitem [ref=e233]:
              - generic [ref=e234]: —
              - text: Island Pastries & Croissants
            - listitem [ref=e235]:
              - generic [ref=e236]: —
              - text: Tropical Fruit Platter
            - listitem [ref=e237]:
              - generic [ref=e238]: —
              - text: Eggs to Order
        - generic [ref=e239]:
          - heading "Maldivian Specialties" [level=3] [ref=e240]
          - paragraph [ref=e241]: Lunch & Dinner · 12:00–10:00 PM
          - list [ref=e243]:
            - listitem [ref=e244]:
              - generic [ref=e245]: —
              - text: Garudhiya — tuna broth with rice & lime
            - listitem [ref=e246]:
              - generic [ref=e247]: —
              - text: Fresh Grilled Reef Fish
            - listitem [ref=e248]:
              - generic [ref=e249]: —
              - text: Local Tuna Curry
            - listitem [ref=e250]:
              - generic [ref=e251]: —
              - text: Maldivian Hedhikaa (island snacks)
            - listitem [ref=e252]:
              - generic [ref=e253]: —
              - text: Catch of the Day
        - generic [ref=e254]:
          - heading "International Cuisine" [level=3] [ref=e255]
          - paragraph [ref=e256]: Lunch & Dinner · 12:00–10:00 PM
          - list [ref=e258]:
            - listitem [ref=e259]:
              - generic [ref=e260]: —
              - text: Korean BBQ Set
            - listitem [ref=e261]:
              - generic [ref=e262]: —
              - text: Indian Spice Thali
            - listitem [ref=e263]:
              - generic [ref=e264]: —
              - text: Wood-fired Pizza
            - listitem [ref=e265]:
              - generic [ref=e266]: —
              - text: Asian Stir-fry Noodles
            - listitem [ref=e267]:
              - generic [ref=e268]: —
              - text: European Grills & Salads
      - paragraph [ref=e269]: Menu changes seasonally · Special dietary requests welcome with advance notice · Fresh local catch daily
    - generic [ref=e271]:
      - generic [ref=e273]: "04"
      - generic [ref=e275]:
        - heading "Island Excursions" [level=2] [ref=e276]:
          - text: Island
          - emphasis [ref=e277]: Excursions
        - paragraph [ref=e278]: "The smart-room concept is the differentiator, but Thoddoo still does the heavy lifting on experience: reef trips, farm visits, and easy front-desk arranged island days."
      - generic [ref=e279]:
        - generic [ref=e280]:
          - img [ref=e282]
          - heading "Manta Ray Snorkeling" [level=3] [ref=e285]
          - paragraph [ref=e287]: Glide alongside majestic manta rays at Thoddoo's legendary Manta Point — one of the most requested day trips from the guesthouse.
          - generic [ref=e288]:
            - generic [ref=e289]:
              - paragraph [ref=e290]: From $50
              - paragraph [ref=e291]: 3 Hours
            - generic [ref=e292]: May – Nov
        - generic [ref=e293]:
          - img [ref=e295]
          - heading "Turtle Safari" [level=3] [ref=e298]
          - paragraph [ref=e300]: Year-round turtle sightings in crystal-clear lagoon water, arranged as an easy island add-on after breakfast.
          - generic [ref=e301]:
            - generic [ref=e302]:
              - paragraph [ref=e303]: From $25
              - paragraph [ref=e304]: 2.5 Hours
            - generic [ref=e305]: Year-Round
        - generic [ref=e306]:
          - img [ref=e308]
          - heading "Scuba Diving" [level=3] [ref=e310]
          - paragraph [ref=e312]: Explore North Ari Atoll dive sites with strong visibility, coral gardens, and access to some of the best-known reef spots near Thoddoo.
          - generic [ref=e313]:
            - generic [ref=e314]:
              - paragraph [ref=e315]: From $50 / dive
              - paragraph [ref=e316]: Half / Full Day
            - generic [ref=e317]: Year-Round
        - generic [ref=e318]:
          - img [ref=e320]
          - heading "Island Hopping" [level=3] [ref=e324]
          - paragraph [ref=e326]: Visit nearby sandbanks, local communities, and uninhabited islands by speedboat for a broader view of the atoll.
          - generic [ref=e327]:
            - generic [ref=e328]:
              - paragraph [ref=e329]: From $60
              - paragraph [ref=e330]: Full Day
            - generic [ref=e331]: Year-Round
        - generic [ref=e332]:
          - img [ref=e334]
          - heading "Fishing & BBQ" [level=3] [ref=e338]
          - paragraph [ref=e340]: "A classic Maldivian evening outing: hand-line fishing followed by a beachside meal built around your catch."
          - generic [ref=e341]:
            - generic [ref=e342]:
              - paragraph [ref=e343]: From $35
              - paragraph [ref=e344]: 2–3 Hours
            - generic [ref=e345]: Year-Round
        - generic [ref=e346]:
          - img [ref=e348]
          - heading "Watermelon Farm Tour" [level=3] [ref=e354]
          - paragraph [ref=e356]: Discover why Thoddoo is famous across the Maldives for its fruit farms and agricultural plots — a uniquely local experience.
          - generic [ref=e357]:
            - generic [ref=e358]:
              - paragraph [ref=e359]: Local Guide
              - paragraph [ref=e360]: 1.5 Hours
            - generic [ref=e361]: Year-Round
      - link "Book an Excursion" [ref=e364] [cursor=pointer]:
        - /url: "#contact"
    - generic [ref=e367]:
      - generic [ref=e369]: "05"
      - generic [ref=e371]:
        - heading "The Pavilion In Frame" [level=2] [ref=e372]:
          - text: The Pavilion
          - emphasis [ref=e373]: In Frame
        - link "Follow @sunny.pavilion →" [ref=e374] [cursor=pointer]:
          - /url: https://www.instagram.com/sunny.pavilion
          - text: Follow @sunny.pavilion
          - generic [ref=e375]: →
      - generic [ref=e376]:
        - generic [ref=e377]:
          - img "Sunny Pavilion — property exterior" [ref=e378]
          - generic [ref=e380]: Sunny Pavilion — property exterior
        - generic [ref=e381]:
          - img "Sunny Pavilion — room interior" [ref=e382]
          - generic [ref=e384]: Sunny Pavilion — room interior
        - generic [ref=e385]:
          - img "Sunny Pavilion — guestroom" [ref=e386]
          - generic [ref=e388]: Sunny Pavilion — guestroom
        - generic [ref=e389]:
          - img "Sunny Pavilion — room amenities" [ref=e390]
          - generic [ref=e392]: Sunny Pavilion — room amenities
        - generic [ref=e393]:
          - img "Sunny Pavilion — balcony & garden" [ref=e394]
          - generic [ref=e396]: Sunny Pavilion — balcony & garden
        - generic [ref=e397]:
          - img "Sunny Pavilion — suite interior" [ref=e398]
          - generic [ref=e400]: Sunny Pavilion — suite interior
        - generic [ref=e401]:
          - img "Thoddoo beach at golden hour" [ref=e402]
          - generic [ref=e404]: Thoddoo beach at golden hour
        - generic [ref=e405]:
          - img "Snorkeling in crystal-clear Maldivian waters" [ref=e406]
          - generic [ref=e408]: Snorkeling in crystal-clear Maldivian waters
        - generic [ref=e409]:
          - img "Thoddoo turquoise lagoon" [ref=e410]
          - generic [ref=e412]: Thoddoo turquoise lagoon
      - paragraph [ref=e414]: "Tag us in your Thoddoo memories · #SunnyPavilion"
    - generic [ref=e416]:
      - generic [ref=e417]:
        - generic [ref=e419]: "06"
        - heading "Plan Your Escape" [level=2] [ref=e421]:
          - text: Plan Your
          - emphasis [ref=e422]: Escape
        - paragraph [ref=e423]: Complete the form and our team will respond within 24 hours with availability and pricing.
        - generic [ref=e424]:
          - generic [ref=e425]:
            - generic [ref=e426]:
              - generic [ref=e427]: Full Name
              - textbox [ref=e428]
            - generic [ref=e429]:
              - generic [ref=e430]: Email Address
              - textbox [ref=e431]
          - generic [ref=e432]:
            - generic [ref=e433]:
              - generic [ref=e434]: Check-in
              - textbox [ref=e435]
            - generic [ref=e436]:
              - generic [ref=e437]: Check-out
              - textbox [ref=e438]
          - generic [ref=e439]:
            - generic [ref=e440]: Select Room Type
            - generic [ref=e441]:
              - button "Capsule Room With Balcony Capsule Room With Balcony From $150 / night" [ref=e442]:
                - img "Capsule Room With Balcony" [ref=e444]
                - generic [ref=e445]:
                  - paragraph [ref=e446]: Capsule Room With Balcony
                  - paragraph [ref=e447]: From $150 / night
              - button "Capsule Room Capsule Room From $150 / night" [ref=e448]:
                - img "Capsule Room" [ref=e450]
                - generic [ref=e451]:
                  - paragraph [ref=e452]: Capsule Room
                  - paragraph [ref=e453]: From $150 / night
          - generic [ref=e454]:
            - generic [ref=e455]: No. of Guests
            - spinbutton [ref=e456]
          - generic [ref=e457]:
            - generic [ref=e458]: Message / Special Requests
            - textbox "Arrival details, dietary requirements, excursion requests…" [ref=e459]
          - button "Send Enquiry" [ref=e460]
      - generic [ref=e461]:
        - generic [ref=e462]:
          - heading "Get in Touch" [level=3] [ref=e463]
          - generic [ref=e464]:
            - generic [ref=e465]:
              - paragraph [ref=e466]: Address
              - paragraph [ref=e467]: Noovilu, Kalaafanu Hingun
              - paragraph [ref=e468]: Thoddoo Island, North Ari Atoll
              - paragraph [ref=e469]: Republic of Maldives
            - generic [ref=e470]:
              - paragraph [ref=e471]: Email
              - paragraph [ref=e472]: reservations@sunnypavilion.com
            - generic [ref=e473]:
              - paragraph [ref=e474]: Phone & WhatsApp
              - paragraph [ref=e475]: +960 777 9853
            - generic [ref=e476]:
              - paragraph [ref=e477]: Restaurant Hours
              - paragraph [ref=e478]: Breakfast 6:30 – 9:00 AM
              - paragraph [ref=e479]: Lunch & Dinner 12:00 – 10:00 PM
        - generic [ref=e480]:
          - paragraph [ref=e481]: Check-in & Check-out
          - generic [ref=e482]:
            - generic [ref=e483]:
              - generic [ref=e484]: 2:00 PM
              - generic [ref=e485]: Check-in
            - generic [ref=e486]:
              - generic [ref=e487]: 12:00 PM
              - generic [ref=e488]: Check-out
          - paragraph [ref=e490]: Speedboat transfers from Malé International Airport — approx. 1h 20min, around $35–50 pp. Arrange at booking.
          - generic [ref=e491]:
            - link "Instagram" [ref=e492] [cursor=pointer]:
              - /url: https://www.instagram.com/sunny.pavilion
            - generic [ref=e493]: ·
            - link "Facebook" [ref=e494] [cursor=pointer]:
              - /url: https://www.facebook.com/p/Sunny-Pavilion-61576721646477/
  - contentinfo [ref=e495]:
    - generic [ref=e496]:
      - generic [ref=e497]:
        - generic [ref=e498]:
          - img "Sunny Pavilion" [ref=e499]
          - generic [ref=e500]:
            - paragraph [ref=e501]: Sunny Pavilion
            - paragraph [ref=e502]: Modern Comfort in the Heart of Thoddoo
        - navigation [ref=e503]:
          - link "Rooms" [ref=e504] [cursor=pointer]:
            - /url: /rooms
          - link "Restaurant" [ref=e505] [cursor=pointer]:
            - /url: /restaurant
          - link "Excursions" [ref=e506] [cursor=pointer]:
            - /url: /excursions
          - link "Gallery" [ref=e507] [cursor=pointer]:
            - /url: /#gallery
          - link "About" [ref=e508] [cursor=pointer]:
            - /url: /#about
          - link "Contact" [ref=e509] [cursor=pointer]:
            - /url: /#contact
        - generic [ref=e510]:
          - link "Instagram" [ref=e511] [cursor=pointer]:
            - /url: https://www.instagram.com/sunny.pavilion
          - generic [ref=e512]: ·
          - link "Facebook" [ref=e513] [cursor=pointer]:
            - /url: https://www.facebook.com/p/Sunny-Pavilion-61576721646477/
      - generic [ref=e515]:
        - paragraph [ref=e516]: © 2025 Sunny Pavilion. All rights reserved.
        - generic [ref=e517]:
          - link "reservations@sunnypavilion.com" [ref=e518] [cursor=pointer]:
            - /url: mailto:reservations@sunnypavilion.com
          - generic [ref=e519]: ·
          - link "+960 777 9853" [ref=e520] [cursor=pointer]:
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
> 23 |     await switcher.click();
     |                    ^ TimeoutError: locator.click: Timeout 10000ms exceeded.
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