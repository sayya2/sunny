"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { Link, useRouter, usePathname } from "./navigation";
import { routing } from "@/i18n/routing";

const navLeft = [
  { key: "rooms", href: "/rooms" },
  { key: "restaurant", href: "/restaurant" },
  { key: "excursions", href: "/excursions" },
];

const navRight = [
  { key: "gallery", href: "/#gallery" },
  { key: "about", href: "/#about" },
];

const LOCALE_LABELS: Record<string, string> = {
  en: "EN",
  de: "DE",
  ru: "RU",
  es: "ES",
  zh: "中文",
};

function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const switchLocale = (next: string) => {
    localStorage.setItem("sp-locale", next);
    router.replace(pathname, { locale: next });
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 text-[13px] tracking-[0.14em] uppercase font-body text-charcoal/60 transition-colors hover:text-amber"
        aria-label="Switch language"
      >
        {LOCALE_LABELS[locale]}
        <span
          className={`text-[10px] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          ▾
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="locale-dropdown"
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-full mt-2 w-20 border border-border bg-white shadow-md origin-top-right"
          >
            {routing.locales.map((loc) => (
              <button
                key={loc}
                onClick={() => switchLocale(loc)}
                className={`w-full px-3 py-2 text-left text-[12px] tracking-[0.1em] uppercase font-body transition-colors hover:bg-cream hover:text-amber ${
                  loc === locale ? "text-amber" : "text-charcoal/70"
                }`}
              >
                {LOCALE_LABELS[loc]}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass =
    "text-[15px] tracking-[0.14em] uppercase font-body text-charcoal/72 transition-colors duration-300 hover:text-amber";

  const switchLocaleMobile = (next: string) => {
    localStorage.setItem("sp-locale", next);
    router.replace(pathname, { locale: next });
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b border-border/80 bg-white/96 backdrop-blur-md transition-[padding,box-shadow] duration-300 ${
          scrolled ? "py-3 shadow-sm" : "py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-8">
          <div className="hidden md:flex items-center gap-10">
            {navLeft.map((l) => (
              <Link key={l.key} href={l.href} className={linkClass}>
                {t(l.key)}
              </Link>
            ))}
          </div>
          <Link
            href="/"
            className="relative inline-flex items-center group py-2 outline-none focus:outline-none focus-visible:outline-none overflow-hidden"
          >
            {/* The Logo Image */}
            <Image
              src="/logo2.svg"
              alt={t("logoAlt")}
              width={66}
              height={78}
              className="opacity-95 transition-transform duration-300 ease-out group-hover:scale-105"
              data-logo=""
              priority
            />

            {/* Top-Right Light Highlight Overlay - Masked strictly to a circle */}
            <div
              className="absolute inset-0 pointer-events-none rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"
              style={{
                background:
                  "radial-gradient(circle at 90% 10%, rgba(255, 255, 255, 0.2) 0%, transparent 70%)",
              }}
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navRight.map((l) => (
              <Link key={l.key} href={l.href} className={linkClass}>
                {t(l.key)}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="rounded-full bg-amber px-5 py-2.5 text-[14px] tracking-[0.14em] uppercase font-body text-white transition-[background-color,transform] duration-200 hover:bg-amber-warm active:scale-95"
            >
              {t("bookNow")}
            </Link>
            <LocaleSwitcher />
          </div>

          <button
            aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              className={`block h-px transition-[transform,opacity,width] duration-300 ${menuOpen ? "w-6 rotate-45 translate-y-2.5" : "w-6"} bg-charcoal`}
            />
            <span
              className={`block h-px transition-[transform,opacity,width] duration-300 ${menuOpen ? "opacity-0" : "w-4"} bg-charcoal`}
            />
            <span
              className={`block h-px transition-[transform,opacity,width] duration-300 ${menuOpen ? "w-6 -rotate-45 -translate-y-2.5" : "w-6"} bg-charcoal`}
            />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 bg-white transition-opacity duration-400 md:hidden ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        <div className="flex h-full flex-col justify-center gap-8 px-8">
          <div className="mb-4 flex justify-center">
            <Image
              src="/logo.svg"
              alt={t("logoAlt")}
              width={80}
              height={101}
              className="opacity-90"
              data-logo=""
            />
          </div>
          {[...navLeft, ...navRight].map((l) => (
            <Link
              key={l.key}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-charcoal text-4xl italic hover:text-amber transition-colors"
            >
              {t(l.key)}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 rounded-full bg-amber py-4 text-center text-[17px] tracking-[0.14em] uppercase font-body text-white"
          >
            {t("bookNow")}
          </Link>

          <div className="flex justify-center gap-4 pt-2 border-t border-border/40">
            {routing.locales.map((loc) => (
              <button
                key={loc}
                onClick={() => switchLocaleMobile(loc)}
                className={`text-[12px] tracking-[0.14em] uppercase font-body transition-colors ${
                  loc === locale
                    ? "text-amber font-medium"
                    : "text-charcoal/40 hover:text-amber"
                }`}
              >
                {LOCALE_LABELS[loc]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
