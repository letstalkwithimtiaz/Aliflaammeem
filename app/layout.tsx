import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import SiteShell from "@/components/SiteShell";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alif Laam Meem Bookstore — Classical & Contemporary Islamic Books",
  description:
    "Authentic classical Islamic scholarship bookstore from Anantnag, Kashmir — Tafsir, Hadith, Seerah, Fiqh, and trusted translations delivered across India.",
  openGraph: {
    title: "Alif Laam Meem Bookstore — Classical & Contemporary Islamic Books",
    description:
      "Authentic classical Islamic scholarship bookstore from Anantnag, Kashmir — Tafsir, Hadith, Seerah, Fiqh, and trusted translations delivered across India.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <StoreProvider>
          <SiteShell>{children}</SiteShell>
        </StoreProvider>
      </body>
    </html>
  );
}
