import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Figtree } from "next/font/google";
import { site } from "@/lib/site";
import { Cursor } from "@/components/cursor";
import "./globals.css";

// Without the "opsz" axis Bodoni loads its sturdy text cut; the display cut’s thin strokes disappear on screen.
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
});

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

const description =
  "Thoughtful, beautiful cakes for all the moments worth keeping. Handmade with care by Urban Slice Cakes in Nairobi.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Urban Way | Urban Slice Cakes",
    template: "%s | Urban Slice Cakes",
  },
  description,
  openGraph: {
    title: "The Urban Way | Urban Slice Cakes",
    description,
    url: "./",
    type: "website",
    locale: "en_KE",
    siteName: "Urban Slice Cakes",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f2eb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bodoni.variable} ${figtree.variable}`} data-scroll-behavior="smooth">
      <body className="antialiased">
        {children}
        <Cursor />
      </body>
    </html>
  );
}
