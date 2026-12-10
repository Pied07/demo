import type { Metadata } from "next";
import "./globals.css";

import { ScrollEffects } from "./components/ScrollEffects";

export const metadata: Metadata = {
  title: "Northstar Studio  Thoughtful goods for everyday living",
  description: "Thoughtfully made objects for modern homes and everyday living.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body><ScrollEffects />{children}</body>
    </html>
  );
}
