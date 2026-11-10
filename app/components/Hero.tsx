"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

const HERO_POSTER =
  "/hero1.jpg";

const BOOKING_BASE =
  "/#contact";

export default function Hero() {
  const t = useTranslations("hero");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkin) params.set("checkin", checkin);
    if (checkout) params.set("checkout", checkout);
    window.open(`${BOOKING_BASE}?${params}`, "_blank", "noopener");
  };

  return (
    <section id="home" className="relative h-screen min-h-[680px] overflow-hidden">

      {/* ── Mobile: static image ── */}
      <div className="md:hidden absolute inset-0">
        <Image
          src={HERO_POSTER}
          alt="Sunny Pavilion"
          fill
          unoptimized
          priority
          className="object-cover object-center"
        />
      </div>

      {/* ── Desktop: video ── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={HERO_POSTER}
        className="hidden md:block absolute inset-0 h-full w-full object-cover object-center"
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* Left-heavy gradient for editorial text legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/45 to-charcoal/10" />
      {/* Bottom gradient for bar contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-charcoal/25" />

      {/* ── Rotated location tag — desktop only ── */}
      {/* <div className="hidden md:flex absolute left-7 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-3">
        <div className="h-10 w-px bg-amber/35" />
        <p
          className="text-[9px] tracking-[0.32em] uppercase font-body text-white/40"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {t("location")}
        </p>
      </div> */}

      {/* ── Hero content — editorial bottom-left ── */}
      <div className="relative z-10 flex h-full flex-col justify-end pb-28 md:pb-36 px-8 md:pl-24 md:pr-16">

        {/* Mobile location badge */}
        <div className="md:hidden anim-fade-in mb-8 flex items-center gap-4">
          <div className="h-px w-8 bg-amber/50" />
          <p className="text-[10px] tracking-[0.26em] uppercase font-body text-white/50">
            {t("location")}
          </p>
        </div>

        {/* Section counter — desktop */}
        <p
          className="anim-fade-in hidden md:block mb-5 text-[10px] tracking-[0.3em] uppercase font-body text-amber/65"
          style={{ animationDelay: "0s" }}
        >
          01 &mdash; {t("location")}
        </p>

        {/* Heading */}
        <h1
          className="anim-fade-up font-display text-white leading-[0.94] mb-7 md:max-w-3xl"
          style={{
            fontSize: "clamp(3rem, 6.5vw, 7rem)",
            animationDelay: "0.1s",
          }}
        >
          {t("heading1")}
          <br />
          <em className="text-amber-light">{t("heading2")}</em>
          <br />
          {t("heading3")}
        </h1>

        {/* Rule + tagline */}
        <div
          className="anim-fade-up flex items-start gap-5 md:max-w-xl"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="mt-[0.6rem] h-px w-7 shrink-0 bg-amber" />
          <p className="text-[13px] md:text-[14px] leading-[1.9] text-white/50 font-body font-light">
            {t("tagline")}
          </p>
        </div>
      </div>

      {/* ── Compact booking bar — flush to bottom, always horizontal ── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-charcoal/70 backdrop-blur-lg">
        <form
          onSubmit={handleSearch}
          className="mx-auto flex max-w-5xl divide-x divide-white/10"
        >
          {/* Check-in */}
          <label className="flex flex-1 min-w-0 flex-col justify-center px-3 md:px-6 py-3 cursor-pointer group">
            <span className="mb-0.5 text-[8px] md:text-[9px] tracking-[0.2em] uppercase font-body text-white/38 transition-colors group-focus-within:text-amber/70 whitespace-nowrap">
              {t("checkin")}
            </span>
            <input
              type="date"
              value={checkin}
              onChange={(e) => setCheckin(e.target.value)}
              className="bg-transparent text-[10px] md:text-[13px] font-body font-light text-white focus:outline-none [color-scheme:dark] w-full"
            />
          </label>

          {/* Check-out */}
          <label className="flex flex-1 min-w-0 flex-col justify-center px-3 md:px-6 py-3 cursor-pointer group">
            <span className="mb-0.5 text-[8px] md:text-[9px] tracking-[0.2em] uppercase font-body text-white/38 transition-colors group-focus-within:text-amber/70 whitespace-nowrap">
              {t("checkout")}
            </span>
            <input
              type="date"
              value={checkout}
              onChange={(e) => setCheckout(e.target.value)}
              className="bg-transparent text-[10px] md:text-[13px] font-body font-light text-white focus:outline-none [color-scheme:dark] w-full"
            />
          </label>

          {/* CTA */}
          <div className="flex items-center justify-center px-3 md:px-6 py-3 shrink-0">
            <button
              type="submit"
              className="bg-amber px-4 md:px-6 py-2.5 text-[9px] md:text-[11px] tracking-[0.15em] md:tracking-[0.2em] uppercase font-body text-white transition-[background-color,transform] duration-200 hover:bg-amber-warm active:scale-95 whitespace-nowrap"
            >
              {t("checkAvailability")}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
