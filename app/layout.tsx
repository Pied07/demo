import type { Metadata } from "next";
import {
  Playfair_Display,
  Inter,
  Plus_Jakarta_Sans,
  Lora,
  Barlow_Condensed,
  IBM_Plex_Sans,
  IBM_Plex_Mono,
  Space_Grotesk,
  Fraunces,
  DM_Sans,
  Cormorant_Garamond,
  Jost,
} from "next/font/google";
import "./globals.css";
import "./demo.css";
import "./demo-internal.css";

import { ScrollEffects } from "./components/ScrollEffects";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});
const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

const fontVars = [
  playfair.variable,
  inter.variable,
  jakarta.variable,
  lora.variable,
  barlow.variable,
  plex.variable,
  plexMono.variable,
  spaceGrotesk.variable,
  fraunces.variable,
  dmSans.variable,
  cormorant.variable,
  jost.variable,
].join(" ");

export const metadata: Metadata = {
  title: "Business Website Concepts | Six Industry Demos",
  description:
    "Explore six distinct, professionally designed business website concepts with full service and insight detail pages for finance, healthcare, manufacturing, industrial supply, consumer goods, and hospitality.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVars}>
      <body>
        <ScrollEffects />
        {children}
      </body>
    </html>
  );
}
