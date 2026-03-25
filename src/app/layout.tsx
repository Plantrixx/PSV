import type { Metadata } from "next";
import Script from "next/script";
import { Oswald, Source_Sans_3 } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PSV Groß Umstadt | Tradition. Leidenschaft. Fußball.",
  description:
    "Willkommen beim PSV Groß Umstadt – Dein Fußballverein im Herzen von Groß-Umstadt. Erfahre mehr über unsere Mannschaften, Spielpläne, und das Vereinsleben.",
  keywords: [
    "PSV Groß Umstadt",
    "Fußball",
    "Groß-Umstadt",
    "Fußballverein",
    "Kreisliga",
    "Hessen",
  ],
  openGraph: {
    title: "PSV Groß Umstadt | Tradition. Leidenschaft. Fußball.",
    description:
      "Willkommen beim PSV Groß Umstadt – Dein Fußballverein im Herzen von Groß-Umstadt. Tradition, Leidenschaft und Gemeinschaft seit Generationen.",
    type: "website",
    locale: "de_DE",
    siteName: "PSV Groß Umstadt",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="de"
      className={`${oswald.variable} ${sourceSans.variable} antialiased`}
    >
      <head>
        <Script
          src="https://www.fussball.de/widgets.js"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-club-black text-club-white font-body grain">
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
