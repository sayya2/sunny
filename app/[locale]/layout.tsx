import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Sunny Pavilion | Boutique Guesthouse · Fihladhoo, Maldives",
  description: "Modern comfort in the heart of Fihladhoo. Nine smart capsule pavilions on Fihladhoo Island, North Ari Atoll — private bathrooms, voice controls, in-room projector, and the reef a short walk away.",
  keywords: "Sunny Pavilion, Fihladhoo, Maldives, guesthouse, boutique hotel, smart room, capsule, snorkeling, diving, North Ari Atoll, manta ray",
  openGraph: {
    title: "Sunny Pavilion | Fihladhoo, Maldives",
    description: "Modern comfort in the heart of Fihladhoo. Smart capsule rooms on a local Maldives island.",
    type: "website",
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const messages = (await import(`../../messages/${locale}.json`)).default;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Navbar />
      {children}
      <Footer />
    </NextIntlClientProvider>
  );
}
