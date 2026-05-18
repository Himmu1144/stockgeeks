import type { Metadata } from "next";
import { Instrument_Serif, DM_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { LenisProvider } from "./lenis-provider";

const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stockgeeks.in"),
  title: "StockGeeks — Where smart money leaves tracks",
  description:
    "Decoding India's micro & smallcaps, turnarounds and special situations. Track insider buying, block deals and corporate announcements — built for serious retail investors.",
  openGraph: {
    title: "StockGeeks — Where smart money leaves tracks",
    description:
      "Decoding India's micro & smallcaps, turnarounds and special situations.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "StockGeeks — Where smart money leaves tracks",
    description:
      "Decoding India's micro & smallcaps, turnarounds and special situations.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <LenisProvider>{children}</LenisProvider>
        <Analytics />
      </body>
    </html>
  );
}
