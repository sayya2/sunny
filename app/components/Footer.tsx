"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");

  const links = [
    { label: t("rooms"), href: "/rooms" },
    { label: t("restaurant"), href: "/restaurant" },
    { label: t("excursions"), href: "/excursions" },
    { label: t("gallery"), href: "/#gallery" },
    { label: t("about"), href: "/#about" },
    { label: t("contact"), href: "/#contact" },
  ];

  return (
    <footer className="border-t border-border bg-page py-12">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:gap-5">
            <Image src="/logo.svg" alt={t("logoAlt")} width={80} height={101} className="opacity-90 shrink-0" />
            <div className="border-border text-center md:border-l md:pl-5 md:text-left">
              <p className="font-display text-[1.35rem] italic leading-tight text-charcoal">
                Anona Beach Villa
              </p>
              <p className="mt-1 text-[12px] tracking-[0.16em] uppercase font-body text-warm-gray">
                {t("slogan")}
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-[14px] tracking-[0.1em] uppercase font-body text-charcoal/60 transition-colors hover:text-amber"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <a href="#" target="_blank" rel="noopener noreferrer"
              className="text-[14px] tracking-[0.1em] uppercase font-body text-charcoal/60 transition-colors hover:text-amber">
              {t("instagram")}
            </a>
            <span className="text-charcoal/25 text-xs">·</span>
            <a href="#" target="_blank" rel="noopener noreferrer"
              className="text-[14px] tracking-[0.1em] uppercase font-body text-charcoal/60 transition-colors hover:text-amber">
              {t("facebook")}
            </a>
          </div>
        </div>

        <div className="my-8 h-px w-full bg-border" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[14px] tracking-[0.08em] text-warm-gray font-body">
            {t("copyright")}
          </p>
          <div className="flex items-center gap-4">
            <a href="mailto:reservations@ataaran.com" className="text-[14px] text-warm-gray font-body transition-colors hover:text-amber">
              reservations@ataaran.com
            </a>
            <span className="text-warm-gray/30">·</span>
            <a href="tel:+9609295415" className="text-[14px] text-warm-gray font-body transition-colors hover:text-amber">
              +960 929 5415
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
