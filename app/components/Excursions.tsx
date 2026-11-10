"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

type IconKey = "manta" | "dolphin" | "reef" | "wreck" | "dhahparu" | "lagoon";

const AMBER = "#C4622D";
const WHITE = "#ffffff";

function ExcursionIcon({ iconKey, hovered, reduce }: { iconKey: IconKey; hovered: boolean; reduce: boolean }) {
  const dur = reduce ? 0 : 1;

  switch (iconKey) {
    // ◉  inner solid + outer ring — swap colors on opposite phase (user's request)
    case "manta":
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <motion.circle cx="14" cy="14" r="5"
            animate={{ fill: hovered ? [AMBER, WHITE, AMBER] : AMBER }}
            transition={{ duration: dur, repeat: hovered ? Infinity : 0, ease: "easeInOut" }}
          />
          <motion.circle cx="14" cy="14" r="11" fill="none" strokeWidth="1.5"
            animate={{ stroke: hovered ? [WHITE, AMBER, WHITE] : AMBER }}
            transition={{ duration: dur, repeat: hovered ? Infinity : 0, ease: "easeInOut" }}
          />
        </svg>
      );

    // ◎  two concentric rings — sonar ripple (inner leads, outer follows)
    case "dolphin":
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <motion.circle cx="14" cy="14" r="5" stroke={AMBER} strokeWidth="1.5"
            animate={hovered ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: dur * 0.85, repeat: hovered ? Infinity : 0, ease: "easeOut" }}
            style={{ transformOrigin: "14px 14px" }}
          />
          <motion.circle cx="14" cy="14" r="11" stroke={AMBER} strokeWidth="1.5"
            animate={hovered ? { scale: [1, 1.07, 1] } : { scale: 1 }}
            transition={{ duration: dur * 0.85, repeat: hovered ? Infinity : 0, ease: "easeOut", delay: 0.18 }}
            style={{ transformOrigin: "14px 14px" }}
          />
        </svg>
      );

    // ▲  upward triangle — floats up and back (ascending diver)
    case "reef":
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
          <motion.polygon points="14,4 25,24 3,24" fill={AMBER}
            animate={hovered ? { y: [0, -4, 0] } : { y: 0 }}
            transition={{ duration: dur * 1.1, repeat: hovered ? Infinity : 0, ease: "easeInOut" }}
          />
        </svg>
      );

    // ◈  outer diamond + inner square — rocks like a compass needle
    case "wreck":
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <motion.g
            animate={hovered ? { rotate: [0, 45, 0, -45, 0] } : { rotate: 0 }}
            transition={{ duration: dur * 1.6, repeat: hovered ? Infinity : 0, ease: "easeInOut" }}
            style={{ transformOrigin: "14px 14px" }}
          >
            <rect x="4" y="4" width="20" height="20" transform="rotate(45 14 14)"
              stroke={AMBER} strokeWidth="1.5" />
            <rect x="9" y="9" width="10" height="10" transform="rotate(45 14 14)"
              fill={AMBER} />
          </motion.g>
        </svg>
      );

    // ◐  half-filled circle — spins like a fishing reel
    case "dhahparu":
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <motion.g
            animate={hovered ? { rotate: [0, 360] } : { rotate: 0 }}
            transition={{ duration: dur * 2, repeat: hovered ? Infinity : 0, ease: "linear" }}
            style={{ transformOrigin: "14px 14px" }}
          >
            <circle cx="14" cy="14" r="11" stroke={AMBER} strokeWidth="1.5" />
            <path d="M14 3 A11 11 0 0 0 14 25 Z" fill={AMBER} />
          </motion.g>
        </svg>
      );

    // ◊  floating waves — gentle undulation (water float)
    case "lagoon":
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <motion.g
            animate={hovered ? { y: [0, -3, 0] } : { y: 0 }}
            transition={{ duration: dur * 1.2, repeat: hovered ? Infinity : 0, ease: "easeInOut" }}
          >
            <path d="M4 14 Q10 10 14 14 T24 14" stroke={AMBER} strokeWidth="1.5" />
            <path d="M4 18 Q10 14 14 18 T24 18" stroke={AMBER} strokeWidth="1.5" />
            <path d="M4 22 Q10 18 14 22 T24 22" stroke={AMBER} strokeWidth="1.5" />
          </motion.g>
        </svg>
      );

    default:
      return null;
  }
}

function ExcursionCard({
  excursion,
  reduce,
}: {
  excursion: {
    iconKey: IconKey;
    title: string;
    description: string;
    duration: string;
    price: string;
    season: string;
  };
  reduce: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group border-r border-b border-warm-gray/20 p-8 transition-colors duration-300 hover:bg-sand md:p-10"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="mb-5 h-7 w-7">
        <ExcursionIcon iconKey={excursion.iconKey} hovered={hovered} reduce={reduce} />
      </div>
      <h3 className="mb-2 font-display text-[1.35rem] text-charcoal">
        {excursion.title}
      </h3>
      <div className="mb-5 h-px w-6 bg-amber" />
      <p className="mb-7 text-[18px] leading-8 text-warm-gray font-body font-light">
        {excursion.description}
      </p>
      <div className="flex items-end justify-between">
        <div>
          <p className="mb-1 font-display text-xl leading-none text-amber">
            {excursion.price}
          </p>
          <p className="text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray">
            {excursion.duration}
          </p>
        </div>
        <span className="border border-warm-gray/20 px-2.5 py-1 text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray/50">
          {excursion.season}
        </span>
      </div>
    </div>
  );
}

export default function Excursions() {
  const t = useTranslations("excursions");
  const reduce = useReducedMotion() ?? false;

  const excursions: {
    iconKey: IconKey;
    title: string;
    description: string;
    duration: string;
    price: string;
    season: string;
  }[] = [
    { iconKey: "manta",     title: t("manta.title"),     description: t("manta.description"),     duration: t("manta.duration"),     price: t("manta.price"),     season: t("manta.season") },
    { iconKey: "dolphin",   title: t("dolphin.title"),   description: t("dolphin.description"),   duration: t("dolphin.duration"),   price: t("dolphin.price"),   season: t("dolphin.season") },
    { iconKey: "reef",      title: t("reef.title"),      description: t("reef.description"),      duration: t("reef.duration"),      price: t("reef.price"),      season: t("reef.season") },
    { iconKey: "wreck",     title: t("wreck.title"),     description: t("wreck.description"),     duration: t("wreck.duration"),     price: t("wreck.price"),     season: t("wreck.season") },
    { iconKey: "dhahparu",  title: t("dhahparu.title"),  description: t("dhahparu.description"),  duration: t("dhahparu.duration"),  price: t("dhahparu.price"),  season: t("dhahparu.season") },
    { iconKey: "lagoon",    title: t("lagoon.title"),    description: t("lagoon.description"),    duration: t("lagoon.duration"),    price: t("lagoon.price"),    season: t("lagoon.season") },
  ];

  return (
    <section id="excursions" className="bg-cream py-32">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="mb-5 flex items-center gap-4">
          <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">
            04
          </span>
          <div className="h-px w-10 bg-warm-gray/25" />
        </div>

        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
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

        <div className="grid border-l border-t border-warm-gray/20 md:grid-cols-3">
          {excursions.map((excursion) => (
            <ExcursionCard key={excursion.title} excursion={excursion} reduce={reduce} />
          ))}
        </div>

        <div className="mt-12 flex items-center gap-6">
          <div className="h-px flex-1 bg-warm-gray/20" />
          <a
            href="#contact"
            className="whitespace-nowrap border border-amber px-8 py-3.5 text-[15px] tracking-[0.14em] uppercase font-body text-amber transition-[background-color,color] duration-300 hover:bg-amber hover:text-white"
          >
            {t("bookExcursion")}
          </a>
          <div className="h-px flex-1 bg-warm-gray/20" />
        </div>
      </div>
    </section>
  );
}
