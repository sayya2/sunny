import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";

export const metadata: Metadata = {
  title: "Smart Capsule Rooms | Sunny Pavilion · Thoddoo, Maldives",
  description:
    "Nine private prefab capsule rooms in a garden compound. Automated curtains, voice controls, in-room projector, and private bathrooms — modern comfort on Thoddoo Island.",
};

const smartFeatureIcons = ["◎", "◈", "◐", "▲", "◉", "❋", "◑", "◻"];

export default async function RoomsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const _msgs = (await import(`../../../messages/${locale}.json`)).default as Record<string, Record<string, string>>;
  const t = (key: string, params?: Record<string, string>): string => {
    const parts = key.split('.');
    let val: unknown = _msgs["roomsPage"];
    for (const p of parts) val = (val as Record<string, unknown>)?.[p];
    let result = String(val ?? key);
    if (params) Object.entries(params).forEach(([k, v]) => { result = result.replace('{' + k + '}', v); });
    return result;
  };

  const rooms = [
    {
      type: t("withBalcony.type"),
      bookingLabel: t("withBalcony.bookingLabel"),
      tagline: t("withBalcony.tagline"),
      description: t("withBalcony.description"),
      priceLow: t("price"),
      size: t("size"),
      bed: t("bed"),
      image: "https://ak-d.tripcdn.com/images/0223m12000lkc2fjc970A_R_960_660_R5_D.jpg",
      features: [t("withBalcony.feat0"), t("withBalcony.feat1"), t("withBalcony.feat2"), t("withBalcony.feat3"), t("withBalcony.feat4")],
    },
    {
      type: t("standard.type"),
      bookingLabel: t("standard.bookingLabel"),
      tagline: t("standard.tagline"),
      description: t("standard.description"),
      priceLow: t("price"),
      size: t("size"),
      bed: t("bed"),
      image: "https://ak-d.tripcdn.com/images/1z64e12000lkqks7c7921_R_960_660_R5_D.png",
      features: [t("standard.feat0"), t("standard.feat1"), t("standard.feat2"), t("standard.feat3"), t("standard.feat4")],
    },
  ];

  const smartFeatures = smartFeatureIcons.map((icon, i) => ({
    icon,
    title: t(`feat${i}Title` as Parameters<typeof t>[0]),
    desc: t(`feat${i}Desc` as Parameters<typeof t>[0]),
  }));

  return (
    <main>
      {/* Page hero */}
      <section className="relative h-[55vh] min-h-[420px] overflow-hidden pt-[72px]">
        <Image
          src="https://ak-d.tripcdn.com/images/0222912000lkc1p4n3CB6_R_960_660_R5_D.jpg"
          alt={t("heroImgAlt")}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
        <div className="relative z-10 flex h-full flex-col justify-end px-8 pb-14 md:px-16">
          <p className="mb-3 text-[12px] tracking-[0.24em] uppercase font-body text-white/60">
            {t("breadcrumb")}
          </p>
          <h1 className="font-display leading-[1.0] text-white" style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}>
            {t("heroHeading1")}<br /><em className="text-amber-light">{t("heroHeading2")}</em>
          </h1>
        </div>
      </section>

      {/* The compound concept */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid gap-16 md:grid-cols-2 lg:gap-28 items-center">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <span className="text-[12px] tracking-[0.22em] uppercase font-body text-warm-gray">{t("conceptLabel")}</span>
                <div className="h-px flex-1 bg-warm-gray/20" />
              </div>
              <h2 className="mb-8 font-display leading-[1.05] text-charcoal" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                {t("conceptHeading1")}<br /><em>{t("conceptHeading2")}</em>
              </h2>
              <div className="mb-8 h-px w-10 bg-amber" />
              <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">
                {t("conceptP1")}
              </p>
              <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">
                {t("conceptP2")}
              </p>
              <p className="text-[18px] leading-9 text-warm-gray font-body font-light">
                {t("conceptP3")}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src="https://ak-d.tripcdn.com/images/1ik6112000nm96i9b9F61_R_960_660_R5_D.jpg"
                  alt={t("compoundImgAlt")}
                  fill sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-64 mt-8 overflow-hidden">
                <Image
                  src="https://ak-d.tripcdn.com/images/0220112000lkc1wtg54B0_R_960_660_R5_D.jpg"
                  alt={t("balconyImgAlt")}
                  fill sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart features */}
      <section className="bg-page py-24">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="mb-14">
            <div className="mb-5 flex items-center gap-4">
              <div className="h-px w-8 bg-amber" />
              <span className="text-[12px] tracking-[0.22em] uppercase font-body text-warm-gray">{t("insideLabel")}</span>
            </div>
            <h2 className="font-display leading-[1.05] text-charcoal" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              {t("smartHeading1")}<br /><em>{t("smartHeading2")}</em>
            </h2>
          </div>
          <div className="grid gap-px bg-border sm:grid-cols-2 md:grid-cols-4">
            {smartFeatures.map((f) => (
              <div key={f.title} className="bg-white p-8 transition-colors hover:bg-cream">
                <span className="mb-5 block font-display text-2xl text-amber">{f.icon}</span>
                <h3 className="mb-2 font-display text-[1.1rem] text-charcoal">{f.title}</h3>
                <div className="mb-4 h-px w-5 bg-amber/50" />
                <p className="text-[15px] leading-7 text-warm-gray font-body font-light">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room types */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="mb-14">
            <div className="mb-5 flex items-center gap-4">
              <div className="h-px w-8 bg-amber" />
              <span className="text-[12px] tracking-[0.22em] uppercase font-body text-warm-gray">{t("typesLabel")}</span>
            </div>
            <h2 className="font-display leading-[1.05] text-charcoal" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              {t("typesHeading1")}<br /><em>{t("typesHeading2")}</em>
            </h2>
            <p className="mt-4 max-w-lg text-[18px] leading-8 text-warm-gray font-body font-light">
              {t("typesIntro")}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {rooms.map((room) => (
              <article key={room.type} className="group overflow-hidden bg-white border border-border transition-shadow duration-500 hover:shadow-lg">
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.type}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-charcoal/15 transition-colors duration-500 group-hover:bg-charcoal/5" />
                  <div className="absolute top-4 right-4 bg-amber px-3 py-1.5 text-[10px] tracking-widest uppercase font-body text-white">
                    {t("fromPrice", { price: room.priceLow })}
                  </div>
                </div>
                <div className="p-8 md:p-10">
                  <p className="mb-1 text-[11px] tracking-[0.2em] uppercase font-body text-amber">{room.tagline}</p>
                  <h3 className="mb-1 font-display text-[1.6rem] text-charcoal">{room.type}</h3>
                  <p className="mb-1 text-[13px] tracking-[0.1em] uppercase font-body text-warm-gray/60">{room.bookingLabel}</p>
                  <div className="mb-5 mt-4 h-px w-8 bg-amber" />
                  <p className="mb-4 text-[17px] leading-8 text-warm-gray font-body font-light">{room.description}</p>
                  <div className="mb-4 flex gap-6 text-[13px] tracking-[0.08em] uppercase font-body text-warm-gray">
                    <span>{room.size}</span>
                    <span>·</span>
                    <span>{room.bed}</span>
                  </div>
                  <div className="mb-6 flex flex-wrap gap-2">
                    {room.features.map((f) => (
                      <span key={f} className="border border-border px-2.5 py-1 text-[12px] tracking-[0.06em] uppercase font-body text-warm-gray">
                        {f}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 border-b border-amber pb-px text-[15px] tracking-[0.14em] uppercase font-body text-amber transition-colors hover:border-amber-warm hover:text-amber-warm"
                  >
                    {t("checkAvailability")} <span className="text-base leading-none">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="bg-amber py-20">
        <div className="max-w-7xl mx-auto px-8 md:px-16 text-center">
          <p className="mb-3 text-[12px] tracking-[0.24em] uppercase font-body text-white/60">{t("ctaLabel")}</p>
          <h2 className="mb-8 font-display text-white" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>
            <em>{t("ctaHeading")}</em>
          </h2>
          <Link
            href="/#contact"
            className="inline-block rounded-full border-2 border-white px-10 py-4 text-[15px] tracking-[0.14em] uppercase font-body text-white transition-colors hover:bg-white hover:text-amber"
          >
            {t("checkAvailability")}
          </Link>
        </div>
      </section>
    </main>
  );
}
