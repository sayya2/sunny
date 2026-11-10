"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { FadeUp } from "./FadeUp";

type Room = {
  type: string;
  bookingLabel: string;
  description: string;
  priceLow: string;
  size: string;
  bed: string;
  image: string;
  bestFor: string;
  features: string[];
};

export default function Rooms() {
  const t = useTranslations("rooms");

  const rooms: Room[] = [
    {
      type: t("withBalcony.type"),
      bookingLabel: t("withBalcony.bookingLabel"),
      description: t("withBalcony.description"),
      priceLow: t("price"),
      size: t("size"),
      bed: t("bed"),
      image: "https://ak-d.tripcdn.com/images/0223m12000lkc2fjc970A_R_960_660_R5_D.jpg",
      bestFor: t("withBalcony.bestFor"),
      features: [t("withBalcony.feat0"), t("withBalcony.feat1"), t("withBalcony.feat2"), t("withBalcony.feat3"), t("withBalcony.feat4")],
    },
    {
      type: t("standard.type"),
      bookingLabel: t("standard.bookingLabel"),
      description: t("standard.description"),
      priceLow: t("price"),
      size: t("size"),
      bed: t("bed"),
      image: "https://ak-d.tripcdn.com/images/1z64e12000lkqks7c7921_R_960_660_R5_D.png",
      bestFor: t("standard.bestFor"),
      features: [t("standard.feat0"), t("standard.feat1"), t("standard.feat2"), t("standard.feat3"), t("standard.feat4")],
    },
    {
      type: t("bed3.type"),
      bookingLabel: t("bed3.bookingLabel"),
      description: t("bed3.description"),
      priceLow: t("price"),
      size: t("size"),
      bed: t("bed"),
      image: "https://ak-d.tripcdn.com/images/1z64e12000lkqks7c7921_R_960_660_R5_D.png",
      bestFor: t("bed3.bestFor"),
      features: [t("bed3.feat0"), t("bed3.feat1"), t("bed3.feat2"), t("bed3.feat3"), t("bed3.feat4")],
    },
  ];

  const sharedFeatures = [
    t("shared0"), t("shared1"), t("shared2"), t("shared3"),
    t("shared4"), t("shared5"), t("shared6"), t("shared7"),
  ];

  return (
    <section id="rooms" className="bg-page py-32">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="flex items-center gap-4 mb-5">
          <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">
            02
          </span>
          <div className="h-px w-10 bg-warm-gray/25" />
        </div>

        <div className="flex flex-col gap-6 mb-16 md:flex-row md:items-end md:justify-between">
          <h2
            className="font-display text-charcoal leading-[1.05]"
            style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}
          >
            {t("heading1")}
            <br />
            <em>{t("heading2")}</em>
          </h2>
          <p className="max-w-sm text-[18px] leading-8 text-warm-gray font-body font-light">
            {t("intro")}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {rooms.map((room, i) => (
            <FadeUp key={room.type} delay={i * 0.08}>
              <RoomCard room={room} checkAvailability={t("checkAvailability")} fromPrice={t("fromPrice", { price: room.priceLow })} />
            </FadeUp>
          ))}
        </div>

        <div className="mt-14 border-t border-warm-gray/20 pt-10">
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            <p className="text-warm-gray/60 text-[14px] tracking-[0.14em] uppercase font-body">
              {t("everyCapsuleIncludes")}
            </p>
            {sharedFeatures.map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 text-[14px] tracking-[0.06em] uppercase font-body text-warm-gray"
              >
                <span className="text-amber">✦</span> {item}
              </span>
            ))}
          </div>

          <p className="mt-4 text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray/40">
            {t("bookingNote")}
          </p>
        </div>
      </div>
    </section>
  );
}

function RoomCard({ room, checkAvailability, fromPrice }: { room: Room; checkAvailability: string; fromPrice: string }) {
  return (
    <article className="group overflow-hidden border border-border bg-white transition-shadow duration-500 hover:shadow-lg">
      <div className="relative h-72 overflow-hidden">
        <Image
          src={room.image}
          alt={room.type}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-charcoal/15 transition-colors duration-500 group-hover:bg-charcoal/5" />
        <div className="absolute top-4 right-4 bg-amber px-3 py-1.5 text-[10px] tracking-widest uppercase font-body text-white">
          {fromPrice}
        </div>
      </div>

      <div className="p-8 md:p-10">
        <div className="mb-4 flex items-start justify-between gap-5">
          <div>
            <h3 className="font-display text-[1.6rem] text-charcoal">
              {room.type}
            </h3>
            <p className="mt-2 text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray">
              {room.bookingLabel}
            </p>
          </div>

          <div className="mt-1 text-right">
            <p className="text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray">
              {room.size}
            </p>
            <p className="mt-0.5 text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray">
              {room.bed}
            </p>
          </div>
        </div>

        <div className="mb-5 h-px w-8 bg-amber" />
        <p className="mb-6 text-[18px] leading-8 text-warm-gray font-body font-light">
          {room.description}
        </p>
        <p className="mb-6 text-[17px] leading-8 text-charcoal/70 font-body font-light">
          {room.bestFor}
        </p>

        <div className="mb-7 flex flex-wrap gap-2">
          {room.features.map((feature) => (
            <span
              key={feature}
              className="border border-border px-2.5 py-1 text-[14px] tracking-[0.06em] uppercase font-body text-warm-gray"
            >
              {feature}
            </span>
          ))}
        </div>

        <a
          href="/#contact"
          className="inline-flex items-center gap-2 border-b border-amber pb-px text-[15px] tracking-[0.14em] uppercase font-body text-amber transition-colors hover:border-amber-warm hover:text-amber-warm"
        >
          {checkAvailability} <span className="text-base leading-none">→</span>
        </a>
      </div>
    </article>
  );
}
