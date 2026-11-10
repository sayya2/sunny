"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function SectionOverview() {
  const t = useTranslations("overview");

  const sections = [
    {
      number: "01",
      label: t("roomsLabel"),
      title: t("roomsTitle"),
      description: t("roomsDesc"),
      image: "https://ak-d.tripcdn.com/images/1z64e12000lkqks7c7921_R_960_660_R5_D.png",
      href: "/rooms",
      cta: t("roomsCta"),
    },
    {
      number: "02",
      label: t("restaurantLabel"),
      title: t("restaurantTitle"),
      description: t("restaurantDesc"),
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80",
      href: "/restaurant",
      cta: t("restaurantCta"),
    },
    {
      number: "03",
      label: t("excursionsLabel"),
      title: t("excursionsTitle"),
      description: t("excursionsDesc"),
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=80",
      href: "/excursions",
      cta: t("excursionsCta"),
    },
  ];

  return (
    <section className="bg-page py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Slogan header */}
        <div className="mb-16 md:mb-20">
          <div className="mb-5 flex items-center gap-4">
            <div className="h-px w-8 bg-amber" />
            <span className="text-[12px] tracking-[0.22em] uppercase font-body text-warm-gray">
              {t("tagline")}
            </span>
          </div>
          <h2
            className="font-display leading-[1.05] text-charcoal"
            style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)" }}
          >
            {t("heading1")}
            <br />
            <em className="text-amber">{t("heading2")}</em>
          </h2>
        </div>

        {/* Section cards */}
        <div className="grid gap-px bg-border md:grid-cols-3">
          {sections.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group relative flex flex-col bg-white transition-colors duration-300 hover:bg-cream"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-charcoal/20 transition-colors duration-500 group-hover:bg-charcoal/10" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="text-[11px] tracking-[0.2em] uppercase font-body text-white/80">
                    {s.number}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-8">
                <p className="mb-2 text-[11px] tracking-[0.2em] uppercase font-body text-amber">
                  {s.label}
                </p>
                <h3 className="mb-3 font-display text-[1.4rem] text-charcoal leading-tight">
                  {s.title}
                </h3>
                <div className="mb-4 h-px w-6 bg-amber" />
                <p className="mb-6 flex-1 text-[16px] leading-8 text-warm-gray font-body font-light">
                  {s.description}
                </p>
                <span className="inline-flex items-center gap-2 text-[13px] tracking-[0.14em] uppercase font-body text-amber border-b border-amber pb-px transition-colors group-hover:text-amber-warm group-hover:border-amber-warm">
                  {s.cta} <span className="text-base leading-none">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
