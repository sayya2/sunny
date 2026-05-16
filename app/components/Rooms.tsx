import Image from "next/image";

const rooms = [
  {
    type: "Deluxe Room",
    description:
      "A refined retreat with a queen bed, private garden balcony, walk-in shower, and curated amenities. Perfect for couples seeking calm luxury.",
    priceLow: "$150–$180",
    priceHigh: "$180–$220",
    size: "18 m²",
    bed: "Queen Bed",
    image: "https://ak-d.tripcdn.com/images/0223m12000lkc2fjc970A_R_960_660_R5_D.jpg",
    features: ["Private Balcony", "Garden View", "Walk-in Shower", "Streaming TV", "Fridge"],
  },
  {
    type: "Comfort Room",
    description:
      "Double bed and sofa bed with a serene garden view balcony — ideal for families or those who value extra space and flexibility.",
    priceLow: "$150–$180",
    priceHigh: "$180–$220",
    size: "18 m²",
    bed: "Double + Sofa",
    image: "https://ak-d.tripcdn.com/images/1z64e12000lkqks7c7921_R_960_660_R5_D.png",
    features: ["Private Balcony", "Garden View", "Sofa Bed", "Kettle", "Free WiFi"],
  },
  {
    type: "Superior Room",
    description:
      "Enhanced garden views from an elevated balcony. Upgraded finishes and an in-room projector make this our most popular choice.",
    priceLow: "$170–$200",
    priceHigh: "$200–$250",
    size: "18 m²",
    bed: "Double + Sofa",
    image: "https://ak-d.tripcdn.com/images/1ik0d12000nmaerb9F51E_R_960_660_R5_D.jpg",
    features: ["Enhanced Garden View", "In-Room Projector", "Premium Bath", "Balcony Loungers"],
  },
  {
    type: "Family Room",
    description:
      "Spacious accommodation designed for families — generous sleeping arrangements, private balcony, and all the comforts of home on a tropical island.",
    priceLow: "$220–$280",
    priceHigh: "$280–$350",
    size: "32 m²",
    bed: "Multiple Beds",
    image: "https://ak-d.tripcdn.com/images/0220112000lkc1wtg54B0_R_960_660_R5_D.jpg",
    features: ["Family Layout", "Private Balcony", "Extra Storage", "Garden View"],
  },
  {
    type: "Suite",
    description:
      "Our finest accommodation — a premium suite offering expansive space, elevated service, and the full quiet luxury of island living.",
    priceLow: "$220–$280",
    priceHigh: "$280–$350",
    size: "32 m²",
    bed: "King Bed",
    image: "https://ak-d.tripcdn.com/images/1z64c12000lkqkzf9A90A_R_960_660_R5_D.png",
    features: ["King Bed", "Priority Service", "Extended Balcony", "Premium Amenities"],
  },
];

export default function Rooms() {
  return (
    <section id="rooms" className="bg-white py-32">
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div className="flex items-center gap-4 mb-5">
          <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">02</span>
          <div className="h-px w-10 bg-warm-gray/25" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <h2
            className="font-display text-charcoal leading-[1.05]"
            style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}
          >
            Rooms &<br />
            <em>Accommodations</em>
          </h2>
          <p className="max-w-sm text-[18px] leading-8 text-warm-gray font-body font-light">
            Nine thoughtfully appointed rooms, each with a private balcony and
            the quiet luxury of island living. All rates include breakfast.
          </p>
        </div>

        {/* Grid — first 4 in 2x2, suite full-width */}
        <div className="grid md:grid-cols-2 gap-8">
          {rooms.slice(0, 4).map((room) => (
            <RoomCard key={room.type} room={room} />
          ))}
        </div>

        {/* Suite — full width */}
        <div className="mt-8">
          <article className="group overflow-hidden border border-border bg-cream hover:shadow-lg transition-shadow duration-500 md:flex">
            <div className="relative md:w-1/2 h-72 md:h-auto overflow-hidden shrink-0">
              <Image
                src={rooms[4].image}
                alt={rooms[4].type}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-charcoal/15 group-hover:bg-charcoal/5 transition-colors duration-500" />
              <div className="absolute top-4 right-4 bg-amber text-white text-[10px] tracking-widest uppercase font-body px-3 py-1.5">
                From {rooms[4].priceLow} · Low Season
              </div>
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-display text-charcoal text-[1.9rem]">{rooms[4].type}</h3>
                <div className="text-right mt-1">
                  <p className="text-warm-gray text-[9px] tracking-[0.2em] uppercase font-body">{rooms[4].size}</p>
                  <p className="text-warm-gray text-[9px] tracking-[0.2em] uppercase font-body mt-0.5">{rooms[4].bed}</p>
                </div>
              </div>
              <div className="h-px w-8 bg-amber mb-5" />
              <p className="mb-6 text-[18px] leading-8 text-warm-gray font-body font-light">{rooms[4].description}</p>
              <div className="flex flex-wrap gap-2 mb-7">
                {rooms[4].features.map((f) => (
                  <span key={f} className="border border-border px-2.5 py-1 text-[14px] tracking-[0.06em] uppercase font-body text-warm-gray">{f}</span>
                ))}
              </div>
              <a href="#contact" className="inline-flex items-center gap-2 text-[15px] tracking-[0.14em] uppercase font-body text-amber border-b border-amber pb-px hover:text-amber-warm hover:border-amber-warm transition-colors">
                Check Availability <span className="text-base leading-none">→</span>
              </a>
            </div>
          </article>
        </div>

        {/* All rooms share */}
        <div className="mt-14 pt-10 border-t border-warm-gray/20 flex flex-wrap gap-x-10 gap-y-3">
          <p className="text-warm-gray/60 text-[14px] tracking-[0.14em] uppercase font-body">All rooms include</p>
          {["Free WiFi", "Air Conditioning", "Private Balcony", "Complimentary Breakfast", "Daily Housekeeping", "24-hr Front Desk", "Beach Shuttle"].map((item) => (
            <span key={item} className="flex items-center gap-1.5 text-[14px] tracking-[0.06em] uppercase font-body text-warm-gray">
              <span className="text-amber">✦</span> {item}
            </span>
          ))}
        </div>

        <p className="mt-4 text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray/40">
          Rates shown are per night · Low season / High season · Contact us for exact availability
        </p>
      </div>
    </section>
  );
}

function RoomCard({ room }: { room: typeof rooms[0] }) {
  return (
    <article className="group overflow-hidden border border-border bg-cream hover:shadow-lg transition-shadow duration-500">
      <div className="relative h-72 overflow-hidden">
        <Image
          src={room.image}
          alt={room.type}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-charcoal/15 group-hover:bg-charcoal/5 transition-colors duration-500" />
        <div className="absolute top-4 right-4 bg-amber text-white text-[10px] tracking-widest uppercase font-body px-3 py-1.5">
          From {room.priceLow}
        </div>
      </div>
      <div className="p-8 md:p-10">
        <div className="flex items-start justify-between mb-4">
          <h3 className="font-display text-charcoal text-[1.6rem]">{room.type}</h3>
          <div className="text-right mt-1">
            <p className="text-warm-gray text-[14px] tracking-[0.1em] uppercase font-body">{room.size}</p>
            <p className="mt-0.5 text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray">{room.bed}</p>
          </div>
        </div>
        <div className="h-px w-8 bg-amber mb-5" />
        <p className="mb-6 text-[18px] leading-8 text-warm-gray font-body font-light">{room.description}</p>
        <div className="flex flex-wrap gap-2 mb-7">
          {room.features.map((f) => (
            <span key={f} className="border border-border px-2.5 py-1 text-[14px] tracking-[0.06em] uppercase font-body text-warm-gray">{f}</span>
          ))}
        </div>
        <a href="#contact" className="inline-flex items-center gap-2 text-[15px] tracking-[0.14em] uppercase font-body text-amber border-b border-amber pb-px hover:text-amber-warm hover:border-amber-warm transition-colors">
          Check Availability <span className="text-base leading-none">→</span>
        </a>
      </div>
    </article>
  );
}
