"use client";

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  checkin: string;
  checkout: string;
  room: string;
  guests: string;
  message: string;
};

function Field({
  label,
  type,
  value,
  onChange,
  required,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full border-b border-border bg-transparent py-2.5 text-[17px] text-charcoal font-body font-light transition-colors placeholder:text-warm-gray-lt focus:border-amber focus:outline-none"
      />
    </div>
  );
}

function InfoBlock({ label, lines }: { label: string; lines: string[] }) {
  return (
    <div>
      <p className="mb-1.5 text-[14px] tracking-[0.12em] uppercase text-white/72 font-body">
        {label}
      </p>
      {lines.map((l) => (
        <p key={l} className="text-[17px] leading-7 text-white font-body font-light">
          {l}
        </p>
      ))}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    checkin: "",
    checkout: "",
    room: "",
    guests: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const set = (key: keyof FormState) => (v: string) =>
    setForm((f) => ({ ...f, [key]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="bg-off-white">
      <div className="grid md:grid-cols-2 min-h-[85vh]">

        {/* ── Left: Enquiry Form ────────────────────────── */}
        <div className="bg-white px-8 py-24 md:px-20">
          <div className="flex items-center gap-4 mb-5">
            <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">06</span>
            <div className="h-px w-10 bg-border" />
          </div>

          <h2
            className="mb-4 font-display leading-[1.05] text-charcoal"
            style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}
          >
            Plan Your<br />
            <em className="text-amber">Escape</em>
          </h2>
          <p className="mb-12 text-[18px] leading-8 text-warm-gray font-body font-light">
            Complete the form and our team will respond within 24 hours with
            availability, rates, and any additional details.
          </p>

          {sent ? (
            <div className="border border-amber/35 bg-cream px-8 py-10 text-center">
              <p className="mb-3 font-display text-3xl italic text-amber">
                Thank You
              </p>
              <p className="text-[18px] leading-8 text-warm-gray font-body font-light">
                We&apos;ve received your enquiry and will be in touch shortly.
                <br />
                We look forward to welcoming you to Sunny Pavilion.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-2 gap-6">
                <Field label="Full Name" type="text" value={form.name} onChange={set("name")} required />
                <Field label="Email Address" type="email" value={form.email} onChange={set("email")} required />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <Field label="Check-in" type="date" value={form.checkin} onChange={set("checkin")} />
                <Field label="Check-out" type="date" value={form.checkout} onChange={set("checkout")} />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="mb-2 block text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray">
                    Room Type
                  </label>
                  <select
                    value={form.room}
                    onChange={(e) => set("room")(e.target.value)}
                    className="w-full border-b border-border bg-transparent py-2.5 text-[17px] text-charcoal font-body font-light transition-colors focus:border-amber focus:outline-none"
                  >
                    <option value="">Select a room…</option>
                    <option value="deluxe">Deluxe Room — From $150</option>
                    <option value="comfort">Comfort Room — From $160</option>
                    <option value="superior">Superior Room — From $175</option>
                    <option value="suite">Suite — From $220</option>
                  </select>
                </div>
                <Field label="No. of Guests" type="number" value={form.guests} onChange={set("guests")} />
              </div>
              <div>
                <label className="mb-2 block text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray">
                  Message / Special Requests
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => set("message")(e.target.value)}
                  rows={3}
                  placeholder="Dietary requirements, excursions, transfer arrangements…"
                  className="w-full resize-none border-b border-border bg-transparent py-2.5 text-[17px] text-charcoal font-body font-light transition-colors placeholder:text-warm-gray-lt focus:border-amber focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-amber py-4 text-[15px] tracking-[0.14em] uppercase font-body text-white transition-colors duration-300 hover:bg-amber-warm"
              >
                Send Enquiry
              </button>
            </form>
          )}
        </div>

        {/* ── Right: Contact info on amber ─────────────── */}
        <div className="flex flex-col justify-between bg-amber px-8 py-24 md:px-20">
          <div>
            <h3 className="font-display text-white text-3xl italic mb-10">
              Get in Touch
            </h3>
            <div className="space-y-8">
              <InfoBlock
                label="Address"
                lines={["Noovilu, Kalaafanu Hingun", "Thoddoo Island, North Ari Atoll", "Republic of Maldives"]}
              />
              <InfoBlock
                label="Email"
                lines={["reservations@sunnypavilion.com"]}
              />
              <InfoBlock
                label="Phone & WhatsApp"
                lines={["+960 777 9853"]}
              />
              <InfoBlock
                label="Restaurant Hours"
                lines={["Breakfast  6:30 – 9:00 AM", "Lunch & Dinner  12:00 – 10:00 PM"]}
              />
            </div>
          </div>

          <div className="mt-12">
            {/* Check-in/out */}
            <p className="mb-4 text-[14px] tracking-[0.12em] uppercase text-white/72 font-body">
              Check-in & Check-out
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { time: "2:00 PM", label: "Check-in" },
                { time: "12:00 PM", label: "Check-out" },
              ].map((c) => (
                <div key={c.label} className="border border-white/30 px-5 py-4">
                  <div className="font-display text-white text-2xl leading-none mb-1">
                    {c.time}
                  </div>
                  <div className="text-[14px] tracking-[0.1em] uppercase font-body text-white/62">
                    {c.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/20 pt-6">
              <p className="text-[16px] leading-7 text-white/60 font-body font-light">
                Airport transfers from Malé International Airport are available via
                speedboat (1h 20min · about $35-40 pp).
                Arrange at booking.
              </p>
            </div>

            {/* Social */}
            <div className="flex gap-5 mt-6">
              <a
                href="https://www.instagram.com/sunny.pavilion"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] tracking-[0.1em] uppercase font-body text-white/78 transition-colors hover:text-white"
              >
                Instagram
              </a>
              <span className="text-white/30">·</span>
              <a
                href="https://www.facebook.com/p/Sunny-Pavilion-61576721646477/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] tracking-[0.1em] uppercase font-body text-white/78 transition-colors hover:text-white"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
