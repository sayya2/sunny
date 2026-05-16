import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-off-white py-12">
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Image
              src="/logo.svg"
              alt="Sunny Pavilion"
              width={52}
              height={66}
              className="opacity-90"
            />
            <div className="text-[14px] tracking-[0.14em] uppercase font-body text-warm-gray">
              Thoddoo · Maldives
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {["Rooms", "Restaurant", "Excursions", "Gallery", "About", "Contact"].map(
              (link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-[14px] tracking-[0.1em] uppercase font-body text-charcoal/60 transition-colors hover:text-amber"
                >
                  {link}
                </a>
              )
            )}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/sunny.pavilion"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] tracking-[0.1em] uppercase font-body text-charcoal/60 transition-colors hover:text-amber"
            >
              Instagram
            </a>
            <span className="text-charcoal/25 text-xs">·</span>
            <a
              href="https://www.facebook.com/p/Sunny-Pavilion-61576721646477/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] tracking-[0.1em] uppercase font-body text-charcoal/60 transition-colors hover:text-amber"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="my-8 h-px w-full bg-border" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[14px] tracking-[0.08em] text-warm-gray font-body">
            © 2025 Sunny Pavilion. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="mailto:reservations@sunnypavilion.com"
              className="text-[14px] text-warm-gray font-body transition-colors hover:text-amber"
            >
              reservations@sunnypavilion.com
            </a>
            <span className="text-warm-gray/30">·</span>
            <a
              href="tel:+9607779853"
              className="text-[14px] text-warm-gray font-body transition-colors hover:text-amber"
            >
              +960 777 9853
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
