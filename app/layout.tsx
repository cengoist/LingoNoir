import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lingo Noir — Fransızca öğren. Gizemi çöz.",
  description: "Paris sokaklarında ipuçlarını topla, şüphelileri sorgula ve her vakada yeni Fransızca kelimeler öğren.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="tr"><body>{children}</body></html>;
}
