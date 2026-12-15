import type { Metadata, Viewport } from "next";
import { Figtree, Lilita_One } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const lilita = Lilita_One({
  variable: "--font-lilita",
  subsets: ["latin"],
  weight: "400",
});

const description =
  "Handmade cakes in Nairobi for birthdays, weddings, graduations and more. Pick a flavour, build your cake and order on WhatsApp.";

export const metadata: Metadata = {
  title: {
    default: "Urban Slice Cakes | Handmade cakes in Nairobi",
    template: "%s | Urban Slice Cakes",
  },
  description,
  openGraph: {
    title: "Urban Slice Cakes",
    description,
    type: "website",
    locale: "en_KE",
    siteName: "Urban Slice Cakes",
  },
};

export const viewport: Viewport = {
  themeColor: "#3a1206",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${figtree.variable} ${lilita.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
