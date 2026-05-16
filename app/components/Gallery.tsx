import Image from "next/image";

const photos = [
  {
    src: "https://ak-d.tripcdn.com/images/1ik6112000nm96i9b9F61_R_960_660_R5_D.jpg",
    alt: "Sunny Pavilion — property exterior",
    tall: true,
  },
  {
    src: "https://ak-d.tripcdn.com/images/1z64e12000lkqks7c7921_R_960_660_R5_D.png",
    alt: "Sunny Pavilion — room interior",
    tall: false,
  },
  {
    src: "https://ak-d.tripcdn.com/images/0222912000lkc1p4n3CB6_R_960_660_R5_D.jpg",
    alt: "Sunny Pavilion — guestroom",
    tall: false,
  },
  {
    src: "https://ak-d.tripcdn.com/images/0223m12000lkc2fjc970A_R_960_660_R5_D.jpg",
    alt: "Sunny Pavilion — room amenities",
    tall: true,
  },
  {
    src: "https://ak-d.tripcdn.com/images/0220112000lkc1wtg54B0_R_960_660_R5_D.jpg",
    alt: "Sunny Pavilion — balcony & garden",
    tall: false,
  },
  {
    src: "https://ak-d.tripcdn.com/images/1z64c12000lkqkzf9A90A_R_960_660_R5_D.png",
    alt: "Sunny Pavilion — suite interior",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1540202404-1b927e27fa8b?w=900&q=80",
    alt: "Thoddoo beach at golden hour",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=80",
    alt: "Snorkeling in crystal-clear Maldivian waters",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=900&q=80",
    alt: "Thoddoo turquoise lagoon",
    tall: false,
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-32">
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div className="flex items-center gap-4 mb-5">
          <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">05</span>
          <div className="h-px w-10 bg-warm-gray/25" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
          <h2
            className="font-display text-charcoal leading-[1.05]"
            style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}
          >
            The Pavilion<br />
            <em>In Frame</em>
          </h2>
          <a
            href="https://www.instagram.com/sunny.pavilion"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-body text-amber border-b border-amber pb-px hover:text-amber-warm transition-colors"
          >
            Follow @sunny.pavilion <span className="text-base leading-none">→</span>
          </a>
        </div>

        {/* Photo grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-3 gap-3"
          style={{ gridAutoRows: "280px" }}
        >
          {photos.map((photo, i) => (
            <div
              key={i}
              className="relative overflow-hidden group"
              style={{ gridRow: photo.tall ? "span 2" : "span 1" }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-500 flex items-end p-5">
                <span className="translate-y-2 text-white text-[14px] tracking-[0.1em] uppercase font-body opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                  {photo.alt}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-[14px] tracking-[0.14em] uppercase font-body text-warm-gray/50">
            Tag us in your Thoddoo memories · #SunnyPavilion
          </p>
        </div>
      </div>
    </section>
  );
}
