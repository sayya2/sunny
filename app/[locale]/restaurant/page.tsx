import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";

export const metadata: Metadata = {
  title: "Garden Restaurant & Menu | Sunny Pavilion · Thoddoo, Maldives",
  description:
    "Complimentary breakfast daily. Maldivian specialties, fresh reef fish, international cuisine — served in the garden terrace. Open 6:30 AM to 10:00 PM.",
};

export default async function RestaurantPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const _msgs = (await import(`../../../messages/${locale}.json`)).default as Record<string, Record<string, string>>;
  const t = (key: string, params?: Record<string, string>): string => {
    const parts = key.split('.');
    let val: unknown = _msgs["restaurantPage"];
    for (const p of parts) val = (val as Record<string, unknown>)?.[p];
    let result = String(val ?? key);
    if (params) Object.entries(params).forEach(([k, v]) => { result = result.replace('{' + k + '}', v); });
    return result;
  };

  const menuSections = [
    {
      category: t("breakfast.category"),
      note: t("breakfast.time"),
      items: [
        { name: t("breakfast.item0Title"), desc: t("breakfast.item0Desc") },
        { name: t("breakfast.item1Title"), desc: t("breakfast.item1Desc") },
        { name: t("breakfast.item2Title"), desc: t("breakfast.item2Desc") },
        { name: t("breakfast.item3Title"), desc: t("breakfast.item3Desc") },
        { name: t("breakfast.item4Title"), desc: t("breakfast.item4Desc") },
        { name: t("breakfast.item5Title"), desc: t("breakfast.item5Desc") },
      ],
    },
    {
      category: t("maldivian.category"),
      note: t("maldivian.time"),
      items: [
        { name: t("maldivian.item0Title"), desc: t("maldivian.item0Desc") },
        { name: t("maldivian.item1Title"), desc: t("maldivian.item1Desc") },
        { name: t("maldivian.item2Title"), desc: t("maldivian.item2Desc") },
        { name: t("maldivian.item3Title"), desc: t("maldivian.item3Desc") },
        { name: t("maldivian.item4Title"), desc: t("maldivian.item4Desc") },
        { name: t("maldivian.item5Title"), desc: t("maldivian.item5Desc") },
      ],
    },
    {
      category: t("international.category"),
      note: "",
      items: [
        { name: t("international.item0Title"), desc: t("international.item0Desc") },
        { name: t("international.item1Title"), desc: t("international.item1Desc") },
        { name: t("international.item2Title"), desc: t("international.item2Desc") },
        { name: t("international.item3Title"), desc: t("international.item3Desc") },
        { name: t("international.item4Title"), desc: t("international.item4Desc") },
        { name: t("international.item5Title"), desc: t("international.item5Desc") },
      ],
    },
    {
      category: t("drinks.category"),
      note: t("drinks.time"),
      items: [
        { name: t("drinks.item0Title"), desc: t("drinks.item0Desc") },
        { name: t("drinks.item1Title"), desc: t("drinks.item1Desc") },
        { name: t("drinks.item2Title"), desc: t("drinks.item2Desc") },
        { name: t("drinks.item3Title"), desc: t("drinks.item3Desc") },
        { name: t("drinks.item4Title"), desc: t("drinks.item4Desc") },
        { name: t("drinks.item5Title"), desc: t("drinks.item5Desc") },
      ],
    },
  ];

  const tags = [t("tag0"), t("tag1"), t("tag2"), t("tag3")];

  const stats = [
    { val: t("stat0Value"), label: t("stat0Label") },
    { val: t("stat1Value"), label: t("stat1Label") },
    { val: t("stat2Value"), label: t("stat2Label") },
  ];

  return (
    <main>
      {/* Page hero */}
      <section className="relative h-[60vh] min-h-[440px] overflow-hidden pt-[72px]">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=80"
          alt={t("heroImgAlt")}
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

      {/* Intro */}
      <section className="bg-page py-24">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid gap-16 md:grid-cols-2 lg:gap-28 items-start">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="h-px w-8 bg-amber" />
                <span className="text-[12px] tracking-[0.22em] uppercase font-body text-warm-gray">{t("philosophyLabel")}</span>
              </div>
              <h2 className="mb-8 font-display leading-[1.05] text-charcoal" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                {t("philosophyHeading1")}<br /><em>{t("philosophyHeading2")}</em>
              </h2>
              <div className="mb-8 h-px w-10 bg-amber" />
              <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">
                {t("p1")}
              </p>
              <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">
                {t("p2")}
              </p>
              <p className="mb-10 text-[18px] leading-9 text-warm-gray font-body font-light">
                {t("p3")}
              </p>

              <div className="flex flex-wrap gap-3">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border px-3.5 py-2 text-[13px] tracking-[0.1em] uppercase font-body text-warm-gray"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative h-64 overflow-hidden border border-border">
                <Image
                  src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=900&q=80"
                  alt={t("islandImgAlt")}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-4 border-t border-border pt-4">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-display text-xl text-amber">{s.val}</div>
                    <div className="mt-1 text-[11px] tracking-[0.1em] uppercase font-body text-warm-gray/70">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full menu */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="mb-14">
            <div className="mb-5 flex items-center gap-4">
              <div className="h-px w-8 bg-amber" />
              <span className="text-[12px] tracking-[0.22em] uppercase font-body text-warm-gray">{t("menuLabel")}</span>
            </div>
            <h2 className="font-display leading-[1.05] text-charcoal" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              {t("menuHeading")}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {menuSections.map((section) => (
              <div key={section.category} className="bg-white border border-border p-8 md:p-10">
                <h3 className="mb-1 font-display text-[1.5rem] text-charcoal">{section.category}</h3>
                {section.note && (
                  <p className="mb-6 text-[13px] tracking-[0.1em] uppercase font-body text-amber">{section.note}</p>
                )}
                <div className="mb-6 h-px w-8 bg-amber" />
                <ul className="space-y-5">
                  {section.items.map((item) => (
                    <li key={item.name} className="border-b border-border/60 pb-5 last:border-0 last:pb-0">
                      <p className="mb-1 font-body font-medium text-charcoal text-[16px]">{item.name}</p>
                      <p className="text-[15px] leading-7 text-warm-gray font-body font-light">{item.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-[13px] tracking-[0.1em] uppercase font-body text-warm-gray/40">
            {t("menuNote")}
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-amber py-20">
        <div className="max-w-7xl mx-auto px-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="mb-2 text-[12px] tracking-[0.24em] uppercase font-body text-white/60">{t("ctaLabel")}</p>
            <h2 className="font-display text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              <em>{t("ctaHeading")}</em>
            </h2>
          </div>
          <Link
            href="/#contact"
            className="shrink-0 rounded-full border-2 border-white px-10 py-4 text-[15px] tracking-[0.14em] uppercase font-body text-white transition-colors hover:bg-white hover:text-amber"
          >
            Check Availability
          </Link>
        </div>
      </section>
    </main>
  );
}
