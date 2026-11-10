# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: home.spec.ts >> Home page (/en) >> footer renders social links
- Location: tests\e2e\home.spec.ts:39:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('link', { name: /instagram/i })
Expected: visible
Error: strict mode violation: getByRole('link', { name: /instagram/i }) resolved to 2 elements:
    1) <a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/sunny.pavilion" class="text-[14px] tracking-[0.1em] uppercase font-body text-white/78 transition-colors hover:text-white">Instagram</a> aka locator('#contact').getByRole('link', { name: 'Instagram' })
    2) <a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/sunny.pavilion" class="text-[14px] tracking-[0.1em] uppercase font-body text-charcoal/60 transition-colors hover:text-amber">Instagram</a> aka getByRole('contentinfo').getByRole('link', { name: 'Instagram' })

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('link', { name: /instagram/i })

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
      - generic [ref=e22]:
        - paragraph [ref=e23]: 01 — Thoddoo Island · North Ari Atoll · Maldives
        - heading "Modern Comfort in the Heart of Thoddoo." [level=1] [ref=e24]:
          - text: Modern Comfort
          - emphasis [ref=e25]: in the Heart
          - text: of Thoddoo.
        - paragraph [ref=e28]: "Where Modern Comfort Meets Island Serenity: Experience the Perfect Blend of Smart Living and Tropical Bliss at Sunny Pavilion, Thoddoo's Premier Boutique Guesthouse."
      - generic [ref=e30]:
        - generic [ref=e31] [cursor=pointer]:
          - generic [ref=e32]: Check-in
          - textbox "Check-in" [ref=e33]
        - generic [ref=e34] [cursor=pointer]:
          - generic [ref=e35]: Check-out
          - textbox "Check-out" [ref=e36]
        - generic [ref=e37] [cursor=pointer]:
          - generic [ref=e38]: Guests
          - combobox "Guests" [ref=e39]:
            - option "1"
            - option "2" [selected]
            - option "3"
            - option "4"
            - option "5"
            - option "6"
            - option "7"
            - option "8"
        - button "Check Availability" [ref=e41]
    - generic [ref=e43]:
      - generic [ref=e44]:
        - generic [ref=e47]: Sunny Pavilion · Thoddoo
        - heading "Modern Comfort in the Heart of Thoddoo." [level=2] [ref=e48]:
          - text: Modern Comfort in
          - emphasis [ref=e49]: the Heart of Thoddoo.
      - generic [ref=e50]:
        - link "Smart Capsule Rooms 01 Accommodation Smart Capsule Rooms Nine prefab pavilions set in a lush garden compound. Each is a private capsule with automated curtains, voice controls, an in-room projector, and your own bathroom. Explore Rooms →" [ref=e51] [cursor=pointer]:
          - /url: /rooms
          - generic [ref=e52]:
            - img "Smart Capsule Rooms" [ref=e53]
            - generic [ref=e56]: "01"
          - generic [ref=e57]:
            - paragraph [ref=e58]: Accommodation
            - heading "Smart Capsule Rooms" [level=3] [ref=e59]
            - paragraph [ref=e61]: Nine prefab pavilions set in a lush garden compound. Each is a private capsule with automated curtains, voice controls, an in-room projector, and your own bathroom.
            - generic [ref=e62]:
              - text: Explore Rooms
              - generic [ref=e63]: →
        - link "The Pavilion Restaurant 02 Dining The Pavilion Restaurant Complimentary breakfast daily. Maldivian specialties, fresh reef fish, and international cuisine served in a garden terrace — open from 6:30 AM to 10:00 PM. See the Menu →" [ref=e64] [cursor=pointer]:
          - /url: /restaurant
          - generic [ref=e65]:
            - img "The Pavilion Restaurant" [ref=e66]
            - generic [ref=e69]: "02"
          - generic [ref=e70]:
            - paragraph [ref=e71]: Dining
            - heading "The Pavilion Restaurant" [level=3] [ref=e72]
            - paragraph [ref=e74]: Complimentary breakfast daily. Maldivian specialties, fresh reef fish, and international cuisine served in a garden terrace — open from 6:30 AM to 10:00 PM.
            - generic [ref=e75]:
              - text: See the Menu
              - generic [ref=e76]: →
        - link "Excursions & Island Life 03 Island Life Excursions & Island Life Manta ray snorkeling at Manta Point, turtle safaris on the house reef, scuba diving at Maaya Thila, island hopping, sunset fishing, and Thoddoo's legendary farm tours. Explore Excursions →" [ref=e77] [cursor=pointer]:
          - /url: /excursions
          - generic [ref=e78]:
            - img "Excursions & Island Life" [ref=e79]
            - generic [ref=e82]: "03"
          - generic [ref=e83]:
            - paragraph [ref=e84]: Island Life
            - heading "Excursions & Island Life" [level=3] [ref=e85]
            - paragraph [ref=e87]: Manta ray snorkeling at Manta Point, turtle safaris on the house reef, scuba diving at Maaya Thila, island hopping, sunset fishing, and Thoddoo's legendary farm tours.
            - generic [ref=e88]:
              - text: Explore Excursions
              - generic [ref=e89]: →
    - generic [ref=e92]:
      - generic [ref=e93]:
        - generic [ref=e94]:
          - generic [ref=e95]: "01"
          - generic [ref=e97]: Our Story
        - heading "A Guesthouse Built Around Smart Capsules" [level=2] [ref=e98]:
          - text: A Guesthouse Built
          - emphasis [ref=e99]: Around Smart Capsules
        - paragraph [ref=e101]: Sunny Pavilion is a newly opened guesthouse on Thoddoo Island, built around freestanding prefab pavilions rather than a standard corridor-style hotel block. Each room is set up as a private capsule with its own attached toilet and shower.
        - paragraph [ref=e102]: "Inside, the experience leans modern: automated curtains, voice-activated controls, adjustable lighting, and a projector with a remote-controlled screen that drops from the ceiling. The layout stays compact and efficient, but the feeling is private, quiet, and intentionally different from a typical island room."
        - paragraph [ref=e103]: "The result is a stay that still feels rooted in Thoddoo: gardens, easy beach access, local excursions, and the warmth of a family-run island property, now paired with a stronger sense of privacy and smart-room comfort."
        - generic [ref=e104]:
          - generic [ref=e105]:
            - generic [ref=e106]: "9"
            - generic [ref=e107]: Prefab Rooms
          - generic [ref=e108]:
            - generic [ref=e109]: "2"
            - generic [ref=e110]: Capsule Types
          - generic [ref=e111]:
            - generic [ref=e112]: "2025"
            - generic [ref=e113]: Opened
      - generic [ref=e114]:
        - img "Sunny Pavilion — property overview" [ref=e117]
        - img "Sunny Pavilion room interior" [ref=e119]
        - generic [ref=e120]:
          - paragraph [ref=e121]: Opened 2025
          - paragraph [ref=e122]: Thoddoo Island
    - generic [ref=e124]:
      - generic [ref=e126]: "02"
      - generic [ref=e128]:
        - heading "Smart Capsule Room Types" [level=2] [ref=e129]:
          - text: Smart Capsule
          - emphasis [ref=e130]: Room Types
        - paragraph [ref=e131]: Freestanding prefab capsules set in a garden compound — each one private, soundproofed, and fitted with the same smart-room technology.
      - generic [ref=e132]:
        - article [ref=e134]:
          - generic [ref=e135]:
            - img "Capsule Room With Balcony" [ref=e136]
            - generic [ref=e138]: From $150–$180
          - generic [ref=e139]:
            - generic [ref=e140]:
              - generic [ref=e141]:
                - heading "Capsule Room With Balcony" [level=3] [ref=e142]
                - paragraph [ref=e143]: Deluxe Double Room with Balcony
              - generic [ref=e144]:
                - paragraph [ref=e145]: 280 ft² / 26 m²
                - paragraph [ref=e146]: 1 Queen Bed + 1 Sofa Bed
            - paragraph [ref=e148]: The same prefab smart-room layout, opened up with a private balcony for guests who want an outdoor corner attached to their pavilion.
            - paragraph [ref=e149]: Best for couples or small families who want fresh air and a private outdoor edge.
            - generic [ref=e150]:
              - generic [ref=e151]: Private Balcony
              - generic [ref=e152]: Garden View
              - generic [ref=e153]: Private Bathroom
              - generic [ref=e154]: Soundproofing
              - generic [ref=e155]: Streaming TV
            - link "Check Availability →" [ref=e156] [cursor=pointer]:
              - /url: /#contact
              - text: Check Availability
              - generic [ref=e157]: →
        - article [ref=e159]:
          - generic [ref=e160]:
            - img "Capsule Room" [ref=e161]
            - generic [ref=e163]: From $150–$180
          - generic [ref=e164]:
            - generic [ref=e165]:
              - generic [ref=e166]:
                - heading "Capsule Room" [level=3] [ref=e167]
                - paragraph [ref=e168]: Deluxe Double Room
              - generic [ref=e169]:
                - paragraph [ref=e170]: 280 ft² / 26 m²
                - paragraph [ref=e171]: 1 Queen Bed + 1 Sofa Bed
            - paragraph [ref=e173]: "The core Sunny Pavilion experience: a freestanding smart capsule with the same footprint and core amenities, minus the balcony."
            - paragraph [ref=e174]: Best for guests who want the smart-room concept and a lower-key footprint without paying for an outdoor extension.
            - generic [ref=e175]:
              - generic [ref=e176]: Garden Setting
              - generic [ref=e177]: Private Bathroom
              - generic [ref=e178]: Streaming TV
              - generic [ref=e179]: Fridge
              - generic [ref=e180]: Free WiFi
            - link "Check Availability →" [ref=e181] [cursor=pointer]:
              - /url: /#contact
              - text: Check Availability
              - generic [ref=e182]: →
      - generic [ref=e183]:
        - generic [ref=e184]:
          - paragraph [ref=e185]: Every capsule includes
          - generic [ref=e186]:
            - generic [ref=e187]: ✦
            - text: Attached Toilet & Shower
          - generic [ref=e188]:
            - generic [ref=e189]: ✦
            - text: Automated Curtains
          - generic [ref=e190]:
            - generic [ref=e191]: ✦
            - text: Voice-Activated Controls
          - generic [ref=e192]:
            - generic [ref=e193]: ✦
            - text: Lighting Scenes
          - generic [ref=e194]:
            - generic [ref=e195]: ✦
            - text: In-Room Projector
          - generic [ref=e196]:
            - generic [ref=e197]: ✦
            - text: Remote-Controlled Ceiling Screen
          - generic [ref=e198]:
            - generic [ref=e199]: ✦
            - text: Air Conditioning
          - generic [ref=e200]:
            - generic [ref=e201]: ✦
            - text: Breakfast Included
        - paragraph [ref=e202]: Balcony and non-balcony capsules share the same footprint · Booking labels may still appear as deluxe room variants
    - generic [ref=e204]:
      - generic [ref=e206]: "03"
      - generic [ref=e208]:
        - generic [ref=e209]:
          - heading "Dining at The Pavilion" [level=2] [ref=e210]:
            - text: Dining at
            - emphasis [ref=e211]: The Pavilion
          - paragraph [ref=e213]: Our family-friendly restaurant blends authentic Maldivian flavours with Indian, Korean, and European influences — served in the tranquil shade of our garden terrace.
          - paragraph [ref=e214]: Each morning begins with our complimentary buffet, featuring traditional Mas Huni — shredded smoked tuna with grated coconut and roshi flatbread — alongside fresh pastries and tropical fruit. Our chef sources fresh catch daily from Thoddoo's local fishermen.
          - paragraph [ref=e215]: As a local Maldivian island, Thoddoo is alcohol-free. We offer a full selection of fresh juices, mocktails, coconut water, and warm beverages throughout the day.
          - generic [ref=e216]:
            - generic [ref=e217]: Vegetarian
            - generic [ref=e218]: Vegan
            - generic [ref=e219]: Halal
            - generic [ref=e220]: Gluten-Free Options
        - generic [ref=e221]:
          - img "The Pavilion restaurant — island dining" [ref=e222]
          - generic [ref=e224]:
            - paragraph [ref=e225]: Garden Terrace Dining
            - paragraph [ref=e226]: Open Daily
      - generic [ref=e227]:
        - generic [ref=e228]:
          - heading "Sunrise Breakfast" [level=3] [ref=e229]
          - paragraph [ref=e230]: Complimentary · 6:30–9:00 AM
          - list [ref=e232]:
            - listitem [ref=e233]:
              - generic [ref=e234]: —
              - text: Mas Huni — shredded smoked tuna, coconut & roshi
            - listitem [ref=e235]:
              - generic [ref=e236]: —
              - text: Fresh Pancake Stack
            - listitem [ref=e237]:
              - generic [ref=e238]: —
              - text: Island Pastries & Croissants
            - listitem [ref=e239]:
              - generic [ref=e240]: —
              - text: Tropical Fruit Platter
            - listitem [ref=e241]:
              - generic [ref=e242]: —
              - text: Eggs to Order
        - generic [ref=e243]:
          - heading "Maldivian Specialties" [level=3] [ref=e244]
          - paragraph [ref=e245]: Lunch & Dinner · 12:00–10:00 PM
          - list [ref=e247]:
            - listitem [ref=e248]:
              - generic [ref=e249]: —
              - text: Garudhiya — tuna broth with rice & lime
            - listitem [ref=e250]:
              - generic [ref=e251]: —
              - text: Fresh Grilled Reef Fish
            - listitem [ref=e252]:
              - generic [ref=e253]: —
              - text: Local Tuna Curry
            - listitem [ref=e254]:
              - generic [ref=e255]: —
              - text: Maldivian Hedhikaa (island snacks)
            - listitem [ref=e256]:
              - generic [ref=e257]: —
              - text: Catch of the Day
        - generic [ref=e258]:
          - heading "International Cuisine" [level=3] [ref=e259]
          - paragraph [ref=e260]: Lunch & Dinner · 12:00–10:00 PM
          - list [ref=e262]:
            - listitem [ref=e263]:
              - generic [ref=e264]: —
              - text: Korean BBQ Set
            - listitem [ref=e265]:
              - generic [ref=e266]: —
              - text: Indian Spice Thali
            - listitem [ref=e267]:
              - generic [ref=e268]: —
              - text: Wood-fired Pizza
            - listitem [ref=e269]:
              - generic [ref=e270]: —
              - text: Asian Stir-fry Noodles
            - listitem [ref=e271]:
              - generic [ref=e272]: —
              - text: European Grills & Salads
      - paragraph [ref=e273]: Menu changes seasonally · Special dietary requests welcome with advance notice · Fresh local catch daily
    - generic [ref=e275]:
      - generic [ref=e277]: "04"
      - generic [ref=e279]:
        - heading "Island Excursions" [level=2] [ref=e280]:
          - text: Island
          - emphasis [ref=e281]: Excursions
        - paragraph [ref=e282]: "The smart-room concept is the differentiator, but Thoddoo still does the heavy lifting on experience: reef trips, farm visits, and easy front-desk arranged island days."
      - generic [ref=e283]:
        - generic [ref=e284]:
          - img [ref=e286]
          - heading "Manta Ray Snorkeling" [level=3] [ref=e289]
          - paragraph [ref=e291]: Glide alongside majestic manta rays at Thoddoo's legendary Manta Point — one of the most requested day trips from the guesthouse.
          - generic [ref=e292]:
            - generic [ref=e293]:
              - paragraph [ref=e294]: From $50
              - paragraph [ref=e295]: 3 Hours
            - generic [ref=e296]: May – Nov
        - generic [ref=e297]:
          - img [ref=e299]
          - heading "Turtle Safari" [level=3] [ref=e302]
          - paragraph [ref=e304]: Year-round turtle sightings in crystal-clear lagoon water, arranged as an easy island add-on after breakfast.
          - generic [ref=e305]:
            - generic [ref=e306]:
              - paragraph [ref=e307]: From $25
              - paragraph [ref=e308]: 2.5 Hours
            - generic [ref=e309]: Year-Round
        - generic [ref=e310]:
          - img [ref=e312]
          - heading "Scuba Diving" [level=3] [ref=e314]
          - paragraph [ref=e316]: Explore North Ari Atoll dive sites with strong visibility, coral gardens, and access to some of the best-known reef spots near Thoddoo.
          - generic [ref=e317]:
            - generic [ref=e318]:
              - paragraph [ref=e319]: From $50 / dive
              - paragraph [ref=e320]: Half / Full Day
            - generic [ref=e321]: Year-Round
        - generic [ref=e322]:
          - img [ref=e324]
          - heading "Island Hopping" [level=3] [ref=e328]
          - paragraph [ref=e330]: Visit nearby sandbanks, local communities, and uninhabited islands by speedboat for a broader view of the atoll.
          - generic [ref=e331]:
            - generic [ref=e332]:
              - paragraph [ref=e333]: From $60
              - paragraph [ref=e334]: Full Day
            - generic [ref=e335]: Year-Round
        - generic [ref=e336]:
          - img [ref=e338]
          - heading "Fishing & BBQ" [level=3] [ref=e342]
          - paragraph [ref=e344]: "A classic Maldivian evening outing: hand-line fishing followed by a beachside meal built around your catch."
          - generic [ref=e345]:
            - generic [ref=e346]:
              - paragraph [ref=e347]: From $35
              - paragraph [ref=e348]: 2–3 Hours
            - generic [ref=e349]: Year-Round
        - generic [ref=e350]:
          - img [ref=e352]
          - heading "Watermelon Farm Tour" [level=3] [ref=e358]
          - paragraph [ref=e360]: Discover why Thoddoo is famous across the Maldives for its fruit farms and agricultural plots — a uniquely local experience.
          - generic [ref=e361]:
            - generic [ref=e362]:
              - paragraph [ref=e363]: Local Guide
              - paragraph [ref=e364]: 1.5 Hours
            - generic [ref=e365]: Year-Round
      - link "Book an Excursion" [ref=e368] [cursor=pointer]:
        - /url: "#contact"
    - generic [ref=e371]:
      - generic [ref=e373]: "05"
      - generic [ref=e375]:
        - heading "The Pavilion In Frame" [level=2] [ref=e376]:
          - text: The Pavilion
          - emphasis [ref=e377]: In Frame
        - link "Follow @sunny.pavilion →" [ref=e378] [cursor=pointer]:
          - /url: https://www.instagram.com/sunny.pavilion
          - text: Follow @sunny.pavilion
          - generic [ref=e379]: →
      - generic [ref=e380]:
        - generic [ref=e381]:
          - img "Sunny Pavilion — property exterior" [ref=e382]
          - generic [ref=e384]: Sunny Pavilion — property exterior
        - generic [ref=e385]:
          - img "Sunny Pavilion — room interior" [ref=e386]
          - generic [ref=e388]: Sunny Pavilion — room interior
        - generic [ref=e389]:
          - img "Sunny Pavilion — guestroom" [ref=e390]
          - generic [ref=e392]: Sunny Pavilion — guestroom
        - generic [ref=e393]:
          - img "Sunny Pavilion — room amenities" [ref=e394]
          - generic [ref=e396]: Sunny Pavilion — room amenities
        - generic [ref=e397]:
          - img "Sunny Pavilion — balcony & garden" [ref=e398]
          - generic [ref=e400]: Sunny Pavilion — balcony & garden
        - generic [ref=e401]:
          - img "Sunny Pavilion — suite interior" [ref=e402]
          - generic [ref=e404]: Sunny Pavilion — suite interior
        - generic [ref=e405]:
          - img "Thoddoo beach at golden hour" [ref=e406]
          - generic [ref=e408]: Thoddoo beach at golden hour
        - generic [ref=e409]:
          - img "Snorkeling in crystal-clear Maldivian waters" [ref=e410]
          - generic [ref=e412]: Snorkeling in crystal-clear Maldivian waters
        - generic [ref=e413]:
          - img "Thoddoo turquoise lagoon" [ref=e414]
          - generic [ref=e416]: Thoddoo turquoise lagoon
      - paragraph [ref=e418]: "Tag us in your Thoddoo memories · #SunnyPavilion"
    - generic [ref=e420]:
      - generic [ref=e421]:
        - generic [ref=e423]: "06"
        - heading "Plan Your Escape" [level=2] [ref=e425]:
          - text: Plan Your
          - emphasis [ref=e426]: Escape
        - paragraph [ref=e427]: Complete the form and our team will respond within 24 hours with availability and pricing.
        - generic [ref=e428]:
          - generic [ref=e429]:
            - generic [ref=e430]:
              - generic [ref=e431]: Full Name
              - textbox [ref=e432]
            - generic [ref=e433]:
              - generic [ref=e434]: Email Address
              - textbox [ref=e435]
          - generic [ref=e436]:
            - generic [ref=e437]:
              - generic [ref=e438]: Check-in
              - textbox [ref=e439]
            - generic [ref=e440]:
              - generic [ref=e441]: Check-out
              - textbox [ref=e442]
          - generic [ref=e443]:
            - generic [ref=e444]: Select Room Type
            - generic [ref=e445]:
              - button "Capsule Room With Balcony Capsule Room With Balcony From $150 / night" [ref=e446]:
                - img "Capsule Room With Balcony" [ref=e448]
                - generic [ref=e449]:
                  - paragraph [ref=e450]: Capsule Room With Balcony
                  - paragraph [ref=e451]: From $150 / night
              - button "Capsule Room Capsule Room From $150 / night" [ref=e452]:
                - img "Capsule Room" [ref=e454]
                - generic [ref=e455]:
                  - paragraph [ref=e456]: Capsule Room
                  - paragraph [ref=e457]: From $150 / night
          - generic [ref=e458]:
            - generic [ref=e459]: No. of Guests
            - spinbutton [ref=e460]
          - generic [ref=e461]:
            - generic [ref=e462]: Message / Special Requests
            - textbox "Arrival details, dietary requirements, excursion requests…" [ref=e463]
          - button "Send Enquiry" [ref=e464]
      - generic [ref=e465]:
        - generic [ref=e466]:
          - heading "Get in Touch" [level=3] [ref=e467]
          - generic [ref=e468]:
            - generic [ref=e469]:
              - paragraph [ref=e470]: Address
              - paragraph [ref=e471]: Noovilu, Kalaafanu Hingun
              - paragraph [ref=e472]: Thoddoo Island, North Ari Atoll
              - paragraph [ref=e473]: Republic of Maldives
            - generic [ref=e474]:
              - paragraph [ref=e475]: Email
              - paragraph [ref=e476]: reservations@sunnypavilion.com
            - generic [ref=e477]:
              - paragraph [ref=e478]: Phone & WhatsApp
              - paragraph [ref=e479]: +960 777 9853
            - generic [ref=e480]:
              - paragraph [ref=e481]: Restaurant Hours
              - paragraph [ref=e482]: Breakfast 6:30 – 9:00 AM
              - paragraph [ref=e483]: Lunch & Dinner 12:00 – 10:00 PM
        - generic [ref=e484]:
          - paragraph [ref=e485]: Check-in & Check-out
          - generic [ref=e486]:
            - generic [ref=e487]:
              - generic [ref=e488]: 2:00 PM
              - generic [ref=e489]: Check-in
            - generic [ref=e490]:
              - generic [ref=e491]: 12:00 PM
              - generic [ref=e492]: Check-out
          - paragraph [ref=e494]: Speedboat transfers from Malé International Airport — approx. 1h 20min, around $35–50 pp. Arrange at booking.
          - generic [ref=e495]:
            - link "Instagram" [ref=e496] [cursor=pointer]:
              - /url: https://www.instagram.com/sunny.pavilion
            - generic [ref=e497]: ·
            - link "Facebook" [ref=e498] [cursor=pointer]:
              - /url: https://www.facebook.com/p/Sunny-Pavilion-61576721646477/
  - contentinfo [ref=e499]:
    - generic [ref=e500]:
      - generic [ref=e501]:
        - generic [ref=e502]:
          - img "Sunny Pavilion" [ref=e503]
          - generic [ref=e504]:
            - paragraph [ref=e505]: Sunny Pavilion
            - paragraph [ref=e506]: Modern Comfort in the Heart of Thoddoo
        - navigation [ref=e507]:
          - link "Rooms" [ref=e508] [cursor=pointer]:
            - /url: /rooms
          - link "Restaurant" [ref=e509] [cursor=pointer]:
            - /url: /restaurant
          - link "Excursions" [ref=e510] [cursor=pointer]:
            - /url: /excursions
          - link "Gallery" [ref=e511] [cursor=pointer]:
            - /url: /#gallery
          - link "About" [ref=e512] [cursor=pointer]:
            - /url: /#about
          - link "Contact" [ref=e513] [cursor=pointer]:
            - /url: /#contact
        - generic [ref=e514]:
          - link "Instagram" [ref=e515] [cursor=pointer]:
            - /url: https://www.instagram.com/sunny.pavilion
          - generic [ref=e516]: ·
          - link "Facebook" [ref=e517] [cursor=pointer]:
            - /url: https://www.facebook.com/p/Sunny-Pavilion-61576721646477/
      - generic [ref=e519]:
        - paragraph [ref=e520]: © 2025 Sunny Pavilion. All rights reserved.
        - generic [ref=e521]:
          - link "reservations@sunnypavilion.com" [ref=e522] [cursor=pointer]:
            - /url: mailto:reservations@sunnypavilion.com
          - generic [ref=e523]: ·
          - link "+960 777 9853" [ref=e524] [cursor=pointer]:
            - /url: tel:+9607779853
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
> 41 |     await expect(page.getByRole("link", { name: /instagram/i })).toBeVisible();
     |                                                                  ^ Error: expect(locator).toBeVisible() failed
  42 |     await expect(page.getByRole("link", { name: /facebook/i })).toBeVisible();
  43 |   });
  44 | });
  45 | 
  46 | test.describe("Root redirect", () => {
  47 |   test("/ redirects to a locale-prefixed route", async ({ page }) => {
  48 |     await page.goto("/");
  49 |     await page.waitForURL(/\/(en|de|ru|es|zh)/, { timeout: 8000 });
  50 |     await expect(page).toHaveURL(/\/(en|de|ru|es|zh)/);
  51 |   });
  52 | });
  53 | 
```