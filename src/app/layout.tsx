import type { Metadata, Viewport } from "next";
import { Caveat, Cormorant_Garamond, Manrope } from "next/font/google";

import "./globals.css";
import "./christmas.css";

import { ChristmasBackground } from "@/components/site/christmas-background";
import { SiteHeader } from "@/components/site/site-header";
import { Snowfall } from "@/components/site/snowfall";
import { SoundProvider } from "@/components/site/sound-provider";
import { content } from "@/lib/content";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `Un Noël à s'évader · Pour ${content.names}`,
  description: `Un escape game en réalité virtuelle pour ${content.names}, à ${content.city}. Ouvrez le paquet pour découvrir la surprise.`,
  openGraph: {
    title: `Un Noël à s'évader · Pour ${content.names}`,
    description: `Un escape game en réalité virtuelle vous attend à ${content.city}.`,
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#040a15",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`dark ${cormorant.variable} ${manrope.variable} ${caveat.variable} antialiased`}
    >
      <body className="relative min-h-screen overflow-x-hidden bg-[#040a15] font-sans text-cream">
        <SoundProvider>
          <ChristmasBackground />
          <SiteHeader />
          {children}
          <Snowfall />
        </SoundProvider>
      </body>
    </html>
  );
}
