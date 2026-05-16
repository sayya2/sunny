const excursions = [
  {
    icon: "◉",
    title: "Manta Ray Snorkeling",
    description:
      "Glide alongside majestic manta rays at Thoddoo's legendary Manta Point — an unmissable open-water encounter in the North Ari Atoll.",
    duration: "3 Hours",
    price: "From $50",
    season: "May – Nov",
  },
  {
    icon: "◎",
    title: "Turtle Safari",
    description:
      "Year-round turtle sightings along Thoddoo's reef. Snorkel in crystal-clear lagoon waters alongside graceful green sea turtles.",
    duration: "2.5 Hours",
    price: "From $25",
    season: "Year-Round",
  },
  {
    icon: "▲",
    title: "Scuba Diving",
    description:
      "10+ named dive sites including Thoddoo Thila, Maldive Victory wreck, and vibrant coral gardens. 30m+ visibility year-round.",
    duration: "Half / Full Day",
    price: "From $50 / dive",
    season: "Year-Round",
  },
  {
    icon: "◈",
    title: "Island Hopping",
    description:
      "Explore uninhabited sandbanks, local villages, and the pristine islands of the North Ari Atoll by private speedboat.",
    duration: "Full Day",
    price: "From $60",
    season: "Year-Round",
  },
  {
    icon: "◐",
    title: "Fishing & BBQ",
    description:
      "Traditional Maldivian hand-line fishing at dusk, followed by a beachside BBQ of your fresh catch — a true local experience.",
    duration: "2–3 Hours",
    price: "From $35",
    season: "Year-Round",
  },
  {
    icon: "◑",
    title: "Sunset Cruise",
    description:
      "Drift across the Indian Ocean as the sky turns amber and gold. Watch for dolphins along the way on this classic Maldivian sunset trip.",
    duration: "1.5 Hours",
    price: "From $40",
    season: "Year-Round",
  },
  {
    icon: "◒",
    title: "Dolphin Cruise",
    description:
      "Spot spinner and bottlenose dolphins in their natural habitat on a dedicated morning dolphin-watching cruise around the atoll.",
    duration: "2 Hours",
    price: "From $40",
    season: "Year-Round",
  },
  {
    icon: "◓",
    title: "Water Sports",
    description:
      "Paddleboarding, kayaking, and jet-skiing from the beach. Perfect for an active morning before a leisurely afternoon in the lagoon.",
    duration: "Flexible",
    price: "On Request",
    season: "Seasonal",
  },
  {
    icon: "❋",
    title: "Watermelon Farm Tour",
    description:
      "Discover Thoddoo's legendary farmlands — source of 80% of the Maldives' watermelons. A uniquely local, immersive island experience.",
    duration: "1.5 Hours",
    price: "Local Guide",
    season: "Year-Round",
  },
];

export default function Excursions() {
  return (
    <section id="excursions" className="py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div className="flex items-center gap-4 mb-5">
          <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">04</span>
          <div className="h-px w-10 bg-warm-gray/25" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <h2
            className="font-display text-charcoal leading-[1.05]"
            style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}
          >
            Island<br />
            <em>Excursions</em>
          </h2>
          <p className="max-w-sm text-[18px] leading-8 text-warm-gray font-body font-light">
            Curated adventures in the waters and landscapes of Thoddoo and the
            North Ari Atoll — all arrangeable at the front desk.
          </p>
        </div>

        {/* 3-column grid */}
        <div className="grid md:grid-cols-3 border-l border-t border-warm-gray/20">
          {excursions.map((ex) => (
            <div
              key={ex.title}
              className="p-8 md:p-10 border-r border-b border-warm-gray/20 group hover:bg-sand transition-colors duration-300"
            >
              <span className="font-display text-amber text-2xl block mb-5">{ex.icon}</span>
              <h3 className="font-display text-charcoal text-[1.35rem] mb-2">{ex.title}</h3>
              <div className="h-px w-6 bg-amber mb-5" />
              <p className="mb-7 text-[18px] leading-8 text-warm-gray font-body font-light">{ex.description}</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-display text-amber text-xl leading-none mb-1">{ex.price}</p>
                  <p className="text-warm-gray text-[14px] tracking-[0.1em] uppercase font-body">{ex.duration}</p>
                </div>
                <span className="border border-warm-gray/20 px-2.5 py-1 text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray/50">
                  {ex.season}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex items-center gap-6">
          <div className="h-px flex-1 bg-warm-gray/20" />
          <a
            href="#contact"
            className="whitespace-nowrap border border-amber px-8 py-3.5 text-[15px] tracking-[0.14em] uppercase font-body text-amber transition-all duration-300 hover:bg-amber hover:text-white"
          >
            Book an Excursion
          </a>
          <div className="h-px flex-1 bg-warm-gray/20" />
        </div>
      </div>
    </section>
  );
}
