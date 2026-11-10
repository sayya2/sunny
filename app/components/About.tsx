"use client";

import Image from "next/image";
import { useRef, useState, useCallback } from "react";
import { useTranslations } from "next-intl";

function useParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => setPos({ x, y }));
  }, []);

  const onMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setPos({ x: 0, y: 0 });
  }, []);

  return { containerRef, pos, onMouseMove, onMouseLeave };
}

function layer(x: number, y: number, depth: number, rotate = 0) {
  return {
    transform: `translate(${x * depth}px, ${y * depth}px) rotate(${x * rotate}deg)`,
    transition: "transform 0.65s cubic-bezier(0.23, 1, 0.32, 1)",
    willChange: "transform",
  };
}

export default function About() {
  const t = useTranslations("about");
  const { containerRef, pos, onMouseMove, onMouseLeave } = useParallax();

  return (
    <section id="about" className="overflow-hidden bg-cream py-32">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid items-center gap-16 md:grid-cols-2 lg:gap-28">
          <div>
            <div className="mb-12 flex items-center gap-4">
              <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">
                01
              </span>
              <div className="h-px flex-1 bg-warm-gray/25" />
              <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">
                {t("label")}
              </span>
            </div>

            <h2
              className="mb-8 font-display leading-[1.05] text-charcoal"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}
            >
              {t("heading1")}
              <br />
              <em>{t("heading2")}</em>
            </h2>

            <div className="mb-8 h-px w-10 bg-amber" />

            <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">
              {t("p1")}
            </p>
            <p className="mb-5 text-[18px] leading-9 text-warm-gray font-body font-light">
              {t("p2")}
            </p>
            <p className="mb-12 text-[18px] leading-9 text-warm-gray font-body font-light">
              {t("p3")}
            </p>

            <div className="grid grid-cols-3 gap-6 border-t border-warm-gray/20 pt-8">
              {[
                { num: t("stat1Num"), label: t("stat1Label") },
                { num: t("stat2Num"), label: t("stat2Label") },
                { num: t("stat3Num"), label: t("stat3Label") },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="mb-1 font-display text-3xl text-amber">
                    {stat.num}
                  </div>
                  <div className="text-warm-gray text-[14px] tracking-[0.1em] uppercase font-body">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Parallax image cluster ── */}
          <div
            ref={containerRef}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            className="relative h-[520px] select-none"
          >
            {/* Amber accent square — fastest layer */}
            <div
              className="absolute top-0 right-0 z-0 h-20 w-20 bg-amber"
              style={layer(pos.x, pos.y, 28, 2)}
            />

            {/* Main property image — slowest layer */}
            <div
              className="absolute top-8 right-10 bottom-16 left-0"
              style={layer(pos.x, pos.y, 10)}
            >
              <Image
                src="https://ak-d.tripcdn.com/images/1ik6112000nm96i9b9F61_R_960_660_R5_D.jpg"
                alt={t("img1Alt")}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Small interior image — mid layer */}
            <div
              className="absolute bottom-0 left-8 z-10 h-[240px] w-[52%] border-4 border-cream shadow-xl"
              style={layer(pos.x, pos.y, 20)}
            >
              <Image
                src="https://ak-d.tripcdn.com/images/0222912000lkc1p4n3CB6_R_960_660_R5_D.jpg"
                alt={t("img2Alt")}
                fill
                sizes="(max-width: 768px) 55vw, 28vw"
                className="object-cover"
              />
            </div>

            {/* Label — fastest layer with slight rotation */}
            <div
              className="absolute right-0 bottom-[220px] z-20 bg-amber px-5 py-3"
              style={layer(pos.x, pos.y, 36, 1.5)}
            >
              <p className="text-white text-[14px] tracking-[0.14em] uppercase font-body">
                {t("badgeYear")}
              </p>
              <p className="font-display text-lg italic text-white">
                {t("badgeIsland")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
