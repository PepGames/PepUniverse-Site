import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pepuniverse.com"),
  title: "PepUniverse | Music, Games, and Future Media",
  description: "The gateway to PepMusic, PepGames, and the future PepMedia—an independent creative network built by Pep.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PepUniverse",
    description: "Three paths. One growing universe for independent music, original games, and a future media vision.",
    type: "website",
    siteName: "PepUniverse",
    url: "/",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "PepUniverse — Music, Games, Media" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PepUniverse",
    description: "Three paths. One growing universe.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#080a12" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
