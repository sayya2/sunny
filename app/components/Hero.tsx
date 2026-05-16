import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[760px] overflow-hidden pt-24 md:min-h-[820px]">
      {/* Background */}
      <Image
        src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1800&q=85"
        alt="Thoddoo Island, Maldives — turquoise waters and pristine beach"
        fill
        sizes="100vw"
        className="object-cover object-center"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/20 via-white/0 to-charcoal/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/28 via-transparent to-white/10" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[760px] max-w-7xl items-end px-6 pb-12 md:px-10 md:pb-16">
        <div className="anim-fade-up max-w-[38rem] bg-white/88 p-8 shadow-[0_24px_80px_rgba(28,24,20,0.16)] backdrop-blur-sm md:p-10">
          <p
            className="mb-5 text-[15px] tracking-[0.14em] uppercase text-warm-gray"
            style={{ animationDelay: "0.05s" }}
          >
            North Ari Atoll · Republic of Maldives
          </p>

          <h1
            className="font-display leading-[0.94] text-charcoal"
            style={{
              fontSize: "clamp(3.3rem, 8vw, 6.3rem)",
              animationDelay: "0.15s",
            }}
          >
            An easy island stay,
            <br />
            <em className="text-amber">steps from</em>
            <br />
            Thoddoo&apos;s blue water.
          </h1>

          <div className="mt-6 h-px w-14 bg-amber anim-line" style={{ animationDelay: "0.3s" }} />
          <p
            className="mt-6 max-w-xl text-[19px] leading-9 text-charcoal/72 font-body font-light"
            style={{ animationDelay: "0.45s" }}
          >
            Sunny Pavilion brings together nine comfortable rooms, a guest-friendly
            restaurant, and front-desk arranged excursions for travelers who want a
            clean, calm base on one of the Maldives&apos; most loved local islands.
          </p>

          <div
            className="mt-8 flex flex-wrap gap-4"
            style={{ animationDelay: "0.6s" }}
          >
            <a
              href="#contact"
              className="rounded-full bg-amber px-7 py-3.5 text-[15px] tracking-[0.14em] uppercase font-body text-white transition-colors duration-300 hover:bg-amber-warm"
            >
              Check Availability
            </a>
            <a
              href="#rooms"
              className="rounded-full border border-border bg-white/70 px-7 py-3.5 text-[15px] tracking-[0.14em] uppercase font-body text-charcoal transition-colors duration-300 hover:border-amber hover:text-amber"
            >
              Explore Rooms
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 anim-fade-in"
        style={{ animationDelay: "1.2s" }}
      >
        <span className="text-white/60 text-[14px] tracking-[0.14em] uppercase font-body">
          Scroll
        </span>
        <div className="scroll-bounce w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>

      {/* Bottom-right stats strip */}
      <div className="absolute bottom-0 right-0 hidden lg:flex">
        <div className="flex gap-10 border border-white/45 bg-white/80 px-10 py-5 backdrop-blur-sm">
          {[
            { num: "9", label: "Boutique Rooms" },
            { num: "10+", label: "Dive Sites" },
            { num: "30m+", label: "Visibility" },
            { num: "67km", label: "From Malé" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-amber text-2xl leading-none mb-1">
                {s.num}
              </div>
              <div className="text-charcoal/55 text-[14px] tracking-[0.1em] uppercase font-body">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
