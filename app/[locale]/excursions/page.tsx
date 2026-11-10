import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";

export const metadata: Metadata = {
  title: "Island Excursions & Island Life | Sunny Pavilion · Thoddoo, Maldives",
  description:
    "Manta ray snorkeling at Manta Point, turtle safaris, scuba diving at Maaya Thila, island hopping, sunset fishing, and Thoddoo's legendary farm tours — all arranged from the front desk.",
};

export default async function ExcursionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const _msgs = (await import(`../../../messages/${locale}.json`)).default as Record<string, Record<string, string>>;
  const t = (key: string, params?: Record<string, string>): string => {
    const parts = key.split('.');
    let val: unknown = _msgs["excursionsPage"];
    for (const p of parts) val = (val as Record<string, unknown>)?.[p];
    let result = String(val ?? key);
    if (params) Object.entries(params).forEach(([k, v]) => { result = result.replace('{' + k + '}', v); });
    return result;
  };

  const excursions = [
    {
      icon: "◉",
      number: "01",
      title: t("manta.title"),
      tagline: t("manta.tagline"),
      description: t("manta.desc"),
      details: [
        { label: t("labelBestSeason"), value: t("manta.season") },
        { label: t("labelDuration"), value: t("manta.duration") },
        { label: t("labelSite"), value: t("manta.site") },
        { label: t("labelFrom"), value: t("manta.price") },
      ],
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=80",
      wildlife: t("manta.wildlife"),
    },
    {
      icon: "◎",
      number: "02",
      title: t("turtle.title"),
      tagline: t("turtle.tagline"),
      description: t("turtle.desc"),
      details: [
        { label: t("labelSeason"), value: t("turtle.season") },
        { label: t("labelDuration"), value: t("turtle.duration") },
        { label: t("labelSite"), value: t("turtle.site") },
        { label: t("labelFrom"), value: t("turtle.price") },
      ],
      image: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=900&q=80",
      wildlife: t("turtle.wildlife"),
    },
    {
      icon: "▲",
      number: "03",
      title: t("scuba.title"),
      tagline: t("scuba.tagline"),
      description: t("scuba.desc"),
      details: [
        { label: t("labelSeason"), value: t("turtle.season") },
        { label: t("labelDuration"), value: t("scuba.duration") },
        { label: t("scuba.keyLabel"), value: t("scuba.sites") },
        { label: t("labelFrom"), value: t("scuba.price") },
      ],
      image: "https://images.unsplash.com/photo-1540202404-1b927e27fa8b?w=900&q=80",
      wildlife: t("scuba.wildlife"),
    },
    {
      icon: "◈",
      number: "04",
      title: t("hopping.title"),
      tagline: t("hopping.tagline"),
      description: t("hopping.desc"),
      details: [
        { label: t("labelSeason"), value: t("turtle.season") },
        { label: t("labelDuration"), value: t("fishing.duration") },
        { label: t("labelStops"), value: t("hopping.stops") },
        { label: t("labelFrom"), value: t("hopping.price") },
      ],
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&q=80",
      wildlife: t("hopping.wildlife"),
    },
    {
      icon: "◐",
      number: "05",
      title: t("fishing.title"),
      tagline: t("fishing.tagline"),
      description: t("fishing.desc"),
      details: [
        { label: t("labelSeason"), value: t("turtle.season") },
        { label: t("labelDuration"), value: t("fishing.duration") },
        { label: t("labelType"), value: t("fishing.type") },
        { label: t("labelFrom"), value: t("fishing.price") },
      ],
      image: "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=900&q=80",
      wildlife: t("fishing.wildlife"),
    },
    {
      icon: "❋",
      number: "06",
      title: t("farm.title"),
      tagline: t("farm.tagline"),
      description: t("farm.desc"),
      details: [
        { label: t("labelSeason"), value: t("turtle.season") },
        { label: t("labelDuration"), value: t("farm.duration") },
        { label: t("labelMode"), value: t("farm.mode") },
        { label: t("labelFrom"), value: t("farm.price") },
      ],
      image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=900&q=80",
      wildlife: t("farm.produce"),
    },
  ];

  const islandFacts = [
    { num: t("stat0Value"), label: t("stat0Label") },
    { num: t("stat1Value"), label: t("stat1Label") },
    { num: t("stat2Value"), label: t("stat2Label") },
    { num: t("stat3Value"), label: t("stat3Label") },
  ];

  const transport = [
    {
      mode: t("speedboatLabel"),
      time: t("speedboatTime"),
      cost: t("speedboatPrice"),
      note: t("speedboatNote"),
    },
    {
      mode: t("ferryLabel"),
      time: t("ferryTime"),
      cost: t("ferryPrice"),
      note: t("ferryNote"),
    },
  ];

  const seasons = [
    { season: t("drySeasonMonths"), tag: t("drySeasonLabel"), desc: t("drySeasonDesc") },
    { season: t("mantaSeasonMonths"), tag: t("mantaSeasonLabel"), desc: t("mantaSeasonDesc") },
    { season: t("turtle.season"), tag: t("turtleLabel"), desc: t("turtleDesc") },
  ];

  return (
    <main>
      {/* Page hero */}
      <section className="relative h-[65vh] min-h-[480px] overflow-hidden pt-[72px]">
        <Image
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1800&q=85"
          alt={t("lagoonImgAlt")}
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/72 via-charcoal/25 to-transparent" />
        <div className="relative z-10 flex h-full flex-col justify-end px-8 pb-14 md:px-16">
          <p className="mb-3 text-[12px] tracking-[0.24em] uppercase font-body text-white/60">
            {t("breadcrumb")}
          </p>
          <h1 className="font-display leading-[1.0] text-white" style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)" }}>
            {t("heading1")}<br /><em className="text-amber-light">{t("heading2")}</em>
          </h1>
        </div>
      </section>

      {/* Island overview */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid gap-16 md:grid-cols-2 lg:gap-28 items-center">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="h-px w-8 bg-amber" />
                <span className="text-[12px] tracking-[0.22em] uppercase font-body text-warm-gray">{t("aboutLabel")}</span>
              </div>
              <h2 className="mb-8 font-display leading-[1.05] text-charcoal" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                {t("islandHeading1")}<br /><em>{t("islandHeading2")}</em>
              </h2>
              <div className="mb-8 h-px w-10 bg-amber" />
              <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">{t("islandP1")}</p>
              <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">{t("islandP2")}</p>
              <p className="text-[18px] leading-9 text-warm-gray font-body font-light">{t("islandP3")}</p>
            </div>

            <div>
              <div className="grid grid-cols-2 gap-px bg-border mb-6">
                {islandFacts.map((f) => (
                  <div key={f.label} className="bg-cream px-8 py-8">
                    <div className="font-display text-3xl text-amber mb-1">{f.num}</div>
                    <div className="text-[12px] tracking-[0.12em] uppercase font-body text-warm-gray/70">{f.label}</div>
                  </div>
                ))}
              </div>
              <div className="relative h-56 overflow-hidden border border-border">
                <Image
                  src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&q=80"
                  alt={t("lagoonImgAlt")}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Excursions */}
      <section className="bg-page py-24">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="mb-14">
            <div className="mb-5 flex items-center gap-4">
              <div className="h-px w-8 bg-amber" />
              <span className="text-[12px] tracking-[0.22em] uppercase font-body text-warm-gray">{t("allExcursionsLabel")}</span>
            </div>
            <h2 className="font-display leading-[1.05] text-charcoal" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              {t("allHeading1")}<br /><em>{t("allHeading2")}</em>
            </h2>
            <p className="mt-4 max-w-lg text-[18px] leading-8 text-warm-gray font-body font-light">
              {t("allIntro")}
            </p>
          </div>

          <div className="space-y-px bg-border">
            {excursions.map((ex, i) => (
              <div key={ex.title} className="grid bg-white md:grid-cols-[1fr_380px]">
                <div className="p-8 md:p-12">
                  <div className="mb-6 flex items-center gap-4">
                    <span className="font-display text-2xl text-amber">{ex.icon}</span>
                    <span className="text-[12px] tracking-[0.2em] uppercase font-body text-warm-gray/60">{ex.number}</span>
                  </div>
                  <p className="mb-1 text-[12px] tracking-[0.2em] uppercase font-body text-amber">{ex.tagline}</p>
                  <h3 className="mb-4 font-display text-[1.8rem] text-charcoal">{ex.title}</h3>
                  <div className="mb-6 h-px w-8 bg-amber" />
                  <p className="mb-8 text-[17px] leading-8 text-warm-gray font-body font-light max-w-xl">{ex.description}</p>

                  <div className="grid grid-cols-2 gap-4 border-t border-border pt-6">
                    {ex.details.map((d) => (
                      <div key={d.label}>
                        <p className="mb-1 text-[11px] tracking-[0.16em] uppercase font-body text-warm-gray/55">{d.label}</p>
                        <p className="text-[15px] font-body text-charcoal">{d.value}</p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 text-[13px] font-body text-warm-gray/50">
                    Wildlife: {ex.wildlife}
                  </p>
                </div>

                <div className="relative h-60 md:h-auto overflow-hidden">
                  <Image
                    src={ex.image}
                    alt={ex.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover"
                  />
                  <div className={`absolute inset-0 ${i % 2 === 0 ? "bg-charcoal/15" : "bg-amber/10"}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Getting here + seasons */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid gap-12 md:grid-cols-2">

            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="h-px w-8 bg-amber" />
                <span className="text-[12px] tracking-[0.22em] uppercase font-body text-warm-gray">{t("gettingHere")}</span>
              </div>
              <h3 className="mb-6 font-display text-[1.8rem] text-charcoal">{t("maleToThoddoo")}</h3>
              <div className="space-y-5">
                {transport.map((tr) => (
                  <div key={tr.mode} className="border border-border bg-white p-6">
                    <p className="mb-1 text-[13px] tracking-[0.14em] uppercase font-body text-amber">{tr.mode}</p>
                    <div className="flex gap-6 mb-2">
                      <span className="font-display text-xl text-charcoal">{tr.time}</span>
                      <span className="font-display text-xl text-warm-gray">·</span>
                      <span className="font-display text-xl text-charcoal">{tr.cost}</span>
                    </div>
                    <p className="text-[15px] leading-7 text-warm-gray font-body font-light">{tr.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="h-px w-8 bg-amber" />
                <span className="text-[12px] tracking-[0.22em] uppercase font-body text-warm-gray">{t("bestTimeLabel")}</span>
              </div>
              <h3 className="mb-6 font-display text-[1.8rem] text-charcoal">{t("whenToLabel")}</h3>
              <div className="space-y-4">
                {seasons.map((s) => (
                  <div key={s.season} className="border-l-2 border-amber pl-5">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-display text-lg text-charcoal">{s.season}</span>
                      <span className="text-[11px] tracking-[0.16em] uppercase font-body text-amber bg-amber/10 px-2 py-0.5">{s.tag}</span>
                    </div>
                    <p className="text-[15px] leading-7 text-warm-gray font-body font-light">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-20">
        <div className="max-w-7xl mx-auto px-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="mb-2 text-[12px] tracking-[0.24em] uppercase font-body text-white/40">{t("bookCtaLabel")}</p>
            <h2 className="font-display text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              {t("bookCtaHeading1")}<br /><em className="text-amber-light">{t("bookCtaHeading2")}</em>
            </h2>
          </div>
          <Link
            href="/#contact"
            className="shrink-0 rounded-full bg-amber px-10 py-4 text-[15px] tracking-[0.14em] uppercase font-body text-white transition-colors hover:bg-amber-warm"
          >
            Check Availability
          </Link>
        </div>
      </section>
    </main>
  );
}
