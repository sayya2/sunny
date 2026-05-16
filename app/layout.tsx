import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sunny Pavilion | Boutique Guesthouse · Thoddoo, Maldives",
  description:
    "A private sanctuary of nine rooms on Thoddoo Island, Maldives. Experience refined island living, world-class snorkeling, and authentic Maldivian hospitality at Sunny Pavilion.",
  keywords:
    "Sunny Pavilion, Thoddoo, Maldives, guesthouse, boutique hotel, snorkeling, diving, North Ari Atoll, manta ray, Maldives holiday",
  openGraph: {
    title: "Sunny Pavilion | Thoddoo, Maldives",
    description:
      "A boutique sanctuary of nine rooms on the unspoiled shores of Thoddoo Island.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  );
}
