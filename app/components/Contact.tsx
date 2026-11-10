"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

type FormState = {
  name: string;
  email: string;
  checkin: string;
  checkout: string;
  room: string;
  guests: string;
  message: string;
};

function Field({ label, type, value, onChange, required }: {
  label: string; type: string; value: string;
  onChange: (v: string) => void; required?: boolean;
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
      <p className="mb-1.5 text-[14px] tracking-[0.12em] uppercase text-white/72 font-body">{label}</p>
      {lines.map((line) => (
        <p key={line} className="text-[17px] leading-7 text-white font-body font-light">{line}</p>
      ))}
    </div>
  );
}

export default function Contact() {
  const t = useTranslations("contact");
  const [form, setForm] = useState<FormState>({
    name: "", email: "", checkin: "", checkout: "",
    room: "", guests: "", message: "",
  });
  const [sent, setSent] = useState(false);

  const set = (key: keyof FormState) => (value: string) =>
    setForm((c) => ({ ...c, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const roomOptions = [
    {
      value: "bed1",
      label: t("roomWithBalcony"),
      price: t("roomPrice"),
      image: "https://ak-d.tripcdn.com/images/0223m12000lkc2fjc970A_R_960_660_R5_D.jpg",
    },
    {
      value: "bed2",
      label: t("roomStandard"),
      price: t("roomPrice"),
      image: "https://ak-d.tripcdn.com/images/1z64e12000lkqks7c7921_R_960_660_R5_D.png",
    },
    {
      value: "bed3",
      label: t("roomBed3"),
      price: t("roomPrice"),
      image: "https://ak-d.tripcdn.com/images/1z64e12000lkqks7c7921_R_960_660_R5_D.png",
    },
  ];

  return (
    <section id="contact" className="bg-page">
      <div className="grid min-h-[85vh] md:grid-cols-2">

        {/* Form panel */}
        <div className="bg-white px-8 py-24 md:px-20">
          <div className="mb-5 flex items-center gap-4">
            <span className="text-[15px] tracking-[0.14em] text-warm-gray uppercase font-body">06</span>
            <div className="h-px w-10 bg-border" />
          </div>

          <h2 className="mb-4 font-display leading-[1.05] text-charcoal" style={{ fontSize: "clamp(2.2rem, 4vw, 3.5rem)" }}>
            {t("heading1")}<br /><em className="text-amber">{t("heading2")}</em>
          </h2>
          <p className="mb-12 text-[18px] leading-8 text-warm-gray font-body font-light">
            {t("intro")}
          </p>

          {sent ? (
            <div className="border border-amber/35 bg-cream px-8 py-10 text-center">
              <p className="mb-3 font-display text-3xl italic text-amber">{t("thankYou")}</p>
              <p className="text-[18px] leading-8 text-warm-gray font-body font-light">
                {t("thankYouMsg")}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                <Field label={t("fullName")} type="text" value={form.name} onChange={set("name")} required />
                <Field label={t("emailAddress")} type="email" value={form.email} onChange={set("email")} required />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                <Field label={t("checkin")} type="date" value={form.checkin} onChange={set("checkin")} />
                <Field label={t("checkout")} type="date" value={form.checkout} onChange={set("checkout")} />
              </div>

              {/* Visual room picker */}
              <div>
                <label className="mb-3 block text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray">
                  {t("selectRoom")}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {roomOptions.map((room) => (
                    <button
                      key={room.value}
                      type="button"
                      onClick={() => set("room")(room.value)}
                      aria-pressed={form.room === room.value}
                      className={`relative overflow-hidden border-2 text-left transition-[border-color,box-shadow] duration-200 ${
                        form.room === room.value
                          ? "border-amber shadow-[0_0_0_1px_#C4622D]"
                          : "border-border hover:border-warm-gray/40"
                      }`}
                    >
                      <div className="relative h-20 md:h-28">
                        <Image
                          src={room.image}
                          alt={room.label}
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-cover"
                        />
                        {form.room === room.value && (
                          <>
                            <div className="absolute inset-0 bg-amber/15" />
                            <div className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-amber text-white text-[10px]">
                              ✓
                            </div>
                          </>
                        )}
                      </div>
                      <div className="p-3">
                        <p className="text-[13px] font-body font-medium text-charcoal leading-tight">{room.label}</p>
                        <p className="mt-0.5 text-[12px] font-body text-amber">{room.price}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <Field label={t("numGuests")} type="number" value={form.guests} onChange={set("guests")} />

              <div>
                <label className="mb-2 block text-[14px] tracking-[0.1em] uppercase font-body text-warm-gray">
                  {t("message")}
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => set("message")(e.target.value)}
                  rows={3}
                  placeholder={t("messagePlaceholder")}
                  className="w-full resize-none border-b border-border bg-transparent py-2.5 text-[17px] text-charcoal font-body font-light transition-colors placeholder:text-warm-gray-lt focus:border-amber focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-amber py-4 text-[15px] tracking-[0.14em] uppercase font-body text-white transition-colors duration-300 hover:bg-amber-warm"
              >
                {t("sendEnquiry")}
              </button>
            </form>
          )}
        </div>

        {/* Info panel */}
        <div className="flex flex-col justify-between bg-amber px-8 py-24 md:px-20">
          <div>
            <h3 className="mb-10 font-display text-3xl italic text-white">{t("getInTouch")}</h3>
            <div className="space-y-8">
              <InfoBlock label={t("addressLabel")} lines={[t("addressLine1"), t("addressLine2"), t("addressLine3")]} />
              <InfoBlock label={t("emailLabel")} lines={["reservations@ataaran.com"]} />
              <InfoBlock label={t("phoneLabel")} lines={["+960 929 5415"]} />
              <InfoBlock label={t("restaurantLabel")} lines={[t("restaurantBreakfast"), t("restaurantLunch")]} />
            </div>
          </div>

          <div className="mt-12">
            <p className="mb-4 text-[14px] tracking-[0.12em] uppercase text-white/72 font-body">{t("checkinOutLabel")}</p>
            <div className="mb-8 grid grid-cols-2 gap-4">
              {[
                { time: t("checkinTime"), label: t("checkinLabel") },
                { time: t("checkoutTime"), label: t("checkoutLabel") },
              ].map((item) => (
                <div key={item.label} className="border border-white/30 px-5 py-4">
                  <div className="mb-1 font-display text-2xl leading-none text-white">{item.time}</div>
                  <div className="text-[14px] tracking-[0.1em] uppercase font-body text-white/62">{item.label}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-white/20 pt-6">
              <p className="text-[16px] leading-7 text-white/60 font-body font-light">
                {t("transferInfo")}
              </p>
            </div>
            <div className="mt-6 flex gap-5">
              <a href="#" target="_blank" rel="noopener noreferrer"
                className="text-[14px] tracking-[0.1em] uppercase font-body text-white/78 transition-colors hover:text-white">{t("instagram")}</a>
              <span className="text-white/30">·</span>
              <a href="#" target="_blank" rel="noopener noreferrer"
                className="text-[14px] tracking-[0.1em] uppercase font-body text-white/78 transition-colors hover:text-white">{t("facebook")}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
