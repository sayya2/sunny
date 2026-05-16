import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-28 items-center">

          {/* ── Left: Text ─────────────────────────────── */}
          <div>
            <div className="flex items-center gap-4 mb-12">
              <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">01</span>
              <div className="h-px flex-1 bg-warm-gray/25" />
              <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">Our Story</span>
            </div>

            <h2
              className="font-display text-charcoal leading-[1.05] mb-8"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}
            >
              A Sanctuary<br />
              <em>Beyond Compare</em>
            </h2>

            <div className="h-px w-10 bg-amber mb-8" />

            <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">
              Sunny Pavilion is a newly opened boutique guesthouse on Thoddoo
              Island — one of the Maldives&apos; most distinctive local islands,
              celebrated for producing 80% of the nation&apos;s watermelons and home
              to some of the archipelago&apos;s finest coral reefs.
            </p>
            <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">
              With nine thoughtfully appointed rooms, we offer an intimate,
              unhurried stay: private balconies, curated island cuisine, and
              direct access to Thoddoo&apos;s crystal-clear waters and vibrant marine
              life — all within a safe, walkable island community.
            </p>
            <p className="mb-12 text-[18px] leading-9 text-warm-gray font-body font-light">
              As a local island, Thoddoo is alcohol-free, offering guests an
              authentic, culturally immersive alternative to the standard resort
              experience — ideal for couples, families, and solo travellers who
              want to truly connect with the Maldives.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-warm-gray/20">
              {[
                { num: "9", label: "Rooms & Suites" },
                { num: "30m+", label: "Dive Visibility" },
                { num: "2025", label: "Newly Opened" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-amber text-3xl mb-1">{s.num}</div>
                  <div className="text-warm-gray text-[14px] tracking-[0.1em] uppercase font-body">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Real property images ─────────────── */}
          <div className="relative h-[520px]">
            {/* Amber accent square */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-amber z-0" />

            {/* Main image — real property photo */}
            <div className="absolute top-8 left-0 right-10 bottom-16">
              <Image
                src="https://ak-d.tripcdn.com/images/1ik6112000nm96i9b9F61_R_960_660_R5_D.jpg"
                alt="Sunny Pavilion — property overview"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Secondary image — real property photo */}
            <div className="absolute bottom-0 left-8 w-[52%] h-[240px] border-4 border-cream z-10 shadow-xl">
              <Image
                src="https://ak-d.tripcdn.com/images/0222912000lkc1p4n3CB6_R_960_660_R5_D.jpg"
                alt="Sunny Pavilion room interior"
                fill
                sizes="(max-width: 768px) 55vw, 28vw"
                className="object-cover"
              />
            </div>

            {/* Floating label */}
            <div className="absolute bottom-[220px] right-0 z-20 bg-amber px-5 py-3">
              <p className="text-white text-[14px] tracking-[0.14em] uppercase font-body">Opened 2025</p>
              <p className="font-display text-lg italic text-white">Thoddoo Island</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
