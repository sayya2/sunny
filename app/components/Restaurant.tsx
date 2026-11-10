"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Restaurant() {
  const t = useTranslations("restaurant");

  const menu = [
    {
      category: t("menu.breakfast.category"),
      time: t("menu.breakfast.time"),
      items: [
        t("menu.breakfast.item0"),
        t("menu.breakfast.item1"),
        t("menu.breakfast.item2"),
        t("menu.breakfast.item3"),
        t("menu.breakfast.item4"),
      ],
    },
    {
      category: t("menu.maldivian.category"),
      time: t("menu.maldivian.time"),
      items: [
        t("menu.maldivian.item0"),
        t("menu.maldivian.item1"),
        t("menu.maldivian.item2"),
        t("menu.maldivian.item3"),
        t("menu.maldivian.item4"),
      ],
    },
    {
      category: t("menu.international.category"),
      time: t("menu.international.time"),
      items: [
        t("menu.international.item0"),
        t("menu.international.item1"),
        t("menu.international.item2"),
        t("menu.international.item3"),
        t("menu.international.item4"),
      ],
    },
  ];

  const tags = [t("tag0"), t("tag1"), t("tag2"), t("tag3")];

  return (
    <section id="restaurant" className="relative overflow-hidden bg-page py-32">
      {/* Decorative rings */}
      <div className="pointer-events-none absolute -right-48 -top-48 h-[700px] w-[700px] rounded-full border border-amber/10" />
      <div className="pointer-events-none absolute -right-28 -top-28 h-[480px] w-[480px] rounded-full border border-amber/10" />

      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div className="flex items-center gap-4 mb-5">
          <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">03</span>
          <div className="h-px w-10 bg-border" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-28 items-start mb-20">
          <div>
            <h2
              className="mb-6 font-display leading-[1.05] text-charcoal"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}
            >
              {t("heading1")}<br />
              <em className="text-amber">{t("heading2")}</em>
            </h2>
            <div className="h-px w-10 bg-amber mb-8" />
            <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">
              {t("p1")}
            </p>
            <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">
              {t("p2")}
            </p>
            <p className="mb-10 text-[18px] leading-9 text-warm-gray font-body font-light">
              {t("p3")}
            </p>

            {/* Dietary & policy tags */}
            <div className="flex flex-wrap gap-3">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-border px-3.5 py-2 text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative h-72 overflow-hidden border border-border bg-cream md:h-auto md:min-h-[340px]">
            <Image
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80"
              alt={t("imgAlt")}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-white/10" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/52 to-transparent px-6 pb-5 pt-10">
              <p className="text-[14px] tracking-[0.14em] uppercase font-body text-white/80">{t("imgLabel")}</p>
              <p className="font-display text-lg italic text-white">{t("imgSub")}</p>
            </div>
          </div>
        </div>

        {/* Menu grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {menu.map((m) => (
            <div
              key={m.category}
              className="group border border-border bg-white p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="mb-1 font-display text-[1.5rem] text-charcoal">{m.category}</h3>
              <p className="mb-6 text-[14px] tracking-[0.1em] uppercase font-body text-amber">{m.time}</p>
              <div className="h-px w-8 bg-amber mb-6" />
              <ul className="space-y-3">
                {m.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[17px] leading-8 text-warm-gray font-body font-light">
                    <span className="text-amber mt-0.5 text-xs shrink-0">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray/45">
          {t("menuNote")}
        </p>
      </div>
    </section>
  );
}
