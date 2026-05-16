"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const navLeft = [
  { label: "Rooms", href: "#rooms" },
  { label: "Restaurant", href: "#restaurant" },
  { label: "Excursions", href: "#excursions" },
];

const navRight = [
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass =
    "text-[15px] tracking-[0.14em] uppercase font-body text-charcoal/72 transition-colors duration-300 hover:text-amber";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b border-border/80 bg-white/96 backdrop-blur-md transition-all duration-300 ${
          scrolled ? "py-3 shadow-sm" : "py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-8">
          {/* Left nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLeft.map((l) => (
              <a key={l.label} href={l.href} className={linkClass}>
                {l.label}
              </a>
            ))}
          </div>

          {/* Centre logo — full SVG with text */}
          <a href="#" className="flex items-center group">
            <Image
              src="/logo.svg"
              alt="Sunny Pavilion"
              width={54}
              height={68}
              className="opacity-95 transition-transform duration-300 group-hover:scale-[1.02]"
              priority
            />
          </a>

          {/* Right nav */}
          <div className="hidden md:flex items-center gap-10">
            {navRight.map((l) => (
              <a key={l.label} href={l.href} className={linkClass}>
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-amber px-5 py-2.5 text-[14px] tracking-[0.14em] uppercase font-body text-white transition-colors duration-300 hover:bg-amber-warm"
            >
              Check Availability
            </a>
          </div>

          {/* Mobile burger */}
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              className={`block h-px transition-all duration-300 ${
                menuOpen ? "w-6 rotate-45 translate-y-2.5" : "w-6"
              } bg-charcoal`}
            />
            <span
              className={`block h-px transition-all duration-300 ${
                menuOpen ? "opacity-0" : "w-4"
              } bg-charcoal`}
            />
            <span
              className={`block h-px transition-all duration-300 ${
                menuOpen ? "w-6 -rotate-45 -translate-y-2.5" : "w-6"
              } bg-charcoal`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-white transition-opacity duration-400 md:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-full flex-col justify-center gap-8 px-8">
          {/* Logo in mobile drawer */}
          <div className="mb-4 flex justify-center">
            <Image
              src="/logo.svg"
              alt="Sunny Pavilion"
              width={80}
              height={101}
              className="opacity-90"
            />
          </div>
          {[...navLeft, ...navRight].map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-charcoal text-4xl italic hover:text-amber transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 rounded-full bg-amber py-4 text-center text-[17px] tracking-[0.14em] uppercase font-body text-white"
          >
            Check Availability
          </a>
        </div>
      </div>
    </>
  );
}
