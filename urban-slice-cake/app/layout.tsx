import type { Metadata, Viewport } from "next";
import "./globals.css";

const description =
  "Thoughtful, beautiful cakes for all the moments worth keeping. Handmade with care by Urban Slice Cakes in Nairobi.";

export const metadata: Metadata = {
  title: {
    default: "The Urban Way | Urban Slice Cakes",
    template: "%s | Urban Slice Cakes",
  },
  description,
  openGraph: {
    title: "The Urban Way | Urban Slice Cakes",
    description,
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
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
